# Blockchain, Wallet & Launch-Platform Research

**Date:** 23 December 2026 · **Status:** pre-launch, testnet rehearsal complete on Base Sepolia.

## 1. Wallet constraint (Phantom and the founder’s funds)

- The founder’s Phantom is installed in Chrome, held zero funds at the time of the brief, and its credentials were exposed. **It is treated as compromised.**
- The AI operator never opened Phantom, read its recovery phrase/password, exported keys, or used it for any transaction. No wallet secrets are stored in this repo.
- **Mainnet:** the human founder should create a **brand-new wallet** (hardware wallet preferred) dedicated to launch gas and a separate public **2-of-3 Safe** for creator rewards. The compromised wallet must not be reused for the token, the Safe, or any related funds.
- **Testnet:** the AI generated a fresh EVM wallet used only on Base Sepolia. Its key is in a gitignored `.env`; it has no mainnet funds and must never be reused on mainnet.
- Phantom compatibility matters only for *buyers* after launch: Phantom supports Base (EVM) via its multi-chain wallet, as well as Solana and other EVM chains. A buyer with Phantom can add Base (chain ID 8453), fund with ETH on Base, and trade the token on a DEX aggregator or Base-native venue. No Phantom-specific wallet connection is required for the free Studio or for reading the Registry.

## 2. Network comparison

| Network | Why consider | Why not / caveats | Verdict |
|---|---|---|---|
| **Base (8453)** | Deep DEX liquidity (~$3.36B avg daily DEX volume in week to 21 Dec 2026); low fees; EVM; Phantom-compatible; native launch culture via Clanker; Base docs/bridges well maintained | Still a crowded launch environment; depends on Base sequencer and third-party launch contracts | **Selected** |
| **Solana** | Fast, cheap, Phantom-native, enormous meme culture | Pump.fun launches ~49k coins/day with only ~1.5% graduating; AI/animal slop saturation; our research showed the concept/hobby niches we liked already crowded; team has EVM contract skills, not Rust/Anchor; user’s compromised wallet is Phantom | Rejected |
| **Ethereum L1** | Most secure, deepest liquidity | High gas for users and launch; memecoin culture less cost-friendly; seed liquidity expensive | Rejected |
| **BNB Chain** | Cheap, large retail base, four.meme ecosystem | Different wallet/bridge complexity; BSC meme culture is tax/reflection-heavy; less fit with a clean Base/Clanker fair-launch plan | Rejected |
| **Robinhood Chain** | New, tokenized-stock meme activity, Pons launchpad | Young ecosystem, thinner liquidity, extra bridging, less wallet familiarity; regulatory complexity around stock tokens | Rejected |
| **Elysium / Hyperliquid L2** | Novel, low fees, Ascend/Montra launchpads | Smaller ecosystem, custom gas token HYPE, higher integration risk | Rejected |
| **Base Sepolia (84532)** | Free testnet mirror of Base; official bridge; Blockscout verification | Test only, no value | **Used for rehearsal** |

## 3. Launch rail comparison (Base)

| Platform | Supply / liquidity | Fees | Trust & maturity | Fit |
|---|---|---|---|---|
| **Clanker v5** | 1B fixed; 100% in Uniswap v4 pool; locked by hook; no seed liquidity | Buy/sell tax 1–10% (we choose 1%); Clanker gets 0.5–1% of trade; creator share configurable; anti-snipe on by default; optional dividends/burn/integrator | Established, documented, official `clanker-sdk@5.1.1`; used widely on Base; no owner/minter/pauser on token | **Primary** |
| **Basepad v2** | 1B fixed ERC-20; 100% in locked single-sided Uniswap v4 position; no seed liquidity | 1% or 3% trading fee (0% only via direct contract call); 95% to named beneficiaries or burn, 5% to Basepad; optional ETH-only fee mode; no anti-snipe | Newer; verified contracts on Basescan/Blockscout, but less battle-tested and not independently audited by us | **Backup** |
| **Direct Uniswap v4** | Deploy own ERC-20; create pool; lock LP manually | Only network gas + LP; LP fees | Requires founder to supply ETH seed liquidity and manage NFT locker; operational risk; no anti-snipe | Last resort |
| **pump.fun (Solana)** | Bonding curve; graduates to PumpSwap | Platform trade fees | Extremely crowded; 92% zero-trade in second hour on 22 Dec 2026 | Not used |
| **Zora / Bankr / Doppler / o1.exchange** | Creator/social token models, varying mechanics | Varies | Different product fit (social/content coins, newer hooks); less aligned with a single fair-launch token | Not used |

### Clanker v5 mechanics verified from docs (23 Dec 2026)
- Every v5 token: fixed **1B** supply, 18 decimals, no owner/minter/pauser/upgrade; address ends in `cccc`.
- Full supply goes into a Uniswap v4 pool paired with a registered quote token; **liquidity can never be removed**.
- Buy/sell tax each 1–10%. Clanker takes the **larger of 10% of the tax and 0.5% of the trade, capped at 1%**. At 1% tax: 0.5% of trade to Clanker, 0.5% creator share.
- Sniper fee: first 20 seconds, total fee starts at **99%** and decays to normal tax; extra goes to Clanker. Can be enabled/disabled at launch; we plan ON.
- Rewards: 1–7 recipient slots summing to 10,000 bps. First slot with creator as admin is the creator slot. If no slot has creator as admin, the given slots share the whole creator remainder and the creator receives none — this is how we route 100% of the creator share to the bounty Safe by setting both recipient and admin to the Safe.
- Metadata editable flag can be turned off at launch.
- Quote token: native ETH (`WETH` string means native coin; zero address in the encoded tx). Rewards paid in the pair token/native coin.

### Basepad v2 mechanics verified from its docs (23 Dec 2026)
- One transaction: deploys plain ERC-20 with EIP-2612, fixed 1B default supply, no owner/mint/pause/blacklist/tax; creates a Uniswap v4 pool; 100% supply in a locked single-sided position held by ownerless locker.
- 1% or 3% trading fee (0% only via direct contract call); 95% to named beneficiaries (or burned if none), 5% to Basepad; fee split fixed. v2 adds ETH-only or token-only modes via a hook with no admin/setters.
- No anti-snipe mechanism. Suggested small first buy (~$25) optional; launch stays free if cleared.
- Addresses listed by Basepad: Factory v2 `0x56240f8dDcd59e524bB2Ba194Ef205102A5a1101`, Locker v2 `0x2496bD5036E9eb838B62F342606DD935162Fd8e0`, Fee hook `0x01526CF7fD471Ba38EBC98a5EeD72BB13BAe20cC` (not independently verified by us; always re-check before any use).

## 4. Liquidity requirements

| Rail | Upfront ETH liquidity needed? | Starting market cap | How $50K could happen |
|---|---|---|---|
| Clanker v5 | **No seed liquidity.** Launch tx sends 0 ETH with no dev buy; 100% supply in single-sided pool | Factory-set starting price; read live after deploy | Organic buys push price up; market cap = 1B × price. At $50K mcap, expect ~$25K ETH-side pool value in a simple 50/50 constant-product model (actual v4 curve differs). Sustaining it requires real holders and volume, not a temporary spike |
| Basepad v2 | **No seed liquidity** (optional first buy ~$25 for a holder/price; can be 0) | User picks starting market cap in the launch form | Same math; fees in ETH only if ETH-only mode selected |
| Direct Uniswap v4 | **Yes** — founder supplies ETH + tokens, locks LP | Chosen by seed ratio | Requires capital and active LP management; not aligned with no-funds constraint |

**Conclusion:** Clanker v5 is the only zero-seed-capital rail that also offers anti-snipe, configurable Safe fee routing and established tooling. Its 1% minimum tax is the price; disclose it clearly.

## 5. Phantom-compatible buyer flow (planned, post-launch)

1. Buyer installs/opens Phantom (fresh wallet only — **not** the compromised wallet).
2. Add Base network (RPC `https://mainnet.base.org`, chain ID 8453, symbol ETH, explorer `https://basescan.org`).
3. Send/bridge ETH to Base from a legitimate source.
4. Verify the official token address from the site + GitHub + Basescan: check name, supply, tax, pool, treasury.
5. Swap on a reputable Base DEX aggregator or Clanker/DexScreener-linked venue; be aware of 1% swap tax and first-20-seconds anti-snipe (post-launch, irrelevant to later buyers), slippage, and MEV.
6. Never share seed phrase; never sign blind approvals; use a small test trade first.

## 6. Mainnet launch cost & dry-run evidence

- Dry run (placeholder Safe, public caller address, Base mainnet state):
  - target factory: `0x572e88D3cD7f23E4241EB6ceDD96667271bF09A0`
  - function: `createLaunch`, value 0
  - gas estimate: **2,765,105**
  - gas price at run: **6.009849 gwei**
  - execution cost estimate: **0.0000166179 ETH** (~cents; L1 data fee added by Base, plus wallet simulation buffer)
- Budget: a few dollars of Base ETH. No seed liquidity, no launch buy.
- Mainnet gas budget must be funded by the human founder from a legitimate source. The AI operator cannot move money or sign mainnet transactions.

## 7. Open items / verification before launch

- [ ] Confirm Clanker v5 still uses 1B supply, 1% minimum tax and 20-second anti-snipe on launch day (`docs.clanker.world`, `taxPolicy()`).
- [ ] Deploy real 2-of-3 Safe on Base; verify contract code; publish signers/address.
- [ ] Re-run `BOUNTY_SAFE_ADDRESS=<safe> node scripts/clanker-launch.mjs` and confirm fee slot recipient/admin = Safe, `bps` 10000, anti-snipe ON, metadata editable false, pair native ETH, zero value.
- [ ] Update `site/js/config.js` only after launch with verified `token.address`, `poolAddress`, `launchStatus` and DexScreener URL.
- [x] Base Sepolia reference token and Registry source verified on Blockscout (23 Dec 2026; evidence in `docs/evidence/verify-token-final.txt` and `verify-blockscout.txt`).
- [ ] If Clanker is unavailable, re-evaluate Basepad v2 and rewrite public fee/tax/anti-snipe disclosures before launch.
