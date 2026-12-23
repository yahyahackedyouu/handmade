# Security Policy — HANDMADE

**Status:** pre-launch. No mainnet token, pool or Registry exists yet. Testnet deployments are on Base Sepolia (chain ID 84532) and have no monetary value.

## Contracts
- `contracts/HandmadeToken.sol` — fixed-supply, ownerless OpenZeppelin 5.6.1 ERC-20 reference/backup. No mint, pause, blacklist, tax, upgrade or owner.
- `contracts/HandmadeRegistry.sol` — ownerless, non-upgradeable, no-funds authorship attestation noticeboard. Only the submitting address can revoke its own entry (once, irreversibly); entries and reserved hashes are permanent.
- Full test evidence, design trade-offs and review findings: `docs/06-security-audit.md` and `docs/evidence/`.

## Important limitations
- The Registry proves only that an address submitted a transaction containing a statement and a 32-byte hash at an approximate block time. It does **not** prove authorship, file possession, copyright, truthfulness, human identity, or that no AI was used.
- Attestations are permissionless and first-come-first-served. Someone can register a publicly known hash before you; revoking does not free the hash. Typos cannot be edited. Do not include personal secrets in on-chain text.
- The planned mainnet token will be created by Clanker v5, not from `HandmadeToken.sol`. It has a 1% buy/1% sell swap tax after launch (0.5% Clanker, 0.5% creator share) and a first-20-seconds anti-snipe fee starting at 99% total and decaying to 1%. Its contracts have not been audited by us.
- No third-party audit has been performed. This is experimental software. Never risk money you cannot lose.

## Wallets and keys
- Never share a seed phrase or private key. No official HANDMADE channel will ask for one.
- Use a fresh, dedicated wallet for launch and for interacting with the Registry. Do not reuse an exposed or compromised wallet for project-related funds.
- The AI operator holds no mainnet funds, has no mainnet signing authority, and never accessed the founder’s existing browser wallet.
- Scripts that broadcast to mainnet refuse to run without explicit human flags; see `docs/LAUNCH_RUNBOOK.md`.

## Reporting
Open a private security advisory in the GitHub repository or a GitHub Discussion if advisories are unavailable. Do not publish an exploit before it is reviewed. There is no bug bounty budget at this stage; we will credit responsible reports if the reporter wishes.

## Scam warning
There is no presale, whitelist, airdrop or “wallet validation.” Any contract address not published simultaneously on the website and in this GitHub repository is not official. We never DM first.
