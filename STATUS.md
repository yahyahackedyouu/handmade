# HANDMADE — Status Dashboard

**Snapshot:** 23 December 2026 (pre-launch)
**Live site:** https://yahyahackedyouu.github.io/handmade/
**GitHub:** https://github.com/yahyahackedyouu/handmade · **Discussions:** https://github.com/yahyahackedyouu/handmade/discussions

## Headline

- **Token live on mainnet?** No. Nothing for sale. No presale.
- **$50,000 genuine market cap achieved?** **No — $0.** Not achievable without a human-authorized, funded mainnet launch and genuine demand.
- **What exists now:** live website, free browser-only stamp Studio, Base Sepolia testnet token + source-verified Authorship Registry with 2 sample entries, 15 passing contract tests, independent security/claims reviews, Clanker v5 dry-run launch transaction, open-source repo + Discussions, full brand/marketing kit, docs and evidence.
- **What is blocked:** mainnet launch needs the human founder to (1) create a fresh wallet + public 2-of-3 Safe, (2) fund only Base gas, (3) reserve social accounts, (4) meet 5 community/review gates, (5) sign the Clanker v5 launch and update site config. The AI operator cannot sign mainnet transactions, move money or buy services.

## Real numbers (no fabrication)

| Metric | Value | Note |
|---|---|---|
| Mainnet market cap / FDV | $0 / $0 | no mainnet token exists |
| Liquidity / 24h volume | $0 / $0 | no pool exists |
| Token holders | 0 | testnet holders excluded |
| Website | Live (HTTP 200) | GitHub Pages, 7 pages; QA desktop + mobile passed, 0 console errors, 0 horizontal overflow |
| Aggregate page loads | 92 at snapshot (growing) | Abacus counter; includes our own QA/Playwright loads, reloads, possible bots; not unique humans |
| GitHub stars / forks / watchers | 0 / 0 / 0 | new public repo |
| Official seed Discussions | 3 | Start Here, Stamp Gallery, Launch Gates; 0 external replies at snapshot |
| External community submissions | 0 | community gates 0/5 |
| Real money spent | $0 | testnet gas from public PoW faucet + official bridge |

## Evidence highlights

- **Tests:** 15 passing (`docs/evidence/hardhat-test.txt`)
- **Static analysis:** Solhint 0 errors (`docs/evidence/solhint.txt`); npm production audit 0 vulns (`npm-audit-prod.txt`)
- **Independent AI review:** no Critical/High; 1 Medium trade-off (first-to-file hash squatting) disclosed (`docs/ai_logs/05_contract_review_pro.md`)
- **Testnet (Base Sepolia, chain 84532):**
  - Registry `0x7a26aa7F92fE225A27603A13E733189A540A7E30` — source verified, 2 entries
  - Reference token `0x246A44e27e9D0C570af43F3aC3f857f246Ce2fa9` — source verified
  - Evidence: `docs/evidence/testnet-funding.md`, `deployments/baseSepolia.json`
- **Clanker v5 dry run:** `createLaunch`, value 0, ~2,765,105 gas (~0.0000166 ETH execution at run-time gas price), anti-snipe ON, metadata edits off, 1%/1% tax, placeholder Safe must be replaced (`docs/evidence/clanker-dry-run.txt`)
- **Live site checks:** `docs/evidence/qa-live-report.txt`; live Studio produced/downloaded a 708,964-byte stamped PNG and computed SHA-256/serial locally; live Registry read 2 entries; metrics panel shows $0 PRE-LAUNCH.

## What the human founder must do next

Read `docs/LAUNCH_RUNBOOK.md` (same as `docs/08-launch-runbook.md`). Summary:

1. Read the plan, risk disclosures, security audit and claims audit. Get local legal/tax advice if needed.
2. Create a **fresh** wallet (never reuse the exposed wallet) + **public 2-of-3 Safe on Base** with at least one independent signer. Publish address/signers.
3. Reserve official social handles, enable 2FA, then link them on the site/GitHub. Never claim unlinked accounts.
4. Fund the fresh wallet with only a few dollars of Base ETH from a legitimate source.
5. Complete community gates: 25+ curator-reviewed community stamps, 100+ genuinely engaged people, 3 volunteers/co-signers, 48h pre-announcement, independent pre-flight review. Evidence in GitHub Discussions.
6. Re-run dry run with the real Safe: `BOUNTY_SAFE_ADDRESS=0x... node scripts/clanker-launch.mjs`. Confirm fee slot recipient/admin = Safe, tax 1/1, anti-snipe ON, no dev buy, value 0, expected address ends `cccc`.
7. Only if all gates pass, sign the Clanker v5 launch from the fresh wallet. Immediately verify on Basescan, update `site/js/config.js` (`token.address`, `poolAddress`, `launchStatus: "LIVE"`), deploy `gh-pages`, publish the CA everywhere at once, and post the T+1h/T+6h/T+24h honest ledgers.
8. If gates are not met: do not launch. Keep running the free Studio, challenges and weekly ledgers.

## Official vs fake

- Only links on the live website and GitHub repo are official. Social channels will be listed there once created.
- No presale, no airdrop, no whitelist, no “wallet validation.” No official account will DM first or ask for a seed phrase/private key.
- Any token/contract claiming to be `$HANDMADE` today (before the official announcement) is fake.

## Key docs

`docs/01-market-research.md` · `docs/02-concept-selection.md` · `docs/03-brand-strategy.md` · `docs/04-tokenomics.md` · `docs/05-launch-platform-research.md` · `docs/06-security-audit.md` / `docs/SECURITY.md` · `docs/07-marketing-playbook.md` · `docs/08-launch-runbook.md` / `docs/LAUNCH_RUNBOOK.md` · `docs/09-status-and-metrics.md` · `docs/10-antigravity-usage.md` · `marketing/` · `docs/evidence/`
