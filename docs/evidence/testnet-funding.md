# Testnet Funding & Deployment Evidence (No Real Money)

## 1. Fresh testnet-only wallet
- Address: `0x60e4C4ABFBf42cf6A04C82eDA1f82B6170d40938`
- Generated locally with `ethers.Wallet.createRandom()`; private key stored only in gitignored `.env`.
- Never used on mainnet; never imported into Phantom or any real-funds wallet; never printed.
- Not the founder’s compromised wallet. No browser profile, Phantom data or credentials accessed.

## 2. Funding route (all free testnet)
1. **Ethereum Sepolia PoW faucet** (`https://sepolia-faucet.pk910.de/`): browser proof-of-work session, claimed **1.823 SepETH**; wallet balance read on-chain: **1.8225 SepETH** after claim (gas/fees difference).
2. **Bridge Sepolia → Base Sepolia** via Base’s canonical `L1StandardBridge` at `0xfd0Bf71F60660E2f608ed56e1659C450eB113120`, `depositETH(200000, "0x")` with value **1.5 ETH**.
   - Bridge tx: `0x05b99f92db751b05376b73f37df3abc4dc4433d8931b8a5d8179430f4591a65b`
   - Mined on Sepolia block `12394495`, gas `635322`, status `1`.
   - Base Sepolia balance later read as **1.5 ETH** via `https://sepolia.base.org` and `https://base-sepolia-rpc.publicnode.com`.
   - Full log: `docs/evidence/bridge-sepolia-to-base.txt`.
- Cost in real money: **$0**.

## 3. Base Sepolia deployments (chain ID 84532)

| Contract | Address | Deploy tx | Block | Gas |
|---|---|---|---|---|
| HandmadeRegistry | `0x7a26aa7F92fE225A27603A13E733189A540A7E30` | `0x561711ba9d5dac15e937ce1de0b3da2939519d4ad6eecf74a1265946a9457d76` | 75423014 | 756,123 |
| HandmadeToken (reference) | `0x246A44e27e9D0C570af43F3aC3f857f246Ce2fa9` | `0xce302dcc1197bc47f26a40e5a6c3966665ade2d8e0803ac7ee50065439c2d222` | 75423022 | 548,312 |

- Effective gas price: 6,328,125 wei (0.006328125 gwei). Total gas cost ~0.00825 ETH testnet (negligible, test ETH only).
- Both contracts **source-verified** on Base Sepolia Blockscout:
  - `https://base-sepolia.blockscout.com/address/0x7a26aa7F92fE225A27603A13E733189A540A7E30`
  - `https://base-sepolia.blockscout.com/address/0x246A44e27e9D0C570af43F3aC3f857f246Ce2fa9`
  - Evidence: `docs/evidence/verify-blockscout.txt`, `docs/evidence/verify-token-retry.txt`, `docs/evidence/verify-token-final.txt` (`is_verified=true` for both, compiler `v0.8.28+commit.7893614a`).
- Full deployment record: `deployments/baseSepolia.json`.

## 4. Sample attestations (on-chain, Base Sepolia)

| ID | Title | Hash (SHA-256 of file) | Tx | Block |
|---|---|---|---|---|
| 1 | The Thumb (starter mascot) | `0x0e8236a8b12ac04dd759029f210c07e19308eb3fde8b7816de4d226590c89429` | `0x7c0e4d281a449ad32d84470e21e832c06ca99bc85e492085465ef824ddf2c69a` | 75423216 |
| 2 | The Handmade Manifesto (v1) | `0x53e84332be7e7d450364af09648184ef505caecd6f106209b332ca2a1c285f28` | `0xff7b59c528b51d8580317697e42113b6271fbe07dc50b7ed092106e74f2e1e6d` | 75423261 |

- Creator address for both: `0x60e4C4ABFBf42cf6A04C82eDA1f82B6170d40938` (testnet-only).
- Statements openly disclose AI-assisted starter work under a human brief.
- Live reads verified by `site/js/registry.js` in headless Chrome: total 2, two cards rendered, hash lookup returned entry #1.
- These testnet entries/tokens have no monetary value and are not the planned mainnet token.
