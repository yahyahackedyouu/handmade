# Tokenomics & Fair-Launch Design — HANDMADE ($HANDMADE)

**Status:** PLANNED, NOT LIVE. No mainnet token, pool, Safe, or presale exists as of 23 December 2026.
**Internal objective:** reach and sustain at least $50,000 genuine circulating market cap. This is an internal target, not a public promise, and it is deliberately **not** used as promotional copy. See `docs/ai_logs/06_claims_audit_neon.md` for why.

## 1. Final planned parameters

| Parameter | Planned value | Notes |
|---|---|---|
| Name / ticker | HANDMADE / `$HANDMADE` | 18 decimals |
| Network | Base mainnet (chain ID 8453) | EVM, cheap gas, Phantom-compatible, deep DEX liquidity |
| Total supply | **1,000,000,000** | Fixed at deployment; no mint |
| Launch rail | **Clanker v5** (primary) | Official SDK dry run succeeded 23 Dec 2026 |
| Backup rail | **Basepad v2** | Only if Clanker is unavailable or its live policy conflicts with this plan |
| Pool | Clanker-created single-sided Uniswap v4 pool, native ETH pair (`pairedToken: "WETH"` in SDK = native) | Liquidity locked by Clanker hook; cannot be removed |
| Supply in pool | 100% (1B) | No presale, team, VC, advisor, market-maker or marketing allocation |
| ERC-20 transfer fee | 0% | Standard Clanker token; no separate transfer tax |
| Swap tax after launch window | **1% buy + 1% sell** (Clanker minimum) | 0.5% of trade to Clanker protocol; 0.5% to creator reward slot |
| First-20-seconds anti-snipe fee | Starts at **99% total** and decays to 1% | Extra above normal tax goes to Clanker; creator buy would be exempt (no creator buy planned) |
| Creator reward slot | `recipient = Safe`, `admin = Safe`, `bps = 10000` | Planned 2-of-3 Safe with ≥1 independent signer, published before launch |
| Dividends / burn / integrator | None | 0% each; simpler accounting, no ponzi-like yield |
| Dev / creator buy | None | No pre-allocation, no deployer/Safe buy at launch |
| Metadata | Name/description/links to site + GitHub; image = Thumb token icon; `metadataEditable: false` | Locks image/description edits at launch if live policy allows |
| Lottery / presale / allowlist | None | Ever |

### What the Clanker dry run produced (23 Dec 2026)

Command: `node scripts/clanker-launch.mjs` (dry-run only; nothing signed or sent). Full output: `docs/evidence/clanker-dry-run.txt`.

- Factory call target: `0x572e88D3cD7f23E4241EB6ceDD96667271bF09A0` (Base mainnet, read live via SDK `clanker-sdk@5.1.1` + `viem@2.58.15`)
- Function: `createLaunch` (no dev buy → no buy leg)
- Value: `0` wei
- Estimated gas: **2,765,105 gas** at ~6.009849 gwei → **0.00001662 ETH** execution estimate (plus L1 data fee; a few dollars of Base ETH is more than enough)
- Sample predicted address (NOT a real launch address; salt is fresh per run): `0x8f79Dda83c2cD1C128193C3D536aD61d2FA7ccCc` — **do not use; never send funds to a predicted address**
- `antiSnipeEnabled: true`, `metadataEditable: false`
- `quoteToken: 0x000…0000` (native ETH)
- `taxConfiguration`: buy 1%, sell 1%, creator allocation 100% of creator remainder, burn/dividend/integrator 0
- Fee slot 0: recipient/admin = `0x…dEaD` placeholder, `relativeWeightBps: 10000`, `isCreator: true` (placeholder used because no real 2-of-3 Safe exists yet)

**Important:** the dry run used a placeholder treasury. Before any real launch, `BOUNTY_SAFE_ADDRESS` must be set to the real deployed 2-of-3 Safe and the dry run re-executed. The script refuses `--send` without a real contract Safe, explicit `CONFIRM_MAINNET_LAUNCH=YES`, and a fresh key that is not the testnet key.

## 2. Why Clanker v5 (and not 0% tax)

- **Clanker v5** is established, documented, live on Base, and built specifically for this launch shape: fixed 1B supply, full supply in a locked single-sided Uniswap v4 pool, anti-snipe, creator rewards.
- It **requires** a 1–10% buy/sell tax. We choose the minimum 1% and disclose it everywhere. Calling the token “0% tax” without qualification would be false for swaps.
- Creator share = 0.5% of trade (half of the 1% tax). It accrues in ETH to the reward slot, which we plan to set to a public 2-of-3 bounty Safe at launch (both recipient and admin).
- **Basepad v2 backup:** zero protocol-level transfer tax, fixed-supply ERC-20, 100% supply in a locked single-sided Uniswap v4 position, 1% or 3% pool fee, 95% of creator fees to named beneficiaries (or burn), 5% to Basepad, fees in ETH only. Why backup: newer platform, less independent verification, no anti-snipe mechanism, no Clanker distribution. If used, all public copy must be updated from “1% swap tax” to “1% pool fee” and the anti-snipe language removed.
- **Direct Uniswap v4 fallback:** only if both platforms fail; requires seed ETH liquidity from the founder and manual LP locking, which contradicts the zero-presale, no-seed-capital design. Not planned.

## 3. Why no creator buy and no insider allocation

- **Trust:** a micro-cap launch is instantly checked for bundled wallets, deployer bags and snipers. Zero allocation + 100% locked liquidity is the cleanest possible structure.
- **No presale:** no one can buy before the public pool opens.
- **No creator buy planned:** avoids front-running the launch and avoids “dev dumped” optics. Because trading is public, nobody can prove an associated wallet never buys later; any official wallet purchase would be disclosed on GitHub beforehand.
- If the founder later wants a small disclosed buy, it must be announced with the exact wallet and amount before the launch and must not come from the bounty Safe. The default remains no buy.

## 4. Bounty Safe & creator share policy

**Planned structure:** 2-of-3 Safe on Base; at least one signer independent of the founder (e.g. a trusted community reviewer who accepts publicly or pseudonymously). Address and signer identities/handles published before launch.

**Fee capture:** Clanker reward slot 0: `recipient = Safe`, `admin = Safe`, `bps = 10000`. There is no separate founder reward slot. Once launched, the destination is controlled by the Safe, not by an unilaterally changeable founder wallet. (The Safe’s own signers control spending, as with any multisig.)

**Use of funds:** discretionary micro-grants for human-made work (art, zines, stickers, Studio improvements, translation, tutorials) in the $15–$50 range initially, each logged on the site with recipient, work link, amount and tx hash. Not yield, not a buyback, not money owed to holders. Recipients handle their own taxes. No ads, no market makers, no influencer retainers, no “raid-to-earn.”

**Wind-down:** if the project winds down, the Safe publishes a final ledger and follows its charter for any remaining balance (expected: final community grants or leaving funds unspent; never distributing to token holders). There is no legal entity/foundation behind this project.

**If no credible public Safe exists, launch waits.** If the community chooses to burn the creator share instead, that must be a publicly announced config change (Clanker burn share / dEaD recipient) and all docs/site copy updated.

## 5. Internal $50K market-cap math (not public marketing copy)

- At **$50,000** circulating market cap with 1,000,000,000 supply, price = **$0.00005**.
- Initially 100% of supply is in the single-sided pool, so circulating supply = FDV = 1B. At a 50/50 constant-product-equivalent equilibrium, $50K mcap implies roughly **$25K ETH-side pool value** (actual concentrated liquidity curve differs; use market data post-launch).
- Owner path: about **100–150 genuine holders at $200–$500 average**, or ~70 core holders at ~$350 plus organic churn and real volume. This is the entire reason the project invests in a real free tool and community rather than a ticker alone.
- Clanker v5 has no custom starting-market-cap input; the factory sets the start price for the quote. The `clanker-launch.mjs` dry run prints the expected token address but **not** a guaranteed starting mcap; read live data from the pool after launch.
- Fee revenue at illustrative volumes: at ~$10K/day volume and 0.5% creator share, gross creator share ≈ $50/day (~$350/week); 1% total tax means traders pay ~$100/day in tax (half to Clanker). At zero volume, fees are zero. No fee revenue is promised.
- Mainnet cost: launch gas only (no seed liquidity, no dev buy); budget a few dollars of Base ETH. Dry-run execution estimate ~0.000017 ETH at ~6 gwei plus L1 data. The founder should check the live estimate in the wallet/SDK at signing time.

## 6. What is not decided yet

- Exact 2-of-3 Safe signers and address (human founder must recruit and deploy).
- Whether a small human-commissioned replacement for the starter mascot is funded pre-launch from the founder’s own pocket (not from token funds) or post-launch from the Safe.
- Exact launch date/time: only after gates are met; internal target is on/after 5 Jan 2027, not announced publicly as a countdown.
- Mainnet Registry deployment timing (can deploy separately from token; requires founder gas/signature).
- Final choice of primary rail if Clanker’s live policy changes by launch day (re-verify; document any switch).

## 7. Reference ERC-20 vs actual launch token

`contracts/HandmadeToken.sol` (fixed 1B supply, ownerless OZ ERC-20, no tax) is deployed on Base Sepolia as a reference/backup and for testing. **The planned live token is created by Clanker’s factory**, which has its own fixed-supply token contract with the 1% tax at pool level. Do not describe the reference contract’s audit or tests as covering Clanker’s contracts. On mainnet, separate review/simulation of the actual Clanker launch transaction is required (`docs/LAUNCH_RUNBOOK.md`).
