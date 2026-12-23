# HANDMADE — $HANDMADE

> **AI can fake perfect. It can’t fake handmade.**
> Handmade isn’t a purity test. It’s a human standing behind the work.

**Status: PRE-LAUNCH. Not live on mainnet. Nothing for sale. No presale. No token address exists on Base mainnet.**

A fair-launch culture coin for people who still make things, with a free browser-only **Human-Made Studio**, an ownerless **Authorship Registry** (testnet live), a fully open-source build, and an honest launch gated on human action and real community participation.

## Live links

| What | Where |
|---|---|
| Website | https://yahyahackedyouu.github.io/handmade/ |
| Free Studio (no wallet, no uploads) | https://yahyahackedyouu.github.io/handmade/studio.html |
| Manifesto | https://yahyahackedyouu.github.io/handmade/manifesto.html |
| Registry (Base Sepolia testnet) | https://yahyahackedyouu.github.io/handmade/registry.html |
| Launch plan, gates & live metrics | https://yahyahackedyouu.github.io/handmade/launch.html |
| Transparency, sources & limits | https://yahyahackedyouu.github.io/handmade/transparency.html |
| GitHub repo | https://github.com/yahyahackedyouu/handmade |
| Community HQ (GitHub Discussions) | https://github.com/yahyahackedyouu/handmade/discussions |

Official channels are only those linked above. Social handles are not yet active; we will never DM first or ask for seed phrases/private keys.

## Real metrics (honest snapshot)

As of **23 December 2026** (pre-launch):

| Metric | Value |
|---|---|
| Mainnet token | **None — not launched** |
| Circulating market cap / FDV | **$0 / $0** |
| Liquidity / 24h volume | **$0 / $0** |
| Token holders | **0** |
| Presale / team allocation | **None** |
| Real money spent from founder funds | **$0** |
| Token / Registry / Studio | Built; testnet rehearsed; site live |
| Mainnet launch | **Blocked** — requires human founder to create fresh wallet + public 2-of-3 Safe, fund Base gas, meet community gates, and sign |

Machine-readable snapshot: `data/market-metrics.json` (regenerate with `node scripts/market-metrics.js`). Full status: [`STATUS.md`](STATUS.md) and [`docs/09-status-and-metrics.md`](docs/09-status-and-metrics.md).

## What is built

- **Brand:** HANDMADE wordmark + scruffy Thumb mascot, code-drawn SVG/PNG logo system, token icon, circular stamp, X banner, OG image, six promo graphics, printable sticker sheet, self-hosted fonts with licences (`brand/`). Starter art is **AI-produced under a human brief and openly disclosed**; no human artist has been commissioned yet.
- **Website (`site/`):** static, responsive, zero-backend, accessible; landing page, manifesto, free **Studio** (client-side image stamping: 4 seal styles, ink colors, placement, scale, caption/credit/serial, local SHA-256, download, share, optional testnet Registry signing via browser wallet), **Registry** reader/verifier, launch plan/gates/metrics, transparency page, 404.
- **Contracts (`contracts/`):**
  - `HandmadeToken.sol` — fixed-supply (1B), ownerless OpenZeppelin 5.6.1 ERC-20 (reference/backup; no mint/pause/blacklist/upgrade/tax).
  - `HandmadeRegistry.sol` — ownerless, non-upgradeable, no-funds attestation registry; content-hash uniqueness, bounded strings, creator-only irreversible revoke.
- **Tests & analysis:** 15 Hardhat tests passing; Solhint 0 errors (19 NatSpec warnings); independent Antigravity Pro review (no Critical/High, one Medium first-to-file squatting trade-off disclosed); npm production audit 0 vulnerabilities.
- **Base Sepolia testnet (both source-verified on Blockscout):**
  - Reference token: `0x246A44e27e9D0C570af43F3aC3f857f246Ce2fa9`
  - Registry: `0x7a26aa7F92fE225A27603A13E733189A540A7E30` (2 sample attestations)
  - Testnet-only deployer: `0x60e4C4ABFBf42cf6A04C82eDA1f82B6170d40938` (funded via public PoW faucet + Base official bridge; no real funds)
- **Launch preparation:** Clanker v5 mainnet dry run succeeded (`docs/evidence/clanker-dry-run.txt`): `createLaunch`, value 0, ~2.765M gas, no dev buy, 1%/1% swap tax, anti-snipe ON, metadata edits disabled; real 2-of-3 Safe placeholder must be replaced before launch. Guarded scripts refuse mainnet without explicit human flags.
- **Docs (`docs/`):** market research, concept selection, brand, tokenomics, launch-platform research, security, marketing playbook, launch runbook, status/metrics, Antigravity usage log, AI logs, evidence.
- **Marketing kit (`marketing/`):** 30-day organic calendar, X posts/threads, Reddit/Farcaster/Telegram/Discord playbooks, outreach templates, short-video scripts, channel setup & moderation SOP, launch-day sequence.

## What is NOT done (the honest blocker)

1. **Mainnet token, pool, Safe, and Registry are not deployed.** The AI operator is not allowed to sign mainnet transactions, move money, buy services, or make financial commitments; the founder is away. Testnet deployment was done with a fresh testnet-only wallet and free faucet funds.
2. **Community gates are 0/5 met.** 25+ curator-reviewed community stamps, 100+ genuinely engaged people, 3 volunteer reviewers/co-signers, 48h pre-announcement, and independent pre-flight review are required before launch.
3. **Social accounts are not created** (founder credentials/verification needed). GitHub Discussions is the only official community channel currently active.
4. **$50,000 genuine circulating market cap is not achieved** — it cannot be, because no token is live and no financial action was authorized. That is the internal objective, not a public promise.
5. **No third-party security audit or legal review.** Clanker/Basepad/Uniswap contracts are third-party dependencies with their own risks.

**Next action is the human founder’s** — see `docs/LAUNCH_RUNBOOK.md` and `STATUS.md`.

## Quickstart (developers)

```powershell
npm install
npx hardhat test                                  # 15 passing
npx solhint "contracts/**/*.sol"                  # 0 errors
node brand/build-logo.js                          # rebuild SVG/PNG logos
node brand/render-templates.js                    # rebuild promo graphics
python -m http.server 8787 --directory site       # local site at http://127.0.0.1:8787
node scripts/qa-site.js                           # Playwright QA crawl (installed Chrome)
node scripts/market-metrics.js                    # honest metrics snapshot -> data/market-metrics.json
node scripts/clanker-launch.mjs                   # Clanker v5 DRY RUN (no key, sends nothing)
```

Testnet-only deployment key (if `.env` exists) is gitignored and must never hold real assets. Never commit `.env`, seed phrases or private keys. Mainnet scripts refuse to run without explicit human confirmation flags.

## Repository map

```
site/                  static website (deployed from gh-pages branch)
contracts/             Solidity 0.8.28 contracts
test/                  Hardhat tests (15)
scripts/               deploy, attest, verify, Clanker dry-run/send, metrics, QA
deployments/           Base Sepolia deployment record + standard input JSON
brand/                 SVG sources, fonts, asset generators, PNG/SVG exports
marketing/             ready-to-use organic growth kit
docs/                  research, strategy, tokenomics, security, runbook, status, AI logs, evidence
data/                  market metrics snapshot (real zeros pre-launch)
tools/                 local Antigravity helper (never contains credentials)
prompts/               prompts used for Antigravity sessions
```

## Disclosures & licence

- AI operator built this under a human brief using the founder’s Antigravity subscription (Gemini Neon-high, Pro/Helium, Flash/Hydrogen) and OpenCode. Full log: `docs/10-antigravity-usage.md`. Starter art/code/copy are AI-assisted; “handmade” means human accountability/taste, not “AI-free.” See `TRANSPARENCY.md` and the website transparency page.
- Code: MIT (`LICENSE`). Brand illustrations: CC BY 4.0 with credit. Fonts: Apache-2.0 / SIL OFL (licences in `brand/fonts/`).
- Nothing here is investment, legal or tax advice. Crypto assets are volatile; you can lose everything. HANDMADE is a pre-launch culture project and potential memecoin with no intrinsic value, no expected return and no revenue/yield/profit promise. There is no legal entity or foundation; bounty grants are discretionary and recipients handle their own taxes.
