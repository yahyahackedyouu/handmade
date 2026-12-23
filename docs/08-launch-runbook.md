# Launch Runbook — From Pre-Launch to Base Mainnet

**Audience:** the human founder (the only person allowed to sign mainnet transactions and spend funds).
**Hard rule:** the AI operator never executes mainnet signing, never accesses the compromised wallet, and never funds anything. If any step below feels rushed or unclear, stop.

## 0. Current state (23 December 2026)

| Item | Status |
|---|---|
| Website + Studio + Registry UI + docs | Built and deploying to GitHub Pages (`https://yahyahackedyouu.github.io/handmade/`) |
| Contracts + tests | `HandmadeToken.sol`, `HandmadeRegistry.sol`; 15 tests passing; Solhint 0 errors; Antigravity Pro review no Critical/High |
| Base Sepolia testnet | Token `0x246A44e27e9D0C570af43F3aC3f857f246Ce2fa9`; Registry `0x7a26aa7F92fE225A27603A13E733189A540A7E30` (source verified); 2 sample pledges |
| Clanker v5 dry run | Succeeded. `createLaunch`, value 0, ~2.77M gas, ~0.0000166 ETH execution estimate at 6 gwei (plus L1 data); placeholder Safe in use |
| Mainnet token / Safe / social accounts | **Not created. Not live.** |
| Real money spent | **$0** from the founder. Testnet gas came from a public PoW faucet + official bridge |
| Community gates | 0 of 5 met |

## 1. Prerequisites before any mainnet action

- [ ] Read `docs/04-tokenomics.md`, `docs/06-security-audit.md`, `docs/07-marketing-playbook.md`, `site/launch.html`, and the claims audit `docs/ai_logs/06_claims_audit_neon.md`.
- [ ] Confirm you are in a jurisdiction where launching/promoting this token is lawful for you; consult a qualified professional if unsure. There is no legal entity/foundation behind this project; taxes and compliance are your responsibility.
- [ ] Create a **brand-new deployer wallet** (hardware wallet preferred). Never use the compromised Phantom or any wallet that has been exposed.
- [ ] Create a **public 2-of-3 Safe on Base** with at least one independent signer you trust. Record address, threshold, signer identities/handles. Verify the Safe contract on Basescan.
- [ ] Reserve official social handles (X, Farcaster, Telegram, optionally Discord) and enable 2FA; link them on the site/GitHub before promoting.
- [ ] Fund the deployer wallet with only a few dollars of Base ETH from a legitimate source. Never share the seed phrase. Keep most funds on the hardware wallet, not the hot wallet.
- [ ] Confirm you accept that the starter art/code/copy were AI-built under your brief, and that public copy says so.

## 2. Local setup (safe, no mainnet keys)

```powershell
cd C:\Users\aland\Desktop\FiftyK
npm install
npx hardhat test                         # expect 15 passing
npx solhint "contracts/**/*.sol"         # expect 0 errors (NatSpec warnings fine)
node scripts/qa-site.js                  # serve site locally first: python -m http.server 8787 --directory site
```

For testnet only, `.env` uses a fresh testnet key (already present locally; never reuse on mainnet).

## 3. Testnet rehearsal (already completed; repeat if desired)

1. Deploy to Base Sepolia: `npx hardhat run scripts/deploy.js --network baseSepolia` → writes `deployments/baseSepolia.json`. The script refuses `--network base` unless `ALLOW_MAINNET_DEPLOY=YES`.
2. Verify source on Blockscout: `node scripts/verify-blockscout.js` (rate limits can require retry).
3. Attest sample works: set `ATTEST_FILE`, `ATTEST_TITLE`, `ATTEST_MEDIUM`, `ATTEST_STATEMENT` env vars, run `npx hardhat run scripts/attest.js --network baseSepolia`.
4. Read `registry.html` / `studio.html` locally or on Pages; confirm entries load from RPC and hash verification works.

## 4. Meet the community gates (do not skip)

Publish evidence in GitHub Discussions before setting any launch date:
- [ ] 25+ distinct community-submitted stamps shared and reviewed by 3 volunteer curators against published guidelines (human review, not proof of non-AI origin).
- [ ] 100+ genuinely engaged people (discussions, submissions, questions). Report platform metrics as reported, labeled correctly.
- [ ] 3 volunteer reviewers/co-signers; at least one independent Safe signer.
- [ ] Independent pre-flight review of the dry-run launch config by a second technical reviewer.
- [ ] Final parameters + Safe address + signer list published ≥48h before launch.

If gates are not met, do not launch. Keep running Studio challenges and ledger updates.

## 5. Pre-flight (T–48h to T–10min)

1. Update `scripts/clanker-launch.mjs` only if Clanker docs changed; otherwise run:
   ```powershell
   $env:BOUNTY_SAFE_ADDRESS="0x<your 2-of-3 Safe>"
   node scripts/clanker-launch.mjs
   ```
   Dry-run reads live Base state and prints:
   - factory target `0x572e88D3cD7f23E4241EB6ceDD96667271bF09A0`, function `createLaunch`, value 0
   - expected token address ending `cccc`
   - creator = caller address (dry run defaults to burn address unless `DRY_RUN_CALLER` is set; set `DRY_RUN_CALLER=0x<your fresh deployer>` to see the real predicted address and check fee slots)
   - `feeSlots[0].recipient` and `.admin` = your Safe, `relativeWeightBps` 10000
   - `antiSnipeEnabled: true`, `metadataEditable: false`, buy/sell tax 1% + 1% (1,000,000 each), no dividends/burn/integrator, no devBuy
   - live gas estimate
2. **Never reuse the predicted address from a dry run as a live address.** The SDK chooses a fresh salt per run. Only the address confirmed in the launch transaction is official.
3. Publish the 48h notice: final params, Safe, signer handles, official channels, verification steps (`launch.html#verify`), explicit scam warning.
4. Prepare `site/js/config.js` update branch (do not deploy LIVE until confirmed):
   ```js
   launchStatus: "LIVE",
   token: { address: "0x<confirmed>", chain: "base", chainId: 8453, poolAddress: "0x<confirmed>", launchPlatform: "Clanker v5", dexScreenerUrl: "https://dexscreener.com/base/0x<confirmed>", baseScanUrl: "https://basescan.org/token/0x<confirmed>" },
   deployments: { base: { chainId: 8453, chainName: "Base", rpcUrl: "https://mainnet.base.org", explorer: "https://basescan.org", registryAddress: null, registryDeployBlock: 0 }, ... }
   ```
   Note: `deployments.base.registryAddress` stays null unless/until a mainnet Registry is deployed by the founder; with `launchStatus: "LIVE"` the Studio would try mainnet Registry only if the address is non-null. If you want the Studio to keep using Base Sepolia testnet for Registry signing after launch until mainnet Registry exists, keep `deployments.base.registryAddress` null; check `getRegistryConfig()` in `studio.js` — currently it falls back to Base Sepolia when null. Add a clear label so users know testnet vs mainnet.
5. Test the site against a staging URL or local server; confirm the metrics panel renders with a mocked token response or after real launch.

## 6. Broadcast (founder only)

Preferred: follow the same values in the clanker.world UI (connect fresh wallet, set name/symbol/image/metadata, buyFee 1 / sellFee 1, anti-snipe ON, metadata editable OFF, pair native ETH, no dev buy, rewards recipient + admin = Safe 100%). The terminal path:

```powershell
$env:DEPLOYER_PRIVATE_KEY="0x<fresh mainnet key>"   # do not save in shell history; better use a secure env
$env:BOUNTY_SAFE_ADDRESS="0x<2-of-3 Safe>"
$env:CONFIRM_MAINNET_LAUNCH="YES"
node scripts/clanker-launch.mjs --send
```

The script refuses to send if: `CONFIRM_MAINNET_LAUNCH` is not YES, key is missing, key is the testnet key, or Safe has no contract code. It prints the tx hash, waits for confirmation, writes `deployments/base.json`. **If the send result is uncertain, check the wallet activity/tx hash before sending again** — a second call can launch a second token.

After confirmation:
- [ ] Verify on Basescan: source verified, name/symbol, 1B supply, token address ends `cccc`, pool exists, 1%/1% tax, fee recipient = Safe, liquidity locked.
- [ ] Use Clanker SDK reads (`getPoolConfig`, `getTokenRewards`, `getTaxRates`) to confirm on-chain.
- [ ] Update `site/js/config.js` with confirmed token/pool/status, deploy `gh-pages`, hard-refresh the live site and verify the metrics panel fetches real DexScreener/Blockscout data.
- [ ] Publish official CA simultaneously on pinned X/Farcaster/Telegram/GitHub/site; add anti-scam notice.
- [ ] Post T+1h / T+6h / T+24h honest ledgers (see `marketing/launch-day-sequence.md`).

## 7. Mainnet Registry (optional, separate)

The Registry is independent of the token. If deploying to Base mainnet later:
1. Use a fresh deployer wallet; `ALLOW_MAINNET_DEPLOY=YES npx hardhat run scripts/deploy.js --network base` would deploy **both** token and registry — for Registry only, add a flag or deploy only Registry manually to avoid confusion.
2. Verify source on Basescan/Blockscout.
3. Update `site/js/config.js` `deployments.base.registryAddress` and `registryDeployBlock`; redeploy site; test `registry.html` and Studio signing with a small real-gas transaction.
4. Do not describe the mainnet Registry as audited; same disclosures apply.

## 8. After launch — first 24h / 7 days / 30 days

- **Hourly first 2h, then T+6h, T+24h:** capture real metrics via `node scripts/market-metrics.js` (after launch) or the site panel; log to `docs/09-status-and-metrics.md` and GitHub Discussions.
- **Claiming creator rewards:** any Safe signer can trigger/collect via Clanker UI/SDK; fees accrue in ETH. Claim only when gas is small relative to fees; log every claim tx. Never sell arbitrary token bags (none exist).
- **Bounties:** 2-of-3 Safe approves each micro-grant; publish recipient, work link, amount, tx hash. Recipients handle their own taxes. If no fees accrued, say “0” and pay nothing.
- **30-day review:** if there is no sustained community participation in the Studio, Registry or bounty reviews, publish a postmortem, wind down active token communications, and keep the Studio/Registry as standalone tools. No pivot to louder promotion.

## 9. Recovery / emergency

- **Compromised social account:** reset password, revoke sessions, rotate 2FA, remove compromised admins, post a notice from remaining channels + GitHub. Do not let any channel publish a new CA.
- **Compromised deployer/Safe signer:** move remaining Safe funds per Safe policy to a new Safe; publicly disclose; never claim “funds are safe” without evidence.
- **Fake token/scam:** publish official CA + verification steps; report fake addresses to DexScreener/Basescan; do not buy/sell the fake.
- **Bug in Studio/Registry site:** disable the affected CTA, publish issue, fix, redeploy; contracts are immutable so mainnet Registry bugs cannot be patched—only front-end warnings can mitigate.
- **No funds for gas:** do nothing on mainnet; wait. Never accept “gas money” from strangers offering allocations in return.
