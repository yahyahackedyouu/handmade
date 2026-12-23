### Prioritized Audit

---

#### HIGH PRIORITY (Fix before publishing)

1. **`"Target: at least $50,000 genuine circulating market cap, not a promise."` & `"if 30 days after launch no organic trading/community work/path to $50K genuine mcap, publish postmortem, stop promoting token"`** `[Legal/Regulatory]` `[Factual]`
   - **Why:** Biggest legal liability on the page. Publishing an explicit dollar market-cap target plus an admission that you will actively `"promote the token"` to reach it directly blows up your `"no expected return"` disclaimer under securities law (Howey expectation of profit from founder/promotional efforts). `"Not a promise"` does not immunize a numeric price/mcap goal. Factually, `"genuine circulating market cap"` is also undefined and conflicts with 100% of supply starting in a single-sided Uniswap v4 pool (where FDV = total supply × spot price and "genuine" vs. bot activity cannot be proven).
   - **Replace with:** Delete the `$50,000` target completely. Rewrite the 30-day sunset rule purely around **community/product activity**, not price or promotion:
     > *"30-day review: If 30 days after launch there is no sustained community participation in the Studio/Registry or bounty reviews, we will publish a postmortem and wind down active token communications. The free Studio and Registry will remain available as-is."*

2. **`"AI can fake perfect. It can't fake handmade."`** paired with **`"Starter mascot/logo/code/copy created by AI under a human brief. No human artist commissioned yet."`** and Bain's **`"50% US / 43% UK consumers penalize AI in core creative work"`** `[Brand/Tone]` `[Misleading]`
   - **Why:** Instant credibility suicide. Shipping an AI-generated mascot, logo, code, and copy under a hero slogan claiming AI *"can't fake handmade"*—while citing Bain data that people penalize AI in core creative work—will get screenshotted and ratioed as an AI-generated anti-AI grift within minutes. Your disclosure doesn't save the tagline; it contradicts it.
   - **Replace tagline with:** Something that doesn't lie about what the site currently is, e.g.:
     > *"Built for verifiable human craft—starting in the open."*
     *(Better yet: commission one real human artist for the logo/mascot **before** publishing the site, or keep the branding starkly typographic/no-mascot until a human makes it.)*

3. **`"Planned trade tax: 1% buy + 1% sell (Clanker minimum)"`** alongside **`"0% ERC-20 transfer tax"`** and **`"Anti-snipe ON (Clanker first-20-seconds fee)"`** `[Factual]` `[Misleading]`
   - **Why:** Two factual problems:
     1. If Anti-snipe is ON, launch-window buyers do **not** pay 1%—they pay a steep decaying fee during the first 20 seconds. Advertising `"1% buy + 1% sell"` without stating the launch-window fee percentage right next to it misleads early buyers.
     2. Calling a Uniswap v4 pool swap fee a `"trade tax"` while saying `"0% ERC-20 transfer tax"` confuses token-level taxes with DEX pool fees (and conflates swap fees with fiscal taxes).
   - **Replace with:**
     > *"Token contract transfer fee: 0% (standard ERC-20). Uniswap v4 pool swap fee: 1% on buys and sells after launch (0.5% Clanker protocol, 0.5% creator fee recipient), **except during the first 20 seconds after deployment**, when Clanker's anti-snipe fee starts at [X]% and decays to 1%."*

4. **`"Planned creator share: 100% to a pre-published public bounty Safe for human-made micro-bounties."`** `[Legal/Regulatory]` `[Factual]`
   - **Why:**
     - **Securities/flywheel risk:** Routing trading fees to a founder/multisig-run bounty treasury to fund creative work around the token looks like a managed ecosystem-growth flywheel, especially paired with launch gates and a market-cap target.
     - **Governance/control gap:** Saying `"no owner ... liquidity locked by protocol"` implies trustlessness, while omitting who controls the Safe, whether the Clanker fee-recipient address is immutable or changeable by the deployer, and what happens to leftover Safe funds if the project winds down.
     - **Tax/compliance gap:** Unclear who legally owns the Safe, reports tax on incoming swap fees, or handles tax/sanctions obligations for bounty recipients.
   - **Replace with:**
     > *"Creator swap-fee share (0.5% of pool volume) is routed to a [M]-of-[N] Safe multisig (address published pre-launch; fee-recipient address is [immutable / changeable by X]). Funds are discretionary micro-grants for human-made works—not an obligation, yield, or buyback. Grant recipients are responsible for their own taxes; no funds are guaranteed to be spent or returned to token holders."*

5. **`"X/Farcaster/Telegram/Discord not created yet."`** (while publicly announcing the exact brand and `$HANDMADE` ticker) `[Brand/Operational Risk]`
   - **Why:** Publishing the ticker, chain, and launch plan before securing handles is an open invitation for impersonators and wallet drainers to squat `@handmade` / `$HANDMADE` handles on X, Farcaster, and Telegram the same day.
   - **Fix:** Reserve the handles **before** publishing the site—even as locked/placeholder accounts pointing back to the site and GitHub—rather than publicly announcing they're unclaimed.

---

#### MEDIUM PRIORITY

6. **Bain & Company survey stats + `pumpdata.fun` stats (`49,643 launches, 749 graduated = 1.51%, 92% no trade in second hour`)** `[Legal/Regulatory]` `[Misleading]` `[Factual]`
   - **Why:**
     - Putting macro consumer demand stats (Bain) on a token pre-launch page reads like a **market-opportunity / investment pitch**, undermining `"no expected return"`.
     - `pumpdata.fun` tracks Solana bonding-curve launches ("graduated"), whereas `$HANDMADE` is a Base / Clanker v5 direct Uniswap v4 pool launch (no graduation curve). Using Solana launch failure rates to imply *"that's why our gated launch is better"* is apples-to-oranges and implies higher odds of price success.
   - **Replace with:** Either cut both from the token section, or reframe explicitly with primary links:
     - Use `pumpdata.fun` **strictly as a risk warning** (*"Most memecoins fail fast—e.g., on Solana's pump.fun via pumpdata.fun (Dec 22, 2026), only 1.51% graduated and 92% saw no trade in hour two. Base/Clanker pools work differently, but `$HANDMADE` carries the same risk of zero liquidity or zero interest."*).
     - Add directly under the Bain stat: *"Consumer skepticism toward AI content does not imply demand, adoption, or value for `$HANDMADE`."*

7. **`"No dev buy planned; if changed, disclosed beforehand."`** `[Misleading]` `[Brand/Tone]`
   - **Why:** To skeptical crypto readers, `"if changed, disclosed beforehand"` reads like an escape hatch for a last-minute team bag. And `"no dev buy"` is cryptographically unverifiable on a public DEX because anyone can buy from an unlinked wallet.
   - **Replace with:**
     > *"No pre-allocation and no deployer/Safe wallet buy at launch. Because trading occurs on a public pool, we cannot cryptographically prove whether any individual associated with the project buys later on the open market; any official wallet purchases would be disclosed on GitHub beforehand."*

8. **`"never reuse compromised wallet"`** (in public footer/FAQ risk language) `[Brand/Tone]`
   - **Why:** Reads like an internal post-incident note accidentally pasted into public copy. Skeptics will immediately assume a founder wallet was already compromised.
   - **Replace with:** Cut it, or fold into generic wallet hygiene: *"Use a dedicated wallet you don't mind exposing to public on-chain metadata."*

9. **`"holiday trough passed"`** & **`"25+ real stamped works"`** (in Launch Gates) `[Legal/Regulatory]` `[Factual]`
   - **Why:**
     - `"holiday trough passed"` reads like a trading desk timing liquidity/volume—bad optics under securities review.
     - `"25+ real stamped works"` directly contradicts your own Registry disclaimer that it **cannot detect AI or prove authorship**.
   - **Replace with:** Delete `"holiday trough passed"`. Change `"25+ real stamped works"` to:
     > *"25+ community-submitted stamps reviewed by volunteer reviewers against published submission guidelines (human review, not cryptographic proof of non-AI origin)."*

10. **`"free"` Registry & `"file never leaves browser, no uploads/accounts"`** `[Factual]`
    - **Why:**
      - Calling an on-chain Registry `"free"` ignores network gas (even testnet ETH on Base Sepolia), and omits that **testnets can be reset or deprecated**.
      - While the *image file* stays local, the **SHA-256 hash, title, medium, pledge, and wallet address** are broadcast permanently to a public blockchain, and the page makes third-party network calls (Abacus counter, RPC node, later DexScreener/Blockscout) that see the user's IP.
      - Since the Studio *stamps* the image while hashing the *original* file, users who discard the original won't be able to reproduce the on-chain hash from the stamped copy.
    - **Replace with:**
      > *"Studio: Runs locally in your browser; your image file is never uploaded. Note: the SHA-256 hash matches your original unmodified file—keep it if you want to verify the hash later. Registry: No protocol fee (requires Base Sepolia testnet gas). Entries (wallet, hash, title, medium, pledge) are public and permanently append-only on Base Sepolia, though testnets themselves are not guaranteed to be permanent. Do not include personal or sensitive data."*

---

#### LOW PRIORITY

11. **`"panel shows $0 market cap/FDV/liquidity/volume/holders pre-launch; auto-fetches DexScreener + Blockscout only after verified token address is added."`** `[Factual]` `[Brand/Tone]`
    - **Why:** Displaying `$0` for live metrics looks either broken or rugged to skimmers. And `"verified token address"` is ambiguous—scammers deploy fake `$HANDMADE` tokens and verify them on Blockscout all the time.
    - **Replace with:** Display **`Not Launched (N/A)`** instead of `$0`, and change `"verified token address"` to **`"the official token address published in this GitHub repository"`**.

---

### Missing Disclosures to Add

- **Safe multisig governance & sunset rules:** Exact threshold (e.g., 2-of-3), whether co-signers are public or pseudonymous, whether the Clanker creator-fee recipient is immutable, and what happens to unspent Safe funds if the project winds down (e.g., donated to named open-source/arts orgs or left unclaimed—never "returned to holders").
- **Base Sepolia Registry contract link:** Publish the exact deployed contract address and verified source code link if claiming `"ownerless, append-only, no upgrade/withdrawal"`.
- **Jurisdiction / operator identity & tax responsibility:** Even if pseudonymous, clarify there is no legal entity/foundation behind the coin, bounty grants are discretionary with no obligation, and contributors handle their own local taxes.
- **Anti-snipe exact parameters:** Exact starting fee % and decay duration for the first 20 seconds.
- **Third-party RPC / analytics privacy note:** Briefly note that Abacus (page loads) and blockchain RPC/API providers receive standard request metadata (e.g., IP address).

---

### Claims That Are Fine (Do Not Over-Edit)

- **Registry non-proof disclaimer** (*"Proves a wallet signed this statement at a block time; does NOT prove authorship, copyright, originality, or that no AI was used; cannot detect AI"*) — unusually clear and honest. Keep verbatim.
- **Pre-launch status** (*"NOT LIVE on mainnet. No presale, no token, no pool for sale"*) — crisp and unambiguous.
- **DexScreener ticker caveat** (*"not legal/trademark clearance"*) — accurate and responsible.
- **Abacus counter caveat** (*"aggregate page loads, no cookies, can include reloads/bots/our own visits"*) — transparent; no issues.
- **Core risk disclosures** (*no intrinsic value, can lose everything, locked pool does not make token valuable, no DMs/seed phrase requests*) — solid once the conflicting `$50K` target and promotional language are removed.

---

### Verdict: **NO-SHIP (as written)**

The site is unusually transparent on technical limits, which is a real strength—but **do not ship it publicly** until you fix the High-priority blockers:
1. **Cut the `$50,000` market-cap target and `"stop promoting token"` language** (severe securities/Howey self-sabotage).
2. **Fix the anti-AI tagline vs. AI-generated branding contradiction** (immediate brand-killing ratio).
3. **Disclose the exact 20-second anti-snipe fee and Safe fee-recipient/wind-down mechanics** (factual/trust gaps).
4. **Lock down the X/Farcaster/Telegram handles before announcing the ticker publicly** (scam-prevention basics).

Once those 4 items and the Medium items above are cleaned up, the pre-launch site is safe to **SHIP**.
