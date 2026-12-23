# Security Review, Threat Model & Wallet Policy

**Scope:** `contracts/HandmadeToken.sol`, `contracts/HandmadeRegistry.sol`, deployment scripts, testnet operations, website/Studio security posture.
**Status:** testnet-only deployments; no third-party audit firm engaged; no mainnet token or Registry yet.

## 1. Contracts in scope

### `HandmadeToken.sol` (reference / backup ERC-20)
- Inherits OpenZeppelin `ERC20` v5.6.1. Constructor mints `1,000,000,000 ether` once to `recipient`; reverts on zero recipient.
- No owner, mint, burn, pause, blacklist, upgrade, hook, permit or fee logic.
- Intended only as reference/backup; the planned mainnet token is created by Clanker’s factory. This review does not cover Clanker’s contracts.
- Trust assumption: whoever receives supply at deployment controls it. In the planned Clanker path, 100% of supply goes straight into the locked pool.

### `HandmadeRegistry.sol` (Authorship Registry)
- Ownerless, non-upgradeable, holds no funds, has no payable/fallback/withdraw functions.
- `attest(bytes32 contentHash, string title, string medium, string statement)`:
  - rejects zero hash; rejects duplicate hash ever used before (including revoked);
  - bounds title 1–80 bytes, medium 1–32 bytes, statement 1–280 bytes;
  - assigns sequential id starting at 1; stores creator, `uint64` block timestamp, revoked=false, hash, strings; emits `Attested`.
- `revoke(uint256 id)`: only the creator address; only once; marks revoked; emits `Revoked`. Entry remains stored and hash remains reserved.
- `getEntry(id)`: reverts `EntryNotFound` for missing ids. `verify(hash)`: returns zeros for unknown hash; otherwise `(id, creator, timestamp, revoked)`. `totalEntries()` counts all entries ever attested, including revoked.
- Invariant: no function changes `creator`, `contentHash`, strings, or timestamp after attestation; only `revoked` can change false→true by `creator`.

## 2. Test evidence

| Check | Command | Result | Evidence file |
|---|---|---|---|
| Unit/integration tests (Hardhat, ethers v6) | `npx hardhat test` | **15 passing** (5 token + 10 registry); 0 failing | `docs/evidence/hardhat-test.txt` |
| Solidity compiler | Hardhat solc 0.8.28, optimizer 200 runs, evmVersion cancun | Compiled cleanly | `artifacts/` (not committed) |
| Solhint (`solhint:recommended` + project rules) | `npx solhint "contracts/**/*.sol"` | **0 errors**, 19 NatSpec documentation warnings (`use-natspec`) | `docs/evidence/solhint.txt` |
| Dependency audit — production | `npm audit --omit=dev` | **0 vulnerabilities** (all packages are devDependencies; site has no Node runtime) | `docs/evidence/npm-audit-prod.txt` |
| Dependency audit — all dev | `npm audit` | 51 transitive dev findings (26 low, 17 moderate, 8 high) from Hardhat/tooling/SDK dependency trees; not shipped in static site; track before mainnet | `docs/evidence/npm-audit-all.txt` |
| Independent AI review (Antigravity Pro) | Contract audit prompt (source pasted) | **No Critical/High**; 1 Medium (first-to-file squatting/permanent hash lock), several Low/Info | `docs/ai_logs/05_contract_review_pro.md` |
| Testnet deployment | `hardhat run scripts/deploy.js --network baseSepolia` | Registry + Token deployed; **both sources verified** on Base Sepolia Blockscout (`is_verified=true`) | `docs/evidence/deploy-base-sepolia.txt`, `deployments/baseSepolia.json`, `docs/evidence/verify-token-final.txt` |

### Test coverage by behavior
- Token: name/symbol/decimals/1B supply; zero recipient revert; 0% transfer (recipient receives full amount, supply unchanged); approve/transferFrom; absence of owner/mint/pause/blacklist/upgrade/tax functions.
- Registry: initial state; attest event + storage + verify + timestamp; sequential ids across creators; zero hash revert; duplicate reject including after revoke; exact byte limits accepted/rejected at boundaries; creator-only revoke and double-revoke revert; history preserved after revoke; unknown id reverts; unknown hash returns empty tuple; timestamp progression; multiple entries per creator.

## 3. Independent review findings and dispositions

Source: `docs/ai_logs/05_contract_review_pro.md`.

| Severity | Finding | Disposition |
|---|---|---|
| **Medium** | **First-to-file hash squatting & permanent lock after revoke.** `_hashToId` is never cleared; anyone can attest a publicly known hash first and block the legitimate creator forever, even after revoking. A creator who revokes or makes a typo cannot re-attest that hash. | **Accepted design trade-off, kept as-is, disclosed prominently** on `site/registry.html`, Studio registration UI, FAQ, and `site/transparency.html`. Mitigation for users: register before posting if squatting matters; understand revoking does not free the hash; hashes/tiros are permanent. Do not call it an authorship proof. Future v2 could allow per-creator entries/claims if needed. |
| Low | Permissionless spam/permanent abusive text (bounded to 392 bytes/entry) | Accepted; no fee/admin by design. Frontend escapes all fields; public list is unfiltered; editorial featuring is off-chain. Documented. Users should not treat all entries as endorsed. |
| Low | Unvalidated string contents (whitespace-only, invalid UTF-8 not checked on-chain, bidi/control chars) | Frontend trims/rejects empty title/medium/statement and validates byte lengths; escape HTML on render. On-chain remains permissive by design. Future UI could strip bidi controls. |
| Low | Mainnet scope gap: `HandmadeToken` ≠ Clanker v5 token; 1% fee-on-transfer breaks naive integrations | Documented in tokenomics/README/launch pages. Re-verify actual Clanker params on launch day; don’t conflate audit scope. |
| Info | `msg.sender` proves transaction submission by an address, not a portable signature; timestamp is approximate; no hash algorithm/preimage/truth check; `totalEntries` includes revoked; `verify` vs `getEntry` asymmetry; key loss/compromise consequences | Reflected in public “What it proves / doesn’t prove” copy and transparency page. Exact safe wording adopted. |
| Info | Token constructor `ZeroRecipient()` duplicates OZ internal zero-address check; 100% supply to single recipient | Harmless; explicit error kept. Reference token not the mainnet path. |

### Safe public wording adopted
> HandmadeRegistry is ownerless, non-upgradeable, and holds no user funds. Nobody can alter or delete entries, and only the submitting address can irreversibly revoke its own entry. A record shows only that address X submitted a transaction recording title/medium/statement Y and bytes32 hash Z at an approximate block time T (with Z intended as SHA-256 of the raw file). Because attestations are permissionless and first-come-first-served, a record does not prove file possession, authorship, copyright, truthfulness, human identity, or AI-free status.

For the reference token only: fixed supply of 1,000,000,000 HANDMADE (18 decimals), minted once at deployment to a single recipient; standard OpenZeppelin 5.6.1 ERC-20 with no mint, burn, pause, upgrade, tax, blacklist, or owner controls. **Do not apply this statement to the Clanker v5 token.**

## 4. Off-chain & operational security

- **Testnet key:** newly generated wallet `0x60e4C4ABFBf42cf6A04C82eDA1f82B6170d40938`, stored only in gitignored `.env`; never printed; no mainnet funds. Used to deploy registry/token and attest 2 sample entries on Base Sepolia. Treat as burned testnet key.
- **No access to founder wallets:** the AI did not open Chrome’s user profile, Phantom extension data, recovery phrases, passwords, cookies or localStorage. The compromised wallet was never touched.
- **Mainnet guards:** `scripts/deploy.js` refuses `--network base` unless `ALLOW_MAINNET_DEPLOY=YES`; `scripts/clanker-launch.mjs` defaults to dry-run and requires `CONFIRM_MAINNET_LAUNCH=YES`, a fresh key that is not the testnet key, and a real contract Safe with code. The AI operator must not run broadcast paths.
- **Scripts are not audited against every edge case:** review before running with real funds; run the dry run; verify on a block explorer; never paste a mainnet private key into a file that syncs or commits.
- **Website/Studio:** fully static, no server or database, no cookies, no login. Uploaded images stay local via File API and canvas. Third-party requests: local site assets, Abacus page-view counter (aggregate), public Base Sepolia RPC when reading/signing Registry; later DexScreener/Blockscout when mainnet token configured. Those providers see standard request metadata (IP/user agent). No third-party scripts beyond vendored ethers.js (self-hosted copy).
- **XSS:** on-chain strings are escaped through `escapeHtml` before insertion into innerHTML; no raw on-chain HTML is rendered. Testnet entries were controlled, but the same escaping applies to permissionless mainnet entries. `innerHTML` in verify result uses escaped text for on-chain fields; contract/tx links are built from validated addresses/hashes.
- **Phishing/impersonation:** no presale, no airdrop, no whitelist; never DM first; no seed phrase requests. Unclaimed social handles are a real risk; founder must reserve them before promotion.
- **Key management recommendation:** hardware wallet for deployer; Safe 2-of-3 with independent signer for fees; separate devices; never use the compromised wallet; store seed phrases offline.

## 5. Mainnet pre-flight checklist (must be completed by a human)

- [ ] Re-run `npx hardhat test` and `npx solhint "contracts/**/*.sol"` at the launch commit.
- [ ] Review actual Clanker v5 factory/hook addresses and live tax policy on Base; verify predicted token address suffix `cccc`.
- [ ] Re-run dry run with the real Safe: `BOUNTY_SAFE_ADDRESS=<safe> node scripts/clanker-launch.mjs`; confirm fee slot recipient/admin = Safe, 1%/1% tax, anti-snipe ON, metadata editable false, native ETH pair, 0 value, 0 dev buy.
- [ ] Confirm the Safe has contract code on Base and signers can execute; publish signers/address; test a small transaction if possible.
- [ ] Verify wallet balance and live gas estimate; do not over-fund the deployer wallet.
- [ ] Broadcast via `--send` only after all gates; record tx hash, token address, pool id, and verify source/metadata on Basescan/Blockscout.
- [ ] Update `site/js/config.js` with verified addresses/status and deploy; confirm metrics panel reads real DexScreener/Blockscout data.
- [ ] Post official address everywhere simultaneously; pin anti-scam notice.
- [ ] Monitor holder concentration, liquidity, top pools. Have an incident response plan for impostor tokens/scams (public warning, no fake volume, no buybacks promised).

## 6. Residual risks

Smart-contract bugs (ours or Clanker/Uniswap/Base), economic attacks/sniping, fee/tax changes by launch platform, key compromise, regulatory changes, platform deplatforming, API outages/data errors, impersonation, illiquidity/zero value, reputational attack on the AI-built “handmade” framing. No security measure or audit eliminates these. Do not risk money you cannot lose.
