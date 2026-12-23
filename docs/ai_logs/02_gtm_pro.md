<!-- Antigravity model requested: pro; title: GTM plan - zero budget Base launch -->

CONVERSATION_ID: 19594f2d-f834-42c1-9192-5551e3293aa6
# $HANDMADE — Launch Operator Brief (23 Dec 2026)

## 1. The Brutal Market Read
- **Sentiment:** Extreme Fear (Alternative.me sitting around **9–10**, after dipping to **6** earlier this month; CoinMarketCap's index hit **2–4**), with BTC stabilizing near the mid-$45K range off late-2025 highs.
- **Timing trap:** Launching a token **today** drops you straight into record fear **plus** Dec 24–Jan 2 holiday liquidity rot. Pure "ticker first, utility later" coins get farmed and die in 48 hours right now.
- **Strategic recommendation:** **Ship the free product now; hold mainnet TGE until post–New Year's** (or gate TGE on real studio usage). Use the quiet fear window to earn trust while every mercenary launch is sleeping.
- **Base narrative edge:** Early in 2026, the Base App sunsetted its social feed and Creator Rewards to focus on trading, payments, and AI agents. Base is saturated with agent-launched coins — an **anti-AI-slop, human-made culture coin on the agent chain** is a sharp contrarian wedge.

---

## 2. Two Non-Negotiable Credibility Rules
1. **Disclose the AI operator openly.** Publish a `TRANSPARENCY.md` on day one: *"AI wrote code drafts, site scaffolding, and ops checklists. Humans drew the seal, approved the strategy, signed the chain, and own the art."* Hiding AI assistance in an anti-AI-slop project is instant reputational death; radical honesty turns it into a proof point.
2. **Separate the tool from the coin.** Human-Made Studio and the registry work **100% free with zero wallet, zero token gate, zero uploads** (client-side SHA-256 + Canvas/SVG stamping). Never lead with `$HANDMADE` when talking to non-crypto artists — lead with *"free offline-capable stamp tool that never scrapes your art."*

---

## 3. Token & Fair-Launch Architecture (Base)
- **Supply & tax rule:** Fixed **1,000,000,000** supply, zero mint/blacklist/pause, **0% ERC-20 transfer tax**.
- **Critical honesty distinction:** Zero transfer tax does **not** mean zero DEX pool fee. Document publicly whether creator revenue comes from **standard Uniswap pool LP swap fees** so traders never mistake a pool fee for a hidden tax.
- **Recommended launch rail (pick one before TGE):**
  - **Option A — Direct factory deploy via Clanker v4 (Uniswap v4 pool + hooks):** Zero upfront LP requirement; pin `tokenAdmin` and creator reward recipient directly to a **Base Safe multisig** (2-of-3 or 3-of-5 named community/founder signers, not an EOA). Verify the exact deployment config keeps transfer taxes strictly at **0%** (some later v5 configs allow optional trade taxes). **Do not deploy by publicly tagging an AI launchbot** — that breaks brand optics. Commit publicly that pool **fee rights** will never be wrapped, mortgaged, or sold.
  - **Option B — Pure immutable ERC-20 + locked Uniswap v3/v4 LP:** Maximum purist credibility (zero launcher dependency), **only** if the founder can seed initial ETH liquidity and lock LP publicly, manually routing LP fees into the Safe.
- **Registry contract (completely separate from the token):** Minimal, immutable, append-only Base contract storing `bytes32 workHash`, `address author`, `uint64 timestamp`, and a capped `string pledge` (e.g., ≤280 bytes, or event-only for ultra-low gas). Be explicit in UI copy: **it proves timestamped wallet attestation, not forensic proof that no AI was used.**

---

## 4. Phased Execution Plan (Zero Ads, Zero Bots, Zero Wash)

### Phase 0 — Proof Before Coin (Dec 23 – Early Jan)
- Publish **GitHub repo + GitHub Pages site** hosting **Human-Made Studio** (MIT licensed, works offline, zero tracking, zero server uploads).
- Deploy the **Base Sepolia** registry for public testing.
- Stand up **GitHub Discussions** as the verifiable HQ: `Manifesto`, `Seal Craft Proof` (process video/layers of a **human-drawn** wobbly seal — do not AI-generate the logo!), `Testnet Pledges`, `Treasury Charter`, `Bounty Board`.
- **Launch Gate ("Earn the Launch"):** Go live on Base mainnet only once:
  1. Real human-drawn seal assets are committed with source/process files.
  2. Base Safe multisig is deployed and verified with named signers.
  3. At least 25–50 real creators have stamped work (tracked via voluntary shares, no fake counters).
  4. Holiday liquidity trough has passed.

### Phase 1 — Distribution Without Paying or Shilling
- **Artists / indie devs (Bluesky, art subreddits, design Discords, X art threads):** Share the *free, anti-scraping browser stamp tool* and open-source repo only. Respect every community's self-promo rules — **no ticker drop**.
- **Crypto-native social (native Farcaster clients like Warpcast + Frames/mini-app, X):** Do not waste effort posting for Base App feed rewards (discontinued). Ship a lightweight Farcaster Frame/mini-app wrapper around the stamp tool so users can stamp and attest in-feed.
- **Proof-of-process meme loop:** Run *"Post your layers / sketchbook / commit log"* spotlights. Stamp subtle optional proof strips (never ugly forced watermarks that ruin art).
- **Anti-sniper TGE hygiene:** Publish the contract address **simultaneously** across the GitHub `README`, GitHub Pages banner, and pinned X/Farcaster posts at deployment to shut down impersonation scams. Choose consciously between stealth drop (reduces coordinated sniper farms) vs. fixed time (maximum fairness); if the founder buys any initial supply, disclose the exact wallet and amount publicly beforehand.

### Phase 2 — Treasury & Creator Bounties (Post-Launch)
- Route 100% of any accrued LP/creator fees to the public **Base Safe** and maintain a static **Treasury Ledger** page (every inflow, bounty payout, recipient, and tx hash).
- Fund **craft bounties only** — hand-drawn stamp packs, open-source Studio plugins, localization, zine art, process-video spotlights, judged by humans in GitHub Discussions.
- **Strictly banned:** raid-to-earn, comment/retweet farming, volume contests, "buy X to claim," or mystery influencer deals.

---

## 5. Operator vs. Founder Split

| AI Operator (Can Build & Prep Now) | Human Founder (Must Execute & Sign) |
| --- | --- |
| GitHub Pages site + offline-capable **Human-Made Studio** app (Canvas/SVG stamper + client-side SHA-256) | Create/own GitHub repo, enable Pages, push/publish commits |
| Minimal Solidity Authorship Registry + Foundry unit tests + Sepolia/Mainnet deploy scripts | Fund wallet, sign & verify Base Sepolia and Base Mainnet deployments (hardware wallet) |
| `README`, `TRANSPARENCY.md`, `TREASURY_CHARTER.md`, `SECURITY.md`, GitHub Discussions templates & bounty rubric | Commission or hand-draw the final wobbly seal + publish process proof |
| Launch-day copy bank (X, Farcaster, Bluesky, artist-community non-crypto post), FAQ, anti-scam pinning template | Create & authenticate X / Farcaster / Bluesky accounts, establish **Base Safe multisig** & co-signers |
| Static Treasury Ledger page & bounty review rubric | Execute final TGE launch, post canonical CA simultaneously, claim/route fees |

---

## 6. Key Risk Register
- **Brand hypocrisy:** AI-generated logo, undisclosed AI ops, or launching via `@clanker` → kills credibility instantly.
- **Sniper domination:** Thin Day-1 LP lets bots snag supply → avoid thin holiday windows; never fake volume; let organic creators accumulate slowly over weeks.
- **Legal/claim creep:** Keep copy strictly focused on **culture/art meme with no expected profit, roadmap ROI, or investment value**; frame registry pledges as voluntary attestations, not copyright certification.
- **CA spoofing:** Always anchor verification to the GitHub Pages domain + signed repo README.

---

## Next Step
I can build the ready-to-publish launch kit in a new folder at `C:\Users\aland\.gemini\antigravity\scratch\handmade`. Which piece do you want me to build first?

1. **Full repo kit (recommended):** GitHub Pages landing site + working **Human-Made Studio** browser stamper + Solidity registry contract/tests + docs (`TRANSPARENCY.md`, `TREASURY_CHARTER.md`, `LAUNCH_RUNBOOK.md`) + multi-channel copy bank.
2. **Product first:** Just the GitHub Pages site + **Human-Made Studio** browser stamp tool (with placeholder hand-drawn SVG seal ready to swap for the commissioned final art).
3. **Contracts & ops first:** Just the Base authorship registry + Safe/Clanker v4 launch checklist + copy bank.


---

## Follow-up (full numbered brief)

# $HANDMADE — Go-To-Market & Launch Operations Plan

**Date:** 23 Dec 2026 (Extreme Fear: Alternative.me ~9–10 after a 6 low; CMC ~2–4; BTC mid-$45K range)
**Chain / Asset:** Base | `HANDMADE` (`$HANDMADE`) | Fixed 1,000,000,000 supply | 0% ERC-20 transfer tax | Zero presale, VC, or team allocation
**Product:** **Human-Made Studio** (free, client-side browser stamper + SHA-256 hash) + optional Base authorship pledge registry
**Non-negotiables:** No paid ads, no bots, no fake engagement, no wash trading, no hidden AI involvement, no profit promises.

> **Launch Timing Note:** Holiday liquidity between Dec 24 and Jan 2 is the thinnest of the year. Below runs the requested 7-day sequence (**Dec 23 → TGE on Wed 30 Dec 2026**). If the pre-launch gates at **D-1** are not met, slide TGE cleanly to **Tue 5 Jan 2027** rather than launching into dead holiday orderbooks.
>
> **Tax vs. Pool Fee Honesty:** "Zero-tax" means **0% ERC-20 transfer tax** in the token contract. If creator fees are routed to the community treasury (e.g., via Clanker v4's Uniswap v4 pool hook — **not** v5 optional transfer taxes — or locked Uniswap LP), disclose explicitly that those fees come from **standard DEX swap fees**, never hidden buy/sell taxes. Do **not** launch by publicly tagging an AI launchbot (`@clanker`); deploy via direct UI/factory interface.

---

## 1. Launch Sequencing

**Owner key:** `AI` = AI operator (drafts code, site, docs, copy, checklists; cannot sign txs or open accounts) | `Founder` = human founder (owns accounts, hardware-wallet signing, Base Safe, final approvals, live posts) | `Both` = AI prepares, Founder reviews/publishes.

### A. Pre-Launch — 7 Days (Wed 23 Dec – Tue 29 Dec 2026)

| Day | Date | Concrete Actions | Owner |
| --- | --- | --- | --- |
| **D-7** | Wed 23 Dec | Scaffold repo structure, MIT license, `README.md`, `TRANSPARENCY.md` (disclosing AI operator role plainly), `TREASURY_CHARTER.md`, `SECURITY.md`, GitHub Pages build for **Human-Made Studio** (100% client-side, zero uploads, SHA-256 + wobbly SVG seal preset). | `AI` |
| **D-7** | Wed 23 Dec | Create GitHub repo under founder account, enable GitHub Pages + Discussions, confirm custom/Pages URL. Source or hand-draw the **canonical wobbly seal** (zero AI art) and save raw sketch/process photo or SVG stroke video. | `Founder` |
| **D-6** | Thu 24 Dec | Write minimal immutable Base Authorship Registry contract (`bytes32 workHash`, `address author`, `uint64 timestamp`, capped `string pledge` ≤280 bytes, event-logged) + Foundry unit tests + Sepolia deploy script. Embed optional wallet-connect registry UI behind a clearly non-blocking button. | `AI` |
| **D-6** | Thu 24 Dec | Commit raw human seal proof files to `/art-proof/`. Verify Studio works offline (DevTools Network tab = 0 external requests during stamping). | `Founder` |
| **D-5** | Fri 25 Dec | Prepare Farcaster + X + Bluesky bios, pinned templates, GitHub Discussions categories, and anti-scam checklists. Build lightweight Farcaster Frame/mini-app wrapper pointing to Studio (no token yet). | `AI` |
| **D-5** | Fri 25 Dec | Create/authenticate **Farcaster (Warpcast)** and **X** accounts (and optional Bluesky for non-crypto artists). Deploy **Base Sepolia** registry via hardware wallet; run 3 end-to-end test stamps + pledges. | `Founder` |
| **D-4** | Sat 26 Dec | Publish "Free tool, no wallet, no scraping" soft demo post on Farcaster `/art` + personal artist contacts. Prepare 25-target outreach tracker spreadsheet + personalized drafts (no sends yet for crypto targets). | `AI` (drafts) / `Founder` (posts) |
| **D-3** | Sun 27 Dec | Audit launch rail config (Clanker v4 direct factory **OR** pure immutable ERC-20 + locked Uniswap v3/v4 LP). Verify 0% transfer tax, 1B fixed supply, no mint/blacklist/pause. Prepare `LAUNCH_RUNBOOK.md` and canonical verification JSON. | `AI` |
| **D-3** | Sun 27 Dec | Deploy **Base Safe multisig** (2-of-3 or 3-of-5 independent signers with public handles/addresses) as treasury/fee recipient. Record Safe address in repo. Begin 5–8/day manual artist outreach sharing the **free Studio only**. | `Founder` |
| **D-2** | Mon 28 Dec | Run dry-run checklist: inspect mobile rendering, Studio download PNG/metadata integrity, Sepolia registry verification, Treasury Ledger static page template, TG pinned post & anti-scam bot rules (no raid/shill bots). | `AI` |
| **D-2** | Mon 28 Dec | Create Telegram group (keep invite link unpublished until D0 or set read-only lobby with manual verification) + verify **10–20 real stamped test submissions** from humans (zero fake entries). | `Founder` |
| **D-1** | Tue 29 Dec | Freeze code tag `v1.0.0-prelaunch`. Stage launch-day posts, video scripts, Reddit draft, and exact placeholder-swap diff (`[BASE_CA]`, `[POOL_URL]`, `[REGISTRY_ADDR]`). **Go/No-Go Gate:** (1) Human seal proof committed, (2) Base Safe live, (3) 0% tax config verified, (4) Studio works offline, (5) ≥10 real creator stamps. If any fails → slip to **5 Jan 2027**. | `Both` |

### B. Launch Day — Hour-by-Hour (D0, e.g. Wed 30 Dec 2026, UTC anchor)

*Anchor T0 = token deployment transaction confirmation. Do **not** run a public countdown timer if trying to avoid coordinated sniper bundles; pre-state only "fair launch window opens once the final checklist passes."*

| Window | Actions | Owner |
| --- | --- | --- |
| **T-04:00 → T-02:00** | Final hardware-wallet balance check (Base ETH for gas + optional disclosed seed LP if pure ERC-20). Confirm zero pending PRs or broken Pages links. Re-check Clanker v4 params (`0%` transfer tax, Safe = `tokenAdmin` & reward recipient) OR ERC-20 constructor args. | `Founder` (verify) / `AI` (checklist) |
| **T-01:00 → T-00:15** | Deploy **Base Mainnet Authorship Registry** first; verify source on BaseScan; submit the founder's own pledge (`#0`) hashing the canonical seal art. Update local staging branch with `[REGISTRY_ADDR]`. | `Founder` (sign) / `AI` (patch files) |
| **T-00:00 (TGE)** | Execute `$HANDMADE` deploy tx on Base Mainnet (no pre-buy, or publicly disclosed founder wallet/amount if seeding). Verify contract source on BaseScan; confirm Safe address holds admin/reward rights; record exact `[BASE_CA]`, deploy tx, and `[POOL_URL]`. | `Founder` |
| **T+00:05 → T+00:15** | Commit `[BASE_CA]`, `[REGISTRY_ADDR]`, `[POOL_URL]`, and `[SAFE_ADDR]` simultaneously to GitHub `README.md`, `index.html` footer/banner, and `contracts.json`. Push live to GitHub Pages. | `AI` (PR/patch) / `Founder` (merge & push) |
| **T+00:15 → T+00:25** | Publish **simultaneous canonical announcements** linking back to GitHub Pages + BaseScan: X announcement + thread, Farcaster cast + Frame, GitHub Discussions `Launch Ledger #1`, open Telegram + pin verification post. | `Founder` |
| **T+00:30 → T+01:00** | Spot-check DexScreener / BaseScan token metadata, buy/sell tax reads (0% transfer tax), holder distribution, and top-10 concentration. Log any impersonation clones immediately in GitHub `SECURITY.md` + X reply. Post 20s "Network Tab Proof" video. | `AI` (audit/copy) / `Founder` (post) |
| **T+01:00 → T+04:00** | Manual human replies only in Farcaster, X, Telegram, and GitHub Discussions. Do **not** spam ticker replies under unrelated influencers. Post transparent `r/BaseMemeCoins` disclosure thread. | `Founder` |
| **T+04:00 → T+08:00** | Publish 25s "Hand-Drawn vs. Slop" video + 1–2 hand-drawn meme captions. Answer technical/contract questions with links to BaseScan & `TRANSPARENCY.md`. Invite early stampers to share their work in Discussions. | `Founder` |
| **T+08:00 → T+12:00** | Confirm Safe treasury accrued fees (if any, even `$0` — report honestly). Publish a calm **Hour-12 Snapshot** in GitHub Discussions (holders, LP, top-10 %, real stamps, bugs fixed). | `AI` (snapshot) / `Founder` (publish) |
| **T+12:00 → T+24:00** | Rest/hand off moderation check (slow-mode TG if needed). Triage Studio bug reports, collect screenshots of fake impersonators, prep Day-1 changelog PR. | `Both` |

### C. First 30 Days (Post-Launch)

| Phase | Concrete Actions | Owner |
| --- | --- | --- |
| **Days 1–3** | Fix every Studio UX bug within 24h; post public changelog. Run first manual creator outreach wave (non-crypto artists get **tool-only** DM; Base builders get open-source repo + CA disclosure). Feature first 5 verified human-made stamped pieces in the repo gallery. | `AI` (PRs/docs) / `Founder` (outreach/posting) |
| **Days 4–7** | Ship **PR Guest-Seal #1** (invite 1–2 indie artists to submit hand-drawn SVG seals). Publish **Printable Physical Seal Zine PDF** (A4/Letter). Drop **Week 1 Brutal Honest Postmortem** (real numbers, mistakes, liquidity depth). Evaluate Day-7 metrics. | `Both` |
| **Days 8–14** | Publish **"Spot the AI Tell" Field Guide** on GitHub Pages (bookmark-worthy resource linking softly to Studio). Run first **45-min Proof-of-Human Sketch/Code Sprint** (uncut timelapse, no prize pool). Send outreach wave 2 (creative devs, security auditors, small zines). | `AI` (guide/pages) / `Founder` (sprint/outreach) |
| **Days 15–21** | Launch **Anti-Slop Webring** with 5–10 tiny indie makers (mutual footer badge, zero token requirement). Check Base Safe balance: if enough fees accrued (`≥$100` equivalent), publish **Micro-Commission Brief #1** in GitHub Discussions (flat creative work, human-judged, public invoice). | `Both` |
| **Days 22–30** | Close & pay Commission #1 from Safe (publish tx hash + process video on Treasury Ledger). Publish **Month-1 Audit** covering all 9 dashboard metrics + Day-30 Keep / Iterate / Pivot decision. Open Discord **only if** ≥100 active community members demand synchronous chat. | `AI` (ledger/report) / `Founder` (Safe sign/decision) |

---

## 2. Community Infrastructure

### Priority Order at Zero Audience (and Why)

1. **GitHub Repo + Pages + Discussions *(Launch #1 — D-7)*** — Only channel with zero account-age disadvantage, permanent searchability, auditability (`TRANSPARENCY.md`, commit history, Safe ledger), zero drainer-bot DM surface, and canonical anti-spoof anchoring for `[BASE_CA]`.
2. **Farcaster / Warpcast + Frame *(Launch #2 — D-5)*** — Base App sunsetted its native social feed and Creator Rewards program in early 2026, so genuine Base-native social culture consolidated back onto native Farcaster clients. Far higher builder/artist signal-to-bot ratio than X or TG at 0 followers.
3. **X / Twitter *(Launch #3 — D-5)*** — Required public verification mirror, artist/anti-AI-slop discourse arena, and trader discovery surface. Low organic reach from 0 followers; treat as a proof-of-record broadcast + thoughtful reply surface, not a community chatroom.
4. **Telegram *(Launch #4 — D-0 only)*** — An empty TG looks dead and instantly attracts impersonator/drainer bots. Open strictly on launch day with slow mode + pinned anti-scam rules + manual human moderation.
5. **Discord *(Defer until Day 30+ / ≥100 active contributors)*** — Empty Discord channels bleed trust and double moderation overhead while duplicating GitHub Discussions.

### Channel Setup Checklist

| Channel | Handle / Naming | Bio / Description (copy-ready) | Rules, Moderation & Anti-Scam |
| --- | --- | --- | --- |
| **GitHub** | `handmade-studio/handmade` (Pages: `handmade-studio.github.io/handmade` or custom domain) | *"Open-source browser stamp tool & optional Base authorship pledge registry. No uploads. No paid ads. Fair-launch $HANDMADE culture coin disclosed transparently."* | Enable **Discussions** (`Manifesto`, `Seal Proof`, `Show & Tell`, `Bounties`, `Treasury Ledger`, `Weekly Logs`). Protect `main` branch (required review); commit `SECURITY.md` + `contracts.json` signed/owned by founder only. Ban spam issues via auto-label/close. |
| **Farcaster** | `@handmade` (fallback `@handmadestudio`, `@hmstudio`) | *"Free client-side stamp tool for human-made work + optional Base pledge registry. Culture coin ($HANDMADE) on Base — 0% transfer tax, no presale. Canonical CA: GitHub Pages."* | Create/use channel or post in `/art`, `/design`, `/base`, `/frames`. Pin Frame cast. Verify GitHub Pages URL via connected profile. Ignore paid-promo/bot-tag replies; mute obvious shill bots. |
| **X (Twitter)** | `@handmadestudio` (fallback `@handmadeonbase`) | *"Human-Made Studio: free offline-capable stamp tool (images never leave your browser). Optional Base registry + fair-launch $HANDMADE culture coin. No ads/bots. Verify CA only via [PAGES_URL]."* | Pin thread with **exact `[BASE_CA]` + GitHub link**. Enable reply filtering (accounts you follow / verified mentions only if raid spam spikes). Add warning in bio/pinned: *"We never DM you first or run claim links."* Turn off auto-DM. Enable hardware-key 2FA. |
| **Telegram** | `@handmade_studio` (public group + optional read-only Announcements channel linked) | *"Official $HANDMADE / Human-Made Studio chat. Verify CA ONLY at [PAGES_URL]. Zero airdrops, zero claims, admins never DM first."* | Group settings: disable link posting for new joins (first 24h) or require simple human captcha (e.g., Safeguard/MissRose — **zero wallet-connect verification bots!**); slow mode 15–30s at launch; remove GIF/sticker spam on D0; ban immediately: fake support, claim/migration links, "connect wallet to verify", chart-shill raids, other tickers. Keep **two** public topics max if topics enabled (`General`, `Craft & Studio`) — avoid 10 dead tabs. |
| **Discord** *(deferred)* | `Human-Made Studio` | *Same as GitHub, opened only once ≥100 active members exist.* | Max 4 channels (`#verify-links`, `#show-your-layers`, `#studio-dev`, `#bounties`). Disable DMs server-wide by default. Lock `#verify-links` read-only. Never install collab-land-style wallet-drainer clones. |

---

## 3. Ten Unconventional, Compliant Acquisition Ideas

*(Zero ads, zero quest farms, zero "RT to win," zero wash volume, zero referral farming.)*

| # | Idea | Why It Attracts Real People (Not Bots) | Organic Spread Mechanism | How to Measure |
| --- | --- | --- | --- | --- |
| 1 | **"Layers or It Didn't Happen" Open Stamp Gallery** | Bots can't export genuine PSD/Procreate/Krita layer stacks, sketchbook photos, or raw SVG strokes. | Curated gallery page on GitHub Pages gives micro-creators clean exposure + a shareable permalink they naturally post to their own followers. | # of verified submissions with process proof; outbound clicks from gallery entries. |
| 2 | **GitHub PR Guest-Seal Editions** | Requires real hand-drawn SVG/vector work + a clean PR; zero financial reward to farm. | Merged artists become permanent selectable seal presets in Studio (credited with link), telling every peer *"my stamp is live in this open-source tool."* | # of external PRs merged; preset selection share (local/voluntary polls) + referral traffic from artist profiles. |
| 3 | **Printable Physical "Rubber Stamp & Sticker" Zine Sheet** | Costs ink/paper and real physical effort; zero bot ROI. | Free A4/Letter PDF with wobbly seals + tiny QR/URL to Studio; makers slap them on sketchbooks, zine tables, laptop lids, indie shops → real-world photo loops. | PDF downloads (GitHub release download counter) + tagged physical photos shared in Discussions/X/Bluesky. |
| 4 | **45-Min "Ugly On Purpose" Sketch/Code Sprint (No Prize Pool)** | Zero money on the table kills airdrop farmers; attracts craft nerds who miss making rough human stuff. | Uncut timelapses + side-by-side finished pieces create authentic clip material that participants cross-post to their own audiences. | Live/recorded participants, repeat attendees across weeks, clip views/saves. |
| 5 | **"Spot the AI Tell" Visual Field Guide** | Practical, evergreen reference content for indie buyers, editors, and clients — zero crypto jargon needed. | Bookmark-bait reference page circulates naturally in design Slacks, Bluesky threads, Reddit comments, and newsletters, routing readers quietly to the free Studio. | Repo stars/forks, inbound referrers (GitHub Traffic / privacy-first counter), bookmarks/shares. |
| 6 | **Client-Side Zero-Network Privacy Audit Challenge** | Invites skeptical privacy/security devs to inspect the single-file Studio build (`Network tab = 0 requests`) and verify SHA-256 hashing locally. | One credible security dev tweeting *"actually checked — zero uploads, zero trackers, MIT license"* outperforms 100 paid threads. | Independent dev audits/issues opened, Hacker News/Farcaster quotes, GitHub forks. |
| 7 | **Farcaster Mini-App / Frame ("Stamp in Feed")** | Built for real Warpcast users testing interactive frames; no swap/buy required. | Each user's stamped result can be cast directly back into their feed with the tiny optional proof strip, pulling their own Base-native graph organically. | Frame opens, stamps completed, unique FIDs casting stamped outputs. |
| 8 | **Anti-Slop Indie Webring (5–10 Micro-Makers)** | Tiny zines, pixel-art devs, font foundries, and print shops care about craft reputation — not token flips. | Low-tech footer badge swap (`← Human-Made Ring →`) creates steady, durable cross-referral traffic from high-trust creative sites. | Partner sites live (target 5–10), referral visits per site, cross-mentions. |
| 9 | **Public Fee-Funded Micro-Commissions ($50–$200 Flat)** | Paid for verifiable human deliverable + process video, **never** likes/volume/holding. Open brief in GitHub Discussions. | Every paid creator posts their commissioned work + uncut process + BaseScan tx receipt → concrete proof the treasury actually funds real artists. | Commissions shipped, Safe payout tx count, ratio of organic applicants vs spam, post-commission inbound submissions. |
| 10 | **Sunday "Brutal Numbers" Launch Postmortem** | Radical anti-hype honesty (reporting flat days, $40 fee weeks, mistakes) stands out violently in extreme fear. | Skeptical smart buyers and builders share transparent operator logs because they're rare; builds slow, sticky trust that survives red candles. | Discussion comments, repeat weekly readers, holder retention during drawdowns, BaseScan net new organic holders after post publish. |

---

## 4. Launch-Day Content

*Replace bracketed placeholders only after verifying mainnet txs. Pair every image with real human-drawn/captured visuals — **never** AI-generated graphics.*

### A. X Posts (3)

#### 1) Launch Announcement
> Human-Made Studio is live — and `$HANDMADE` just fair-launched on Base.
>
> The tool stays 100% free forever: stamp images with a wobbly human-made seal + SHA-256 hash right in your browser. Zero uploads. Zero wallet required. Optional Base registry records your hash + authorship pledge (timestamped attestation, not magic copyright proof).
>
> Token facts:
> • Supply: 1B fixed (no presale, no VC, no team allocation)
> • Contract: 0% ERC-20 transfer tax (standard DEX swap pool fees only — creator share routed to public Safe multisig for craft bounties)
> • No paid ads. No bots. No wash trading.
> • Disclosure: AI helped draft code/ops docs; humans drew the seal, signed the chain, and own the art.
>
> Verify CA ONLY on GitHub Pages before touching anything:
> [PAGES_URL]
>
> CA: `[BASE_CA]`
> Safe Treasury: `[SAFE_ADDR]`
> Culture coin. No expected return or financial promises.

#### 2) Launch Thread (7 Posts)
> **1/7** It's Dec 2026. Fear & Greed is buried in single digits and every feed on the internet is drowning in slick, weightless AI slop. We built the opposite: **Human-Made Studio** + `$HANDMADE`, a zero-tax fair-launch culture coin on Base. No VC. No hype deck. Here's exactly what it is (and isn't).
>
> **2/7** First, the free product works with zero crypto: drop any image into `[PAGES_URL]`, stamp it with a hand-drawn wobbly seal, optionally compute a SHA-256 hash, export. Open DevTools -> Network tab. Zero bytes leave your device. Artists shouldn't have to upload art to a stranger's server just to mark it human.
>
> **3/7** Optional step two: record that SHA-256 hash + a short authorship pledge (≤280 bytes) on our minimal, immutable Base registry (`[REGISTRY_ADDR]`). Be honest about what that proves: it proves *this wallet attested to this file hash at this timestamp*. It does NOT forensically prove zero AI use. Honesty beats fake badges.
>
> **4/7** The token: `$HANDMADE` on Base. Fixed 1B supply. Zero presale, zero team allocation, zero mint/pause/blacklist, **0% ERC-20 transfer tax**. Standard Uniswap pool swap fees still apply on DEX trades; any creator fee share routes straight to a public Base Safe multisig (`[SAFE_ADDR]`) — never an EOA — to fund human craft bounties, published on a public tx ledger.
>
> **5/7** Radical disclosure because hypocrisy kills anti-slop brands: read `TRANSPARENCY.md` in our repo. An AI operator drafted scaffolding, test harnesses, and ops checklists. Humans drew the seal (raw process files committed in `/art-proof/`), approved every line, deployed the Safe, and signed every mainnet tx.
>
> **6/7** What we will NEVER do: no paid ads, no KOL bags, no raid-to-earn, no Discord grind quests, no volume bots, no promising price targets. If `$HANDMADE` stays tiny while the free tool helps 100 real artists mark their work, that's a win. If a community forms around it, bounties stay strictly craft-first.
>
> **7/7** Verify every link strictly through GitHub Pages: `[PAGES_URL]`
> CA: `[BASE_CA]` | Registry: `[REGISTRY_ADDR]` | Repo/Discussions: `[GH_URL]`
> Culture coin — no intrinsic value, no profit expectation. Show us your layers.

#### 3) Meme Caption Set (6 Captions — pair with raw sketchbook, MS Paint, or layer-screenshot images)
1. *"6 fingers on the mascot, 0% soul in the chart. Post your layers."*
2. *"Your favorite 'community' spent $4k on raid bots. We spent $0 and used a Sharpie."*
3. *"Extreme fear at 9. Perfect time to draw something crooked on purpose."*
4. *"POV: checking the Network tab and watching zero bytes get scraped."*
5. *"High-res AI slop: looks expensive, forgotten in 0.4s. Wobbly stamp on a napkin sketch: immediately recognizable."*
6. *"If it doesn't have an embarrassing layer named `final_final_REAL_v4`, don't trust it."*

---

### B. Short-Video Scripts (2 — Lo-fi, Handheld / Real Screen Recording)

#### Script 1: "Network Tab Proof" (20 seconds)
- **0–3s:** Visual: Real hand drags an image onto Human-Made Studio on laptop, DevTools **Network** tab open side-by-side. On-screen text: `Free stamp tool. Zero uploads.` Audio (calm voice, no hype music): *"Most 'creator tools' scrape your art before they stamp it."*
- **3–10s:** Visual: Clicks a wobbly seal preset, drags it cleanly to corner, subtle opacity slider. On-screen text: `Hand-drawn seal. Client-side only.` Audio: *"Human-Made Studio runs 100% in your browser. Watch the Network tab — literally zero requests."*
- **10–16s:** Visual: Exports stamped PNG + highlights SHA-256 hash box + optional Base pledge toggle (leaves it unchecked first to show it's optional). On-screen text: `Export free. Optional Base hash pledge.` Audio: *"Download free, no wallet needed. If you want a timestamped hash pledge on Base, that's optional."*
- **16–20s:** Visual: Repo `index.html` / GitHub Pages URL held steady. On-screen text: `[PAGES_URL] — MIT open source`. Audio: *"Open source on GitHub. Link's right here."*

#### Script 2: "Crooked On Purpose" (25 seconds)
- **0–5s:** Visual: Overhead phone shot of a pen drawing a slightly uneven circle/stamp on scrap paper — minor smudge visible. On-screen text: `Made by a tired human.` Audio: *"Everything online looks like the same sterile prompt right now."*
- **5–12s:** Visual: Quick hard cut to a grid of exaggerated generic shiny corporate-slop shapes (draw mock placeholders or blur stock — do NOT generate AI art for this!), then cut right back to the paper stamp smudge. On-screen text: `Perfectly forgettable vs. visibly human.` Audio: *"Zero friction means zero signal. Imperfections are the watermark."*
- **12–20s:** Visual: Laptop showing stamped sketchbook photo inside Human-Made Studio + `/art-proof/` folder in GitHub repo. On-screen text: `Free browser stamper + optional Base registry.` Audio: *"We turned that wobbly seal into a free offline-capable browser stamp tool, plus an open Base culture coin with zero tax and zero ads."*
- **20–25s:** Visual: Calm plain card with URL. On-screen text: `[PAGES_URL] | No ads. No bots. Show your layers.` Audio: *"No hype. Just make something real."*

---

### C. Telegram Pinned Post
> **Welcome to Human-Made Studio (`$HANDMADE` on Base)**
>
> **Verify EVERY address here only via GitHub Pages:** `[PAGES_URL]`
> • **Token CA (Base):** `[BASE_CA]`
> • **Supply / Tax:** 1B fixed | 0% ERC-20 transfer tax (standard DEX pool swap fees only; creator share → Safe treasury)
> • **Registry Contract (Base):** `[REGISTRY_ADDR]`
> • **Community Safe Treasury:** `[SAFE_ADDR]`
> • **Repo & Discussions (HQ / Bounties / Ledger):** `[GH_URL]`
> • **Transparency (`AI operator disclosure`):** `[GH_URL]/blob/main/TRANSPARENCY.md`
>
> **Anti-Scam Rules (Read Once)**
> 1. There is **no airdrop, no claim page, no migration, no wallet-connect verification**.
> 2. Admins will **never DM you first** or ask for seed phrases / signatures.
> 3. **No paid shills, no raid-to-earn, no fake hype, no price promises.** `$HANDMADE` is a culture coin with no expected profit.
> 4. Keep it human: share works-in-progress, layer screenshots, Studio bugs, and seal PRs. Drop links to fake clones in GitHub `SECURITY.md` or tag a mod.

---

### D. Reddit Post

> **Subreddit Compliance Note:** **Do NOT post `$HANDMADE` token/CA promotion to `r/CryptoCurrency`** — their rules strictly forbid promoting your own newly launched microcap/memecoin and remove CA shills immediately (an educational, zero-ticker privacy/client-side-hashing discussion belongs there *only* if mod-cleared and genuinely non-promotional). Use the post below for **`r/BaseMemeCoins`** (where transparent new-launch disclosures are allowed), obeying every self-disclosure rule.

**Title:** `[Disclosure: Creator] Launched $HANDMADE on Base — 0% transfer tax fair launch attached to a free offline browser stamp tool (full Safe + AI disclosure inside)`

**Body:**
> Full disclosure upfront: I'm the founder of this project. Posting strictly facts — no rocket emojis, no price targets.
>
> Today is Dec 30, extreme fear, holiday volume is awful — probably the worst timing on paper to launch a coin, which is why the free product ships separately from the token and works with zero wallet required.
>
> **What the free tool actually does:**
> Human-Made Studio (`[PAGES_URL]`) is an MIT-licensed, single-purpose browser tool that stamps images with a hand-drawn wobbly `HANDMADE` seal and computes a local SHA-256 hash. Zero server uploads (verify via DevTools Network tab). There's also an optional, immutable Base registry (`[REGISTRY_ADDR]`) storing the file hash + a short pledge (≤280 bytes). Important caveat: it proves *timestamped wallet attestation*, not forensic proof zero AI was used.
>
> **Exact token facts (verify on BaseScan yourself):**
> - **CA:** `[BASE_CA]`
> - **Supply:** 1,000,000,000 fixed (no presale, no VC, no team allocation, no mint/pause/blacklist)
> - **Taxes vs. fees:** **0% ERC-20 transfer tax.** Standard DEX swap pool fees still apply; creator fee share routes to a public Base Safe multisig (`[SAFE_ADDR]`) earmarked for open GitHub creator bounties, tracked on a static ledger.
> - **Marketing:** $0 ad spend, zero raid bots, zero KOL allocations, zero wash volume.
> - **AI disclosure:** Published `TRANSPARENCY.md` in the repo (`[GH_URL]`). An AI operator drafted scaffolding/tests/checklists; humans drew the seal (raw process files in `/art-proof/`), set up the Safe, and signed every mainnet tx.
>
> **Why you might skip this:**
> Tiny liquidity means steep volatility in both directions. It's a culture coin with no intrinsic value, no roadmap ROI, and no promise anyone buys it after you.
>
> Happy to answer technical questions about the registry contract, client-side stamping, or the Safe setup — critique welcome.

---

## 5. Outreach Plan (25 Specific Micro-Creator / Community Types)

**Anti-spam protocol:** Manual sends only, **5–8/day max**. Read the person's last 3 posts before writing. One sentence referencing their real work. **Never mention `$HANDMADE` or crypto to non-crypto artists/makers (Tiers A & B non-crypto)** — lead strictly with the free MIT stamp tool that never uploads their files. Zero follow-ups beyond 1 polite bump after 7 days. Respect any "no" immediately.

| # | Specific Type / Tier | Primary Platform | Initial Batch | Value-First Angle (no spam) |
| --- | --- | --- | --- | --- |
| **Tier A — Physical & Visual Micro-Creators (Tool-Only, Zero Crypto Pitch)** | | | | |
| 1 | Risograph & linocut printmakers (500–5k) | Bluesky / IG | 4 | Free seal fits printmaker ethos; invite them to drop a wobbly stamp PR or try zero-upload tool. |
| 2 | Indie zine makers & mini-comic artists (300–4k) | Bluesky / Tumblr / X | 4 | Free printable A4 sticker/stamp zine PDF + browser tool for promo scans. |
| 3 | Hand-lettering & sign-painting accounts (1k–10k) | IG / Bluesky | 3 | Offer guest-seal credit slot inside the open-source Studio presets. |
| 4 | Traditional ink/gouache sketchbook sharers (500–5k) | Bluesky / Cara | 4 | Anti-scraping privacy angle: zero server uploads, MIT local browser tool. |
| 5 | Indie pixel-art & itch.io asset creators (300–3k) | itch.io / Bluesky | 3 | Clean tiny corner stamp + optional proof strip for devlogs/storefront banners. |
| 6 | Typeface / SIL OFL free font designers (1k–10k) | GitHub / X / Mastodon | 2 | Invite critique/collaboration on open typography or printable PDF specimen. |
| 7 | Analog film & darkroom micro-photographers (500–5k) | Bluesky / IG | 3 | Non-invasive margin badge + SHA-256 original file receipt before posting compressed JPEGs. |
| 8 | Indie bookbinders, sticker & patch makers (500–4k) | IG / Etsy social | 2 | Share printable seal sheet PDF; optional mutual Anti-Slop Webring link. |
| 9 | Small ceramics / woodworking craftsperson accounts (1k–8k) | IG / TikTok / Bluesky | 2 | "Stamped human-made" story resonance; offer free tool + gallery spotlight. |
| 10 | Independent editorial illustrators vocal on AI scraping (1k–15k) | Bluesky / X | 3 | Ask for brutal UX feedback from a real working artist; zero ask to post/buy. |
| **Tier B — Open-Source Devs, Privacy & Toolmakers** | | | | |
| 11 | Client-side / local-first web app devs (500–5k) | GitHub / HN / Mastodon | 3 | Invite a 60-second Network-tab zero-upload audit + issue/PR feedback. |
| 12 | Small indie Webring / NeoCities site owners (100–2k) | NeoCities / Mastodon | 4 | Direct invite to join the low-tech Anti-Slop Webring (mutual footer badge). |
| 13 | FOSS SVG/Canvas maintainers & creative coders (500–5k) | GitHub / X | 3 | Share wobbly SVG/Canvas displacement code; welcome improvements. |
| 14 | Independent privacy/infosec micro-researchers (500–6k) | X / Mastodon | 2 | Link single-file build & SHA-256 logic; ask them to break it publicly. |
| 15 | Indie newsletters covering human-made web / anti-slop (500–5k subs) | Substack / Email | 3 | Pitch a tiny tool-blurbs mention ("no signup, MIT, zero uploads") — disclose repo transparently. |
| **Tier C — Base / Farcaster Builders & Honest Micro-Media** | | | | |
| 16 | Farcaster `/art` & `/design` regular casters (300–3k) | Warpcast | 5 | Share interactive Frame directly for instant in-feed stamping; no buy pitch. |
| 17 | Farcaster `/frames` & mini-app indie builders (300–4k) | Warpcast | 3 | Open-source Frame wrapper feedback + cross-testing swap. |
| 18 | Base ecosystem dev-educators / small Solidity builders (500–8k) | X / Warpcast | 3 | Invite teardown of minimal ≤280-byte event registry + honest attestation framing. |
| 19 | Small onchain art / zine / photography collectors (300–5k) | Warpcast / Zora / X | 4 | Show gallery proof-of-process submissions; invite curation nominations (no token ask). |
| 20 | Micro Base community digest / recap accounts (1k–10k) | X / Warpcast | 2 | Pitch purely as an honest "weird anti-slop build during Fear=9" footnote with `TRANSPARENCY.md`. |
| 21 | Smart-contract reviewers who roast memecoin taxes (1k–15k) | X / GitHub | 2 | Invite public contract roast (`0%` transfer tax + Safe fee routing + immutable registry). |
| **Tier D — Small Communities & Curators (Mod-Permission First)** | | | | |
| 22 | Small Discord servers for indie illustration / zines (50–500 members) | Discord | 2 | DM mod *first* asking whether a free privacy-first tool belongs in `#resources` (no crypto). |
| 23 | Niche subreddits (e.g., open-source, analog art, indie web — check rules!) | Reddit | 2 | Modmail *first*; share non-token FOSS tool only where self-promo allows. |
| 24 | University design/printmaking club accounts or student zine editors | IG / Email | 2 | Offer free printable PDF workshop sheet for campus zine nights (zero crypto). |
| 25 | Independent music cassette/vinyl cover designers (300–4k) | IG / Bandcamp / Bluesky | 3 | Offer guest-seal collaboration or free proof-strip preset for album sleeve drops. |

### Personalized Outreach Templates

**Template 1 — Non-Crypto Creator / Artist (Zero Token Mention)**
> Subject/DM: `quick note on your [specific piece/zine/print]`
>
> Hey [Name] — I saw your [specific piece + concrete detail, e.g., two-color riso poster from Tuesday].
>
> I put together a tiny free, MIT-licensed browser tool called Human-Made Studio ([PAGES_URL]) that stamps a wobbly "HANDMADE" seal + local SHA-256 hash onto art right in your browser (zero uploads, no account, check the Network tab).
>
> Not selling anything — if you ever want to try it or submit a hand-drawn seal preset with your credit link, I'd love your blunt critique on what feels useful vs. annoying. Either way, keep making stuff by hand.
> — [Founder Name]

**Template 2 — Crypto-Native / Base / Farcaster Builder (Full Disclosure)**
> Hey [Name] — appreciated your recent [post/thread on X].
>
> Shipped a small anti-AI-slop experiment on Base: a free offline-capable browser stamper + minimal immutable hash-pledge registry (`[PAGES_URL]`), paired with a fair-launch 0% transfer tax `$HANDMADE` culture coin (Safe treasury for craft bounties, zero paid ads, full AI-operator disclosure in `TRANSPARENCY.md`).
>
> Zero ask to buy or boost — I'd genuinely value a 2-minute roast of the registry contract or the Frame UX if you have time. Repo: `[GH_URL]`
> — [Founder Name]

**Template 3 — Mod / Curator Permission-First**
> Hi [Mod/Team] — before posting anything, wanted to ask if a free, open-source, zero-upload browser stamp tool for human-made images fits your `#resources` / weekly thread? No account, no scraping, no affiliate links [if non-crypto community: *and zero token/crypto mention in the post*]. Totally fine if not — thanks for keeping the space clean.

---

## 6. Metrics Dashboard

*Analytics caveat:* Pure GitHub Pages does not expose individual page-visit logs natively. Use either a **zero-cookie, privacy-respecting counter** (e.g., GoatCounter/Plausible disclosed in `TRANSPARENCY.md`) or label traffic explicitly as **GitHub Repo Traffic views/clones** (14-day rolling window) + voluntary submissions. Never spoof counters.

### A. Leading Indicators (Craft & Distribution Health)

| Metric | Source | Day 1 Target | Day 7 Target | Day 30 Target |
| --- | --- | --- | --- | --- |
| **Site visitors** (unique / repo uniques) | GoatCounter or GH Traffic | 150–400 | 800–2,000 | 3,000–8,000 |
| **Submissions** (real gallery stamps + Base registry pledges, separated) | GitHub Discussions + BaseScan events | 5–15 stamps / 3–10 pledges | 25–50 stamps / 15–30 pledges | 100–200 stamps / 50–100 pledges |
| **Community members** (combined unique: GH Discussions posters + Farcaster/X followers + TG, **no double-counting active core**) | Manual weekly deduped sheet | 30–80 total (10+ active) | 120–250 total (25+ active) | 400–900 total (60+ active) |
| **Outreach reply rate** (manual human sends) | Local tracker | 5 sent / 1+ reply | 40 sent / 6–10 replies | 120 sent / 20–30 replies |
| **External PRs / guest seals / Webring sites** | GitHub PRs | 0 | 1–2 | 5–10 |

### B. Lagging Indicators (Market & Token Health — Extreme Fear Baseline)

| Metric | Source | Day 1 Target | Day 7 Target | Day 30 Target |
| --- | --- | --- | --- | --- |
| **Market cap (`mcap`)** | DexScreener / BaseScan × pool price | $5k–$20k | $10k–$35k | $25k–$60k |
| **FDV** | Same (`1B × spot price`, equals mcap since 100% circulating) | $5k–$20k | $10k–$35k | $25k–$60k |
| **Liquidity (total 2-sided pool TVL)** | Uniswap / DexScreener | $4k–$10k | $6k–$18k | $12k–$28k |
| **24h volume** | DexScreener (exclude obvious MEV/arb loops when reading) | $5k–$25k | $1k–$6k | $1.5k–$8k |
| **Holders** | BaseScan (non-zero, excl. pool/burn/Safe) | 25–75 | 60–150 | 150–350 |
| **Holder concentration** (Top 10 excl. pool & Safe; single max wallet) | BaseScan | Top-10 ≤35–45% (single ≤5–7%) | Top-10 ≤30–40% (single ≤5%) | Top-10 ≤25–35% (single ≤4%) |

### C. Kill / Iterate Criteria

| Signal | Threshold | Required Action |
| --- | --- | --- |
| **Zero product pull** | Day 14: `<10` real creator submissions **despite** `≥50` personalized DMs sent | **Iterate Studio** — interview 5 non-repliers/artists; cut friction (seal style, export ratio, pledge clarity). Freeze token promo until tool sticks. |
| **Casino drift** | Day 14: `>100` holders & volume, **but** `<10` real Studio stamps | **Re-anchor mission** — pause chart updates, spotlight craft exclusively, refuse to lean into degen meme pumping. |
| **Whale lock-up** | Single non-pool wallet acquires `>10%` supply and holds silently | **Flag publicly** in weekly log (`concentration risk`). Do not chase price or beg them not to sell; focus only on widening small conviction holders. |
| **Dead distribution** | Day 30: `<30` total holders, `<$500/day` real volume, `<20` real stamps, `<2` active community voices besides founder | **Wind down token marketing cleanly** (do NOT rug or delete anything). Keep Studio live as MIT FOSS utility, post a plain honest wrap-up. |
| **Security / impersonation hit** | Critical registry bug or fake CA draining users | Freeze promo immediately, pin single-line warning across GitHub/X/Farcaster/TG, deploy patched separate registry only after review (never redeploy a "new token" casually). |

---

## 7. Honestly Reaching & Sustaining $50k Mcap (and When to Walk Away)

### A. Real Pool Math (1B Supply → `$0.00005` per token)

In a **full-range constant-product baseline (`x · y = k`)** where price scales as `P = y² / k` (so `y_final = y₀ · √(P_final / P₀)`):
- **Scenario 1 — `$5,000` ETH seed (`$5k` starting mcap):** Reaching `$50k` mcap (10×) requires `√10 ≈ 3.162×` ETH in the pool → **`$15,811` ETH side** (`~$31.6k` total 2-sided LP). Assuming zero sells, that takes **`~$10,811` net cumulative buy inflow**. Once there, a **single `$2,000` sell** pulls ETH down to `$13,811` → `1 - (13,811 / 15,811)² ≈` **`-23.7%` drop** (mcap `~$38.1k`).
- **Scenario 2 — Thin concentrated single-sided launch (typical Uniswap v4 / Clanker-style curve with shallow depth):** Reaching `$50k` mcap can take far less net ETH (**roughly `$3k–$7k`** depending on starting tick price/curve width), **but** sell-side depth collapses just as fast: with only `$5,000` real ETH sitting beneath `$50k`, a **single `$1,500` sell** leaves `$3,500` → **`~51%` drawdown** (to `~$24.5k` full-range equivalent, or worse if price gaps across sparse ticks).

**Takeaway:** You do **not** need a viral crowd or $100k marketing budget to touch `$50k` — you need **patient small capital that doesn't panic-exit**.

### B. Who Actually Holds `$50k` Together (No Whales, No Bots)
- **Target composition:**
  - **80–120 micro-believers** holding `$100–$250` each (`~$15k–$25k` cost basis), **plus**
  - **30–50 core craft/Base builders** holding `$300–$600` each (`~$12k–$20k`), **plus**
  - **Single largest non-pool wallet ≤3–5%** (`$1.5k–$2.5k` at `$50k` mcap) so one person selling is a `-20%` annoyance, not a fatal `-65%` chart break.
- **Sustain rule (churn absorption):** If organic profit-taking averages **`$400–$800/day`**, you only need **$400–$800/day in fresh organic belief** (2–5 new small buyers or 1–2 existing holders averaging down after reading a real ship log). Treat `$50k` as a **60–90 day grind**, not a Day-1 spike.
- **What actually keeps holders from dumping into fear:**
  1. **Zero team/VC overhang** — mathematically zero surprise unlocks.
  2. **Weekly shipping proof** — PR guest seals, zine PDF, field guide, real human commissions paid from the Safe (tiny amounts still prove the loop works).
  3. **Low drama & steady LP compounding** — if the Safe treasury charter authorizes a transparent split (e.g., majority creator bounties, small optional slice deepening ETH-side LP only with multisig consensus), publish every tx. Remember: **deeper ETH-side LP dampens single-seller drawdowns more than any tweet.**

### C. Walk-Away vs. Pivot Triggers

**Pivot (keep building, change vehicle):**
- **Studio thrives, coin dies** (e.g., 150+ real artist stamps, steady Webring referrals, but `$HANDMADE` drifts under `$5k–$8k` mcap with `<$200/day` volume after 45–60 days): **Decouple the branding cleanly.** Keep the token contract untouched (never abandon/rug or launch a "v2 token"), put a quiet factual footer link on the Studio, and grow **Human-Made Studio** strictly as a respected FOSS creator tool (optional donations/sponsorships/grants).
- **Art crowd loves the tool, rejects crypto:** Keep crypto links strictly on the optional `/registry` and `/token` tabs — never force wallets onto the stamp homepage.

**Walk away cleanly (stop spending operator/founder hours on `$HANDMADE`):**
- **Day 45–60 with zero traction on *both* tracks:** `<25` genuine creator submissions, `<40` holders, `<$300/day` organic volume, zero external contributors/PRs, and outreach replies drying up below 5%.
- **Integrity breach or burnout:** If sustaining attention starts tempting you toward paid shills, stealth wallets, AI-generated assets, or hype promises — **stop immediately.** Lock the archive peacefully (MIT repo stays online, Safe balances distributed transparently or wound down per charter, final honest postmortem published). A clean `$0`-scam shutdown preserves the founder's reputation for the next cycle; clinging to a dead token with dark patterns destroys it.

---

*Next actionable build (if you want me to proceed): scaffold the ready-to-publish repo at `C:\Users\aland\.gemini\antigravity\scratch\handmade` with the offline Human-Made Studio app, minimal Base registry + Foundry tests, `TRANSPARENCY.md`, `TREASURY_CHARTER.md`, `SECURITY.md`, static Treasury Ledger, and these copy templates.*
