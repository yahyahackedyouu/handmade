// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

/// @title HANDMADE Authorship Registry
/// @notice A free, ownerless, append-only noticeboard where a wallet can publicly attest
///         that it stands behind a creative work. It records a hash, metadata and a pledge.
/// @dev What this contract DOES prove: a wallet signed this statement at this block time.
///      What it does NOT prove: authorship, copyright ownership, or that no AI tool was used.
///      No fees, no withdrawals, no admin, no upgrade, no deletion. Entries can only be
///      revoked by the wallet that created them; revoked entries remain in history.
contract HandmadeRegistry {
    struct Entry {
        address creator;
        uint64 timestamp;
        bool revoked;
        bytes32 contentHash;
        string title;
        string medium;
        string statement;
    }

    uint256 public constant MAX_TITLE_BYTES = 80;
    uint256 public constant MAX_MEDIUM_BYTES = 32;
    uint256 public constant MAX_STATEMENT_BYTES = 280;

    /// @notice Next entry id. Starts at 1 so that id 0 always means "not found".
    uint256 public nextId = 1;

    mapping(uint256 => Entry) private _entries;
    mapping(bytes32 => uint256) private _hashToId;

    event Attested(
        uint256 indexed id,
        address indexed creator,
        bytes32 indexed contentHash,
        string title,
        string medium,
        string statement
    );
    event Revoked(uint256 indexed id, address indexed creator);

    error InvalidHash();
    error AlreadyAttested(bytes32 contentHash, uint256 existingId);
    error InvalidTitleLength();
    error InvalidMediumLength();
    error InvalidStatementLength();
    error EntryNotFound();
    error NotCreator();
    error AlreadyRevoked();

    /// @notice Publish an authorship pledge for a work identified by its content hash.
    /// @param contentHash SHA-256 or keccak-256 hash of the work (computed by the creator).
    /// @param title Short human-readable title, 1..80 UTF-8 bytes.
    /// @param medium Short medium label (e.g. "ink on paper", "MS Paint"), 1..32 UTF-8 bytes.
    /// @param statement The creator's pledge, 1..280 UTF-8 bytes.
    /// @return id The sequential id assigned to the entry.
    function attest(
        bytes32 contentHash,
        string calldata title,
        string calldata medium,
        string calldata statement
    ) external returns (uint256 id) {
        if (contentHash == bytes32(0)) revert InvalidHash();

        uint256 existing = _hashToId[contentHash];
        if (existing != 0) revert AlreadyAttested(contentHash, existing);

        uint256 titleLen = bytes(title).length;
        if (titleLen == 0 || titleLen > MAX_TITLE_BYTES) revert InvalidTitleLength();

        uint256 mediumLen = bytes(medium).length;
        if (mediumLen == 0 || mediumLen > MAX_MEDIUM_BYTES) revert InvalidMediumLength();

        uint256 statementLen = bytes(statement).length;
        if (statementLen == 0 || statementLen > MAX_STATEMENT_BYTES) revert InvalidStatementLength();

        id = nextId;
        nextId = id + 1;

        _entries[id] = Entry({
            creator: msg.sender,
            timestamp: uint64(block.timestamp),
            revoked: false,
            contentHash: contentHash,
            title: title,
            medium: medium,
            statement: statement
        });
        _hashToId[contentHash] = id;

        emit Attested(id, msg.sender, contentHash, title, medium, statement);
    }

    /// @notice Revoke an attestation you created. History is preserved on-chain.
    function revoke(uint256 id) external {
        Entry storage entry = _entries[id];
        if (entry.creator == address(0)) revert EntryNotFound();
        if (entry.creator != msg.sender) revert NotCreator();
        if (entry.revoked) revert AlreadyRevoked();

        entry.revoked = true;
        emit Revoked(id, msg.sender);
    }

    /// @notice Read a full entry by id.
    function getEntry(uint256 id) external view returns (Entry memory) {
        if (_entries[id].creator == address(0)) revert EntryNotFound();
        return _entries[id];
    }

    /// @notice Look up an entry by content hash. Returns zeros if no entry exists.
    function verify(bytes32 contentHash)
        external
        view
        returns (uint256 id, address creator, uint64 timestamp, bool revoked)
    {
        id = _hashToId[contentHash];
        if (id == 0) return (0, address(0), 0, false);
        Entry storage entry = _entries[id];
        return (id, entry.creator, entry.timestamp, entry.revoked);
    }

    /// @notice Number of entries ever attested, including revoked ones.
    function totalEntries() external view returns (uint256) {
        return nextId - 1;
    }
}
