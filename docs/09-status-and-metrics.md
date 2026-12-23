# Status, Metrics & Evidence Ledger

**Snapshot time:** 23 December 2026, ~06:55 UTC (check exact timestamps in evidence files).
**Overall status:** PRE-LAUNCH. Mainnet token not deployed. Real money spent: $0. Market cap: $0. Internal $50,000 objective: **not met** (cannot be met without a live token and genuine demand).

## 1. Real market and community metrics

| Metric | Value | Source / caveat |
|---|---|---|
| Mainnet token address | none | `site/js/config.js` `token.address = null` |
| Circulating market cap | **$0** | No token exists; `data/market-metrics.json` |
| FDV | **$0** | same |
| Liquidity | **$0** | same |
| 24h volume | **$0** | same |
| Token holders | **0** | same; testnet holders excluded |
| Website (live) | https://yahyahackedyouu.github.io/handmade/ | GitHub Pages, built from `gh-pages` branch; HTTP 200 verified |
| GitHub repo | https://github.com/yahyahackedyouu/handmade | public, MIT; Discussions enabled |
| GitHub stars / forks / watchers | 0 / 0 / 0 | `gh repo view`, 23 Dec 2026 (new repo) |
| GitHub Discussions | 3 seed threads by founder account | Start Here, Stamp Gallery, Launch Gates; **0 external replies** at snapshot |
| Aggregate page loads (all site pages) | **92** at snapshot | Abacus counter `handmade-coin-2026/site-views`; includes our QA/Playwright loads, reloads and possible bots; **not unique humans** |
| X / Farcaster / Telegram / Discord | **not created / not linked** | No credentials/verification used; handles should be reserved by founder before promotion |
| Studio downloads | not directly measured | Client-side only; no analytics on downloads. Do not invent a count. |
| Community-submitted stamps | **0 verified external submissions** | 0/5 community gates met |
| Real money spent | **$0** | Testnet gas from public PoW faucet + official bridge |

## 2. Build status

| Workstream | Status | Evidence |
|---|---|---|
| Market research, 3+ concepts compared, name collision checks | Done | `docs/01-market-research.md`, `docs/02-concept-selection.md` |
| Brand system + logo/seal/banners/memes/sticker sheet | Done | `brand/exports/`, `brand/exports/promo/`, `site/assets/` |
| Website + Studio + Registry reader + launch/transparency pages | Done & live | `site/`; `docs/evidence/qa-live-report.txt` (7 pages desktop + 3 mobile checks: 0 errors, 0 failed requests, 0 overflow) |
| Studio e2e (upload, hash, stamp styles, download) | Done & live | `docs/evidence/screens/live-studio-zine.png`, `live-download-handmade-hm-d8becb.png` (708,964 bytes); hash/serial generated locally; 0 console errors |
| Smart contracts | Done | `contracts/HandmadeToken.sol`, `contracts/HandmadeRegistry.sol` |
| Automated tests | **15 passing** | `docs/evidence/hardhat-test.txt` |
| Static analysis | Solhint **0 errors** (19 NatSpec warnings); npm production audit 0 vulns; 51 transitive dev-only audit findings | `docs/evidence/solhint.txt`, `npm-audit-prod.txt`, `npm-audit-all.txt` |
| Independent AI code review | No Critical/High; 1 Medium trade-off disclosed | `docs/ai_logs/05_contract_review_pro.md` |
| Independent AI claims audit | High/Medium items fixed in public copy | `docs/ai_logs/06_claims_audit_neon.md` |
| Testnet deploy (Base Sepolia) | Done; both sources verified | `deployments/baseSepolia.json`, `docs/evidence/testnet-funding.md`, `verify-token-final.txt` |
| Testnet sample attestations | 2 on-chain entries | `site/registry.html` live reads total=2, cards=2; `docs/evidence/attest-1.txt`, `attest-2.txt` |
| Registry live read/verify | Works on live site | Playwright live check: total 2, cards 2, verify returned entry #1 |
| Honest metrics panel | Live; pre-launch shows $0 / not live | `docs/evidence/qa-live-report.txt`, live `launch.html`; `scripts/market-metrics.js` |
| Clanker v5 dry run | Done; unsigned tx built against live Base | `docs/evidence/clanker-dry-run.txt` |
| Marketing kit + playbook + calendar + scripts + outreach | Done | `marketing/`, `docs/07-marketing-playbook.md` |
| Antigravity usage log | Done | `docs/10-antigravity-usage.md`, `docs/ai_logs/` |
| GitHub Pages deployment | Live | `gh-pages` branch; Pages build `built`; QA live passed |

## 3. What blocks the $50,000 objective (requires the human founder)

1. **Authorization & mainnet signing.** The brief forbids deploying/signing with the founder’s funds, moving money, or making financial commitments. The AI cannot broadcast the token launch. A human must review, fund gas (a few dollars of Base ETH), and sign.
2. **Fresh wallet + public 2-of-3 Safe.** The old wallet is treated as compromised; never reuse it. Safe signers/address must be created and published. Dry run currently uses a placeholder burn address for the fee slot.
3. **Social distribution & accounts.** Without founder-created accounts, there is no organic reach beyond GitHub/website; 0 external community members at snapshot.
4. **Community gates 0/5.** 25+ curator-reviewed submissions, 100+ genuinely engaged people, 3 volunteers, 48h pre-announcement, independent pre-flight review.
5. **Real demand cannot be guaranteed.** Even with a perfect launch, most tokens fail. A $50K genuine market cap requires real net buyers and sustained community participation; this plan does not buy, fake or wash demand.

## 4. What did NOT happen (explicitly)

- No mainnet token, pool, presale, airdrop, Safe, or Registry on Base mainnet.
- No transactions signed on mainnet; no real funds moved; no services purchased; no financial commitments.
- No access to Phantom or any browser wallet secrets; no use of the compromised wallet.
- No social accounts created or automated; no fake followers, holders, volume, replies or engagement; no bots, alt accounts or wash trading.
- No third-party audit or legal opinion.
- No claims that the starter art was hand-drawn by a human; no “AI-free” certification of AI-built assets.
- No claim that $50K market cap was reached.

## 5. Verification commands (re-run by anyone)

```powershell
# tests and static checks
npx hardhat test
npx solhint "contracts/**/*.sol"
# live site crawl (7 pages desktop, 3 mobile)
node scripts/qa-site.js https://yahyahackedyouu.github.io/handmade
# honest metrics snapshot
node scripts/market-metrics.js
# Clanker v5 dry run (no key; sends nothing)
node scripts/clanker-launch.mjs
# read registry from Base Sepolia via script (see scripts/attest.js for ABI pattern) or open /registry.html
```

## 6. Evidence index

| File | Shows |
|---|---|
| `docs/evidence/hardhat-test.txt` | 15 passing tests |
| `docs/evidence/solhint.txt` | 0 errors, 19 NatSpec warnings |
| `docs/evidence/npm-audit-prod.txt` / `npm-audit-all.txt` | 0 production vulns; 51 dev-only transitive findings |
| `docs/evidence/deploy-base-sepolia.txt` | deployment addresses, tx hashes, balances |
| `docs/evidence/testnet-funding.md` | PoW faucet claim, bridge tx, funding path |
| `docs/evidence/bridge-sepolia-to-base.txt` | bridge execution log |
| `docs/evidence/verify-blockscout.txt` | registry source verified |
| `docs/evidence/verify-token-final.txt` | token source verified (`is_verified=true`) |
| `docs/evidence/attest-1.txt`, `attest-2.txt` | sample entries #1, #2 |
| `docs/evidence/clanker-dry-run.txt` / `.stderr.txt` | live Clanker v5 dry run tx + gas estimate |
| `docs/evidence/qa-live-report.txt` | live site crawl results (0 errors, 0 overflow) |
| `docs/evidence/market-metrics-prelaunch.txt` | honest zeros pre-launch |
| `docs/evidence/screens/` | desktop/mobile screenshots and live Studio outputs |
| `docs/ai_logs/` | Antigravity model outputs used and critiqued |
