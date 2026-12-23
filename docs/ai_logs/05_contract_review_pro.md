### (a) Verdict

**No Critical or High findings** in either contract. Both contracts are minimal, ownerless, non-upgradeable, and hold no user funds or privileged controls:

- **`HandmadeRegistry.sol`**: Ready to deploy as-is **only if** you accept two explicit design tradeoffs—(1) global first-to-file uniqueness lets anyone cheaply squat/block a specific `contentHash` forever (including after `revoke`), and (2) permissionless free writes allow permanent text spam that your frontend must sanitize and moderate. It is genuinely ownerless and append-only except for irreversible creator-only `revoke()`.
- **`HandmadeToken.sol`**: Clean fixed-supply (`1_000_000_000e18`) OpenZeppelin 5.6.1 `ERC20` with no mint/burn/pause/upgrade/owner/blacklist/permit hooks. **However, auditing it says nothing about the planned Clanker v5 mainnet token** (different contracts, 1% transfer tax, LP lock, factory/admin mechanics).

---

### (b) Findings

#### Critical / High
None.

#### Medium

1. **First-to-file hash squatting & permanent lock after `revoke` — `HandmadeRegistry.attest`, `HandmadeRegistry.revoke`**
   - `_hashToId[contentHash]` enforces global uniqueness and is never cleared on `revoke`.
   - Any observer can hash a publicly posted work (or observe a pending transaction) and call `attest(contentHash, ...)` first for sub-cent Base gas, permanently blocking the legitimate creator with `AlreadyAttested(contentHash, existing)`—even if the squatter later revokes.
   - Separately, a legitimate creator who revokes their own entry (or makes a typo in `title`/`medium`/`statement`) can never re-attest the same `contentHash`.
   - *Tradeoff note*: Leaving `_hashToId` intact after `revoke` prevents a third party from overwriting a revoked record in `verify()`, so this is a design tradeoff rather than a coding bug.

#### Low

2. **Permissionless L2 spam / permanent abusive text — `HandmadeRegistry.attest`**
   - With no fee, rate limit, or allowlist, anyone can flood storage and `Attested` event logs with junk or illegal/abusive strings (up to 392 bytes per entry) permanently. Frontends/indexers must assume `totalEntries()` can grow arbitrarily and must support off-chain hiding/moderation.

3. **Unvalidated string contents (whitespace, UTF-8, bidi/control chars) — `HandmadeRegistry.attest`**
   - Length checks only confirm `1..MAX_*_BYTES`. Solidity `string` does not validate UTF-8 on-chain: `" "` (single space), invalid UTF-8 bytes, null/control characters, HTML/script payloads, and Unicode bidi overrides (e.g., U+202E spoofing) all succeed. Frontends must escape/sanitize all displayed fields and never render them as raw HTML/Markdown.

4. **Mainnet token scope gap — `HandmadeToken.sol` vs. Clanker v5**
   - `HandmadeToken.sol` is only a reference/backup. The planned Clanker v5 deployment (1% tax, locked pool, factory/extension contracts) is unaudited here, and a 1% fee-on-transfer token breaks naive ERC-20 integrations that assume `received == amount`.

#### Informational

5. **Claim precision & on-chain guarantees — `HandmadeRegistry.attest`, `HandmadeRegistry.verify`**
   - `msg.sender` proves the *calling address* authorized the tx—not necessarily an EOA raw signature (could be a smart contract wallet, Safe, or intermediary contract) and not a portable EIP-712 signature.
   - The contract does **not** verify preimage possession, hash algorithm (arbitrary non-zero `bytes32` including `sha256("")` or Keccak-256 is accepted), or truthfulness of `title`/`medium`/`statement`.
   - `uint64(block.timestamp)` will not truncate for ~584 billion years, and `block.timestamp` is Base sequencer-set approximate block time (not a precision clock); it proves the hash existed *at or before* block `T`, not when the work was created.

6. **SHA-256 `bytes32` storage notes — `HandmadeRegistry.attest`, `HandmadeRegistry.verify`**
   - Storing SHA-256 natively in `bytes32` is clean, exact (256 bits), and browser-friendly via Web Crypto.
   - Off-chain caveats: (a) specify raw exact-file bytes hashing in your docs (any 1-bit/EXIF/re-encode change alters the hash); (b) no on-chain algorithm tag distinguishes SHA-256 from other 32-byte values; (c) low-entropy private content could be brute-forced from the public hash; (d) `sha256("")` (`0xe3b0c442...`) passes the `bytes32(0)` check—reject empty inputs client-side.

7. **API, key-management, and event semantics — `HandmadeRegistry`**
   - `getEntry(id)` reverts (`EntryNotFound`) for missing IDs, while `verify(contentHash)` returns `(0, address(0), 0, false)`—document this asymmetry.
   - `totalEntries()` counts revoked entries too (total ever attested, not active count).
   - `MAX_*_BYTES` bounds UTF-8 bytes, not visible characters (emoji/CJK users will hit limits sooner than expected).
   - Key loss permanently prevents revoking an entry; key compromise lets the attacker irreversibly revoke existing entries (but cannot alter or delete them).
   - `Revoked` omits `contentHash` and `Attested` omits `timestamp` (fine if indexers join on `id` / block metadata).
   - No on-chain creator-to-ID index; UIs must rely on indexed `Attested` logs (plan for RPC `eth_getLogs` range limits).
   - No `payable` / fallback functions exist, so ETH cannot be sent in normally (only forced ETH via `selfdestruct`/coinbase could ever sit stuck, harmlessly).
   - Storage-backed `Entry` struct packing (`creator` 20B + `timestamp` 8B + `revoked` 1B = 29B in slot 0) is already optimal; storing strings on-chain trades higher L2 write gas for trustless `getEntry()` reads vs. events-only.

8. **Token details & deployment hygiene — `HandmadeToken.sol`**
   - `ZeroRecipient()` duplicates OZ v5.6.1's internal `ERC20InvalidReceiver(address(0))` check in `_mint` (harmless, keeps explicit error).
   - Standard OZ v5 behavior: no `increaseAllowance`/`decreaseAllowance` (standard ERC-20 `approve` race condition applies); 100% of supply goes to `recipient` (operational single-key/address risk if `recipient` is an EOA or wrong address).
   - Confirm actual `.sol` source files include `// SPDX-License-Identifier:` (omitted from the inline snippet). `evmVersion: "cancun"` is supported on Base/Base Sepolia (verify before deploying to any non-Cancun EVM chain).

---

### (c) Minimal Concrete Fixes (Optional)

1. **If you want to eliminate hash squatting & allow re-attestation after `revoke`**, replace global uniqueness with per-creator uniqueness (note: `verify(bytes32)` must then either return an array/count or become `verifyByCreator(address, bytes32)`):
   ```solidity
   mapping(address => mapping(bytes32 => uint256)) private _creatorHashToId;
   // In attest(): check _creatorHashToId[msg.sender][contentHash] != 0
   // Keep revoke() irreversible on that entry ID.
   ```
   *(If you intentionally keep global first-to-file uniqueness, leave the contract unchanged and warn users before signing that hashes and revocations are permanent and typos cannot be corrected.)*

2. **Small gas/indexer polish (if redeploying `HandmadeRegistry` anyway):**
   - Move `titleLen`/`mediumLen`/`statementLen` checks above `uint256 existing = _hashToId[contentHash];` to avoid a cold `SLOAD` (~2,100 gas) on invalid-length reverts.
   - Optionally include `contentHash` in `Revoked`:
     ```solidity
     event Revoked(uint256 indexed id, address indexed creator, bytes32 indexed contentHash);
     ```

3. **Off-chain / UI requirements (do these regardless):**
   - Document exact hashing rules (SHA-256 of raw file bytes), reject empty files (`sha256("")`), trim/check non-whitespace, show **byte** counters (not char counters), strip/reject bidi control chars, escape all on-chain text on render, and display `revoked` status prominently on every entry view.

---

### (d) What Is Safe to Claim Publicly

Your proposed statement is **almost accurate**, with two minor overstatements ("a wallet signed" vs. `msg.sender` tx submission, and omitting first-to-file / non-possession limits). Safe wording:

- **Registry — safe to claim:**
  > *"HandmadeRegistry is ownerless, non-upgradeable, and holds no user funds. Nobody can alter or delete entries, and only the submitting address can irreversibly revoke its own entry. A record shows only that address X submitted a transaction recording title/medium/statement Y and bytes32 hash Z at approximate block time T (with Z intended as the SHA-256 of the raw file). Because attestations are permissionless and first-come-first-served, a record does **not** prove file possession, authorship, copyright, truthfulness, human identity, or AI-free status."*
- **Token — safe to claim:**
  - For **`HandmadeToken.sol`** only: *"Fixed supply of 1,000,000,000 HANDMADE (18 decimals), minted once at deployment to a single recipient; standard OpenZeppelin 5.6.1 ERC-20 with no mint, burn, pause, upgrade, tax, blacklist, or owner controls."*
  - Do **not** apply that statement or this audit to the **Clanker v5** mainnet token—audit/disclose the actual deployed factory token, 1% tax rules, fee recipient, and pool-lock contract separately.
