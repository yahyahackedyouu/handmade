# Market Research Dossier — 23 December 2026

**Prepared by:** AI operator (OpenCode) with research cross-checks from Antigravity models.
**Scope:** current crypto market conditions, narratives, launch venues, internet culture and an underserved niche that a zero-budget, fair-launch project can credibly pursue.
**Caveat:** market data moves hourly. Every number below is dated and sourced. Nothing here is a price prediction.

## 1. Executive read

1. **The market is in extreme fear.** BTC traded around **$45,961** and ETH around **$1,520** in the week ending 21 December 2026 (Spectre Intelligence, "The week in crypto so far", 21 Dec 2026). Fear is high and retail risk appetite is weak.
2. **Meme launches are abundant and mostly dead on arrival.** On Tuesday 22 December 2026, **49,643** coins launched on pump.fun; only **749 (1.51%)** graduated, and **92%** had no trade at all in their second hour (pumpdata.fun). On Base, one census counted roughly **10,000–18,000 new pools/tokens per day** in mid-December (createbasetoken.com; Codex Scan). A generic animal/AI coin has close to zero odds.
3. **Crypto attention is concentrated in AI agents — and in a backlash against synthetic content.** AI Agents were the top narrative on X around 20–22 December 2026 (437 mentions; Spectre). At the same time, mainstream culture is in open revolt against AI slop:
   - Bain & Company's year-end survey, reported 21–22 December 2026, found **53% of US 18–24s refused to engage with AI-generated content** in 2026, up from 43% in 2025.
   - The same survey reports **50% of US consumers (43% in the UK) penalize creators for using AI in the core creative work**, while research, fact-checking, ideation and production support draw far less penalty.
   - Vogue, The New Yorker, The Guardian, WSJ, BBC and WIRED all covered the "anti-AI / handmade / janky / lo-fi / effort-signalling" aesthetic in 2026.
4. **Base is the strongest venue for a micro-cap fair launch right now.** Base average daily DEX volume was around **$3.36B** in the week to 21 December (Spectre), comparable to Ethereum and ahead of Solana ($1.47B). Base is EVM, cheap, Phantom-compatible, and has a native fair-launch culture via Clanker.
5. **The gap:** crypto is building louder AI agents while audiences are turning away from synthetic content. Almost nobody is turning the anti-slop cultural moment into a **credible, transparent, non-extractive crypto community with a real free tool**. That is the wedge.

## 2. Market and narrative data (December 2026)

| Indicator | Reading | Source / date |
|---|---|---|
| BTC price | ~$45,961 (30d −17.65%) | Spectre Intelligence, 21 Dec 2026 |
| ETH price | ~$1,520 (7d +2.81% vs BTC, 30d −2.57%) | Spectre Intelligence, 21 Dec 2026 |
| AI Agents narrative | Top 24h mover on X; 437 mentions; BNB AI tokens active | Spectre, 21–22 Dec 2026 |
| Solana Memes chatter | 0.69× its 7-day average (cooling) | Spectre, 21 Dec 2026 |
| Base Memes chatter | 0.87× average; SPX, PEPE, DOG, TOSHI lead | Spectre, 22 Dec 2026 |
| Base DEX volume | ~$3.36B daily average (+8.01%) | Spectre, 21 Dec 2026 |
| pump.fun launches (22 Dec) | 49,643 launched / 749 graduated (1.51%) / 92% zero trades in hour 2 | pumpdata.fun, 22 Dec 2026 |
| Base new tokens (16 Dec) | ~17,806 launches; ~18,214 new pools | createbasetoken.com census |
| Base launchpads | Zora Creator, Doppler, Zora, Clanker V5, o1.exchange, Bankr, Virtuals | Codex Scan, Dec 2026 |
| Clanker v5 fees | 230 launches/30d; ~$340K fees in 30 days across the observed sample | MemeFees, 20 Dec 2026 (sample-based) |
| US 18–24 refusing AI content | 53% in 2026 vs 43% in 2025 | Bain & Company survey, reported 21–22 Dec 2026 |
| US / UK consumers penalizing AI in core creative work | 50% / 43% | Bain & Company, Dec 2026 |
| Search for exact ticker `HANDMADE` | No exact DEX pair found at check time | DexScreener API, 23 Dec 2026 |

Other narrative signals: Quantum security and tokenized stocks/RWA are heating up in newsroom coverage (TheChainObserver, 22 Dec 2026), and Robinhood Chain / Elysium are emerging launch venues. Both are either too capital-intensive, too regulated, or too technically demanding for a zero-budget culture play. Perp DEXs and DeFi show strong fundamentals but require real products and liquidity.

## 3. Internet culture signals (why "human-made" now)

- **"Anti-slop" is an aesthetic, not just a complaint.** The Guardian (8 Jun 2026) describes a turn toward "the conspicuously handmade, the janky, even the primitive". Vogue (30 Mar 2026) notes "messiness, texture, scribbles, and slightly awkward compositions are becoming visual cues of human involvement". The New Yorker (6 May 2026) profiled a "lo-fi rebellion against A.I."; even AI companies are adopting rough, hand-drawn branding to signal authenticity.
- **Handmade is being used as a trust signal.** BBC (16 Mar 2026) documented at least eight competing "human-made / AI-free" labels. WSJ (2 Nov 2026) and Glossy (5 Nov 2026) documented luxury brands pivoting to hand-drawn animation and stop-motion. Fast Company and others call it "effort signalling".
- **Young audiences are actively rejecting synthetic media.** Bain's 53% refusal figure among US 18–24s is the clearest quantitative signal. The frustration crosses political lines and is strongest in creative work.
- **Existing responses are fragmented.** Certification labels are competing and confusing; brands use "human-made" as an ad slogan. No consumer-facing, fun, crypto-native cultural community owns the idea with a simple ritual.

## 4. Launch venue landscape

| Venue | Mechanics | Fit for HANDMADE | Verdict |
|---|---|---|---|
| **Clanker v5 (Base)** | 1B fixed supply, full supply in a Uniswap v4 pool, locked liquidity, buy/sell tax 1–10% (Clanker takes 0.5–1% of trade), creator reward recipients configurable, anti-snipe on by default, no seed capital required | Established Base-native rail; fee recipient can be a public bounty Safe; metadata can be locked; token address ends in `cccc` | **Primary** |
| **Basepad v2 (Base)** | 1B fixed supply ERC-20, 100% supply in locked single-sided Uniswap v4 position, 1% or 3% pool fee, 95% of creator fees to named beneficiaries (or burn), 5% to Basepad, gas-only launch | Cleaner tax story (0% ERC-20 transfer tax, 1% swap fee), fees in ETH only; newer platform, less battle-tested | **Backup** |
| **Direct Uniswap v4 (Base)** | Deploy ERC-20 + create pool + lock LP yourself | Maximum control, but needs ETH seed liquidity and manual LP locking; more operational risk | Fallback only |
| **pump.fun (Solana)** | Bonding curve, 49k launches/day, 1.5% graduation | Crowded, pump.fun culture is AI/animal-slop-heavy; no Base fit; Phantom supports Solana but user’s compromised wallet story argues for a clean EVM plan | Rejected |
| **Basepad/Clanker competitors (o1, Doppler, Zora, Bankr)** | Various launchpads / social tokens | Zora/Bankr skew creator/social token models; o1/Doppler are newer; less documentation than Clanker | Not selected |
| **Robinhood Chain / Elysium** | Emerging ecosystems with launchpads | Smaller liquidity/user base, extra bridging and wallet confusion | Not selected |

## 5. Holder and market-cap math for a genuine $50K

- At **$50,000 circulating market cap** with 1,000,000,000 supply, token price = **$0.00005**.
- With 100% of supply in the pool, circulating supply = FDV = 1B. Market cap = 2 × ETH-side pool value (for a 50/50 constant-product pool in equilibrium). At $50K mcap, the pool would hold roughly **$25K of ETH-side liquidity** (more if price moved through a concentrated range; exact figure depends on the pool curve and price path).
- Who can hold a $50K floor? Roughly **100–150 genuine holders with $200–$500 average** + organic churn, or ~70 core believers at $350 + liquidity. This is not a “million followers” goal; it is a small, committed community goal. It still cannot be faked.
- Starting conditions: Clanker v5 sets the starting price (no user-specified initial mcap). The exact starting mcap will be read from the simulation on launch day. Reaching and sustaining $50K requires real net buying and retention after the initial sniper/mercenary churn. No paid market maker is planned.
- Mainnet gas: dry run of the exact Clanker launch transaction on 23 Dec 2026 estimated **2,765,105 gas** at ~6 gwei → **~0.000017 ETH** (~cents) for execution, plus Base L1 data fees; a few dollars of Base ETH is a safe gas budget. No seed liquidity is needed with Clanker’s single-sided pool.

## 6. Implications and risks

**What this supports:** a low-cost Base fair launch, a cultural meme with a real free tool, no presale, transparent treasury, Clanker as launch rail, and a launch delayed until real demand exists.

**What this argues against:** launching immediately into the holiday liquidity trough; paying for trends; yet another AI agent token; copying Hibernates / Smudge / Scribble / LOFI (all discovered as existing or adjacent collisions); promising “0% tax” while using a rail that charges 1% (must disclose the trade tax); or pretending the project is “AI-free” when AI tools built it.

**Open uncertainties:** Bain figures are secondary reports; ticket size and timing of the anti-AI backlash can reverse; Clanker mechanics can change; a larger player can copy the concept; none of our market assumptions guarantee demand. These are tracked in `docs/09-status-and-metrics.md` and the kill criteria in the launch plan.
