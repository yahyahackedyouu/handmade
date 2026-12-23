You are a senior smart-contract security auditor. Review the two Solidity contracts below before they are used with real value (they are currently deployed only on Base Sepolia testnet). Do not rewrite them for style; hunt for real issues.

Focus:
1. Access control / privilege: Does anything allow stealing, minting, pausing, upgrading, deleting or censoring? Is the Registry truly ownerless and append-only with creator-only revocation?
2. Logic errors: duplicate hash handling (including after revocation), id sequencing, zero-hash, bounds checks on UTF-8 byte lengths, timestamp casting, storage vs memory, event correctness.
3. DoS / griefing: Could someone fill the registry with spam or block use? Could a huge string or weird input revert or cost excessive gas? Is spam an acceptable design trade-off?
4. Token: fixed supply, no mint/owner/tax/hooks, standard ERC-20 behavior via OpenZeppelin 5.6.1, zero-address recipient check.
5. Spec mismatch: The Registry claims to prove only "wallet X signed statement Y about hash Z at block time T" and NOT authorship/AI-free status. Is that accurate for the code?
6. Any issue with using SHA-256 content hashes as bytes32 (no on-chain hashing, just stored)?
7. Gas / UX concerns worth documenting.

Return: (a) verdict, (b) numbered findings ordered by severity with severity label Critical/High/Medium/Low/Info and exact function/line references if possible, (c) concrete minimal fixes if any, (d) what is safe to say publicly about security. Be concise and do not invent issues. If none are critical, say so plainly.

CONTRACT 1 — HandmadeToken.sol:// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/// @title HANDMADE ($HANDMADE)
/// @notice Fixed-supply, ownerless ERC-20 for the HANDMADE human-made culture coin.
/// @dev Deliberately boring. No owner, mint, pause, blacklist, transfer tax, upgrade or hook.
///      The entire 1,000,000,000 supply is minted once to the recipient in the constructor.
contract HandmadeToken is ERC20 {
    /// @notice Hard cap, fixed at construction. 1 billion tokens, 18 decimals.
    uint256 public constant MAX_SUPPLY = 1_000_000_000 ether;

    error ZeroRecipient();

    constructor(address recipient) ERC20("HANDMADE", "HANDMADE") {
        if (recipient == address(0)) revert ZeroRecipient();
        _mint(recipient, MAX_SUPPLY);
    }
}


CONTRACT 2 — HandmadeRegistry.sol:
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


Also note these facts: tests use Hardhat + OpenZeppelin 5.6.1, solc 0.8.28, optimizer 200 runs, evmVersion cancun. The token is a reference/backup ERC-20; the planned mainnet token will be created by Clanker v5's factory (fixed 1B supply, locked pool, 1% tax). The Registry is intended to be deployed as-is.

