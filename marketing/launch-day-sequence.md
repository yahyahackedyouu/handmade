# Launch-Day Sequence (Human Founder Only)

**Precondition:** every gate in `docs/LAUNCH_RUNBOOK.md` is met and documented in GitHub Discussions. If any gate is unmet, stop: do not launch. The AI operator cannot execute any step marked **FOUNDER** that signs a mainnet transaction.

**Timing note (internal):** late December has thin holiday liquidity and newsroom attention is elsewhere. Even if the product and gates are ready, the founder may reasonably wait until the first full business week of January 2027. Do not publish a countdown timer; announce a window only after gates are met.

## T–48 hours (Founder + AI operator)

- [ ] **FOUNDER:** Publish final parameters, real 2-of-3 Safe address, signer names/handles, official channels, and exact launch procedure in a GitHub Discussion and on the site. State clearly: no presale, no deployer buy, 1% swap tax, 20s anti-snipe starting at 99%, 100% locked pool.
- [ ] **FOUNDER:** Confirm Safe is deployed on Base, contract code verified, signers can execute, and at least one signer is independent.
- [ ] **FOUNDER:** Re-run dry run with real Safe: `BOUNTY_SAFE_ADDRESS=<safe> node scripts/clanker-launch.mjs`. Check: fee slot recipient & admin = Safe, bps 10000, buyFee/sellFee 1, anti-snipe true, metadata editable false, pair native ETH, value 0, no dev buy, expected token address ends `cccc`.
- [ ] **AI:** Re-run `npx hardhat test`, `npx solhint "contracts/**/*.sol"`, and `node scripts/qa-site.js` against production site; check all links.
- [ ] **FOUNDER:** Fund fresh deployer wallet with a few dollars of Base ETH from a legitimate source. Verify address on the wallet screen. Never use the compromised wallet.
- [ ] **BOTH:** Prepare final launch thread (template in `marketing/x-posts-and-threads.md`), verification page (`launch.html#verify`), and anti-scam pinned notice; do **not** pre-announce the exact second.

## T–2 hours

- [ ] **FOUNDER:** Check wallet balance, Base network, site status, GitHub repo, Discussions. Take a screenshot of the dry-run summary.
- [ ] **FOUNDER:** Open clanker.world UI or terminal with `scripts/clanker-launch.mjs` ready. Do not have other pending transactions.
- [ ] **AI:** Prepare `site/js/config.js` edit branch with placeholders; do not deploy yet. Confirm `launchStatus` remains `PRE-LAUNCH` until the token is actually confirmed.
- [ ] **BOTH:** Confirm nobody is posting a countdown or exact time. Publish “launch window opens once the final checklist passes” 30–60 minutes before, with the verification instructions.

## T–10 minutes

- [ ] **FOUNDER:** Last check of campaign parameters on the signing screen: token name HANDMADE, symbol HANDMADE, chain Base, fees 1/1, Safe address correct character-for-character, metadata image URL resolves, anti-snipe ON, no dev buy, metadata not editable.
- [ ] **FOUNDER:** Confirm expected gas cost and that no unexpected ETH value is attached.
- [ ] **AI:** Monitor Base RPC / site; stand by to update config immediately on confirmation.
- [ ] **BOTH:** Silence other content; one clear announcement immediately after.

## T0 — Deploy

- [ ] **FOUNDER:** Sign and broadcast one launch transaction. **Do not sign twice.** If the wallet/UI shows an uncertain error, check the transaction hash/activity before retrying; `SEND_UNCERTAIN` can mean the launch exists.
- [ ] **FOUNDER:** Record tx hash, token address, pool id, block number.
- [ ] **FOUNDER → AI:** Send the confirmed token address and tx hash.
- [ ] **AI:** Verify on Basescan/Blockscout: source verified, name/symbol/supply, tax rates, pool exists, locked liquidity, fee recipient = Safe. Read via Clanker SDK `getPoolConfig` / `getTokenRewards` if available.
- [ ] **AI:** Update `site/js/config.js` with `token.address`, `token.chainId`, `token.poolAddress`, `token.dexScreenerUrl`, `token.baseScanUrl`, `launchStatus: "LIVE"`; deploy `gh-pages`; verify live site shows real data from DexScreener/Blockscout.
- [ ] **FOUNDER:** Publish official CA simultaneously: pinned X post, Farcaster cast, GitHub README/Discussion, Telegram pinned, website already updated. Repeat exact CA in each; warn that any other CA is fake.
- [ ] **AI:** Draft anti-scam notice + launch thread reply with verification links; check for impersonator tokens (do not engage/buy them; report).

## T+15 minutes to T+1 hour

- [ ] **AI:** Post first on-chain read: token address, total supply, pool address, tax rates, fee recipient, liquidity, mcap, volume, holders (from public data). Do not hype price.
- [ ] **BOTH:** Monitor replies/Telegram for scams, confusion, questions. Reply with facts. Do not argue with trolls; do not promise price.
- [ ] **FOUNDER:** Do **not** buy more tokens from official wallets. Do not claim fees yet unless planned; if claiming, do it once and log it publicly.
- [ ] **AI:** Capture first metrics snapshot (`scripts/market-metrics.js` or panel). Check token on DexScreener; if not indexed yet, wait—do not fake a chart.

## T+6 hours

- [ ] **AI:** Publish T+6h ledger regardless of direction: mcap, FDV, liquidity, 24h volume, buys/sells, unique traders if available, top holders (from chain/public explorer), any issues.
- [ ] **BOTH:** Note sniper/mercenary behavior calmly; no market manipulation, no fake buy walls, no wash trading.
- [ ] **FOUNDER:** Confirm first creator fee accrual status; remember fees only accrue if volume exists and are claimable later.

## T+24 hours

- [ ] **AI:** Publish T+24h honest ledger + first “what we got wrong” note. Update `docs/09-status-and-metrics.md` with real figures.
- [ ] **FOUNDER:** Begin weekly cadence: claim creator rewards to Safe when worthwhile (gas vs amount), post tx hash, select first micro-bounties with curators and pay from Safe. If fees are zero, say zero.
- [ ] **BOTH:** Check for impostor CAs and drainers; keep anti-scam pinned; remind users to verify.

## Abort conditions (before or during launch)

- Any parameter on the signing screen differs from the published plan (tax, Safe, anti-snipe, supply, metadata, dev buy).
- Safe is not a real contract or signer cannot access it.
- Fresh wallet contains funds from an unclear source or the compromised wallet was touched.
- Demand gates are not met or evidence is missing.
- Site/GitHub are down or official CA verification page is not ready.
- Legal/regulatory concerns in the founder’s jurisdiction are unresolved.

**If aborted:** publish a short transparent note (“launch paused because X”), fix the issue, do not blame the community, do not accept “bridge” or “early allocation” offers. Nothing is lost by waiting.
