# How Antigravity Was Used (Models, Tasks, Outputs, Rejected Advice)

**Subscription:** the founder’s existing local Antigravity installation (`Antigravity.exe` v44.9.1 + `language_server.exe` 2.40.0) was used through its local `agentapi` interface and loopback CSRF session. No credentials were extracted or stored in project files. Conversation logs/replies were read from the local conversation DB by a helper (`tools/agy_client.py`) and saved as markdown in `docs/ai_logs/`.

## 1. Models that worked

| Requested model ID | Self-identified as | Used for |
|---|---|---|
| `gemini-4-neon-high` | “Gemini Neon” | Strategy memo; concept/ launch critique; later red-team claims audit |
| `pro` | “Gemini Helium” | Go-to-market plan; smart-contract security review |
| `flash` | “Gemini Hydrogen” | Brand copy, taglines, memes, FAQ drafts |
| `gemini-4-argon-high`, `gemini-4-carbon-high`, `claude-sonnet-5-5` | Several returned “Gemini Hydrogen” or timed out | Model-identification test only; **not relied on** for deliverables (fallback/misrouting suspected) |

`gemini-4-neon-high` and `pro` produced distinct, strong outputs and were treated as the primary reasoning models. `flash` was used for divergent copy ideas. No model was trusted as a source of live market facts; those came from live web/API research and primary docs.

## 2. Session log

| File | Requested model | Task | What we used |
|---|---|---|---|
| `docs/ai_logs/01_strategy_neon.md` | neon-high | Evaluate concepts, risks, positioning | Strong diagnosis of cold-launch death, AI-slop immune system, holder math; **did not answer all numbered questions**; contained errors (100B supply, told AI never to write copy/art) |
| `docs/ai_logs/04_strategy_followup_neon.md` | neon-high | Follow-up on naming/constraints | Proposed pivot to “Bureau of Jank / $JANK” with 100% human-drawn art and an “AI never generates creative work” rule — **rejected** (infeasible for an AI operator with no human art pipeline, contradicted actual build, wrong supply). Kept: deadline/gate discipline, fee math, WET-only bounty idea, public ledger |
| `docs/ai_logs/02_gtm_pro.md` | pro | GTM plan, channels, content, metrics | Channel sequencing, two credibility rules (disclose AI, separate tool from coin), launch gates, kill criteria. Corrected outdated details (Clanker v5 not v4; 1% tax not 0%; no holiday countdown) |
| `docs/ai_logs/03_copy_flash.md` | flash | Taglines, memes, launch copy, FAQ | “AI can fake perfect. It can’t fake handmade.” (kept, with honest clarifier); “Proof of Smudge” → adapted to Studio challenges; “Too smooth vs thumb-made” meme; artist callouts. Removed misleading “Certified 0% synthetic” phrasing |
| `docs/ai_logs/05_contract_review_pro.md` | pro | Solidity security audit | No Critical/High; **Medium: first-to-file hash squatting + permanent lock after revoke** → disclosed in UI/docs; further Low/Info items → documented |
| `docs/ai_logs/06_claims_audit_neon.md` | neon-high | Red-team public claims | High-priority fixes applied: removed public market-cap target/“stop promoting” language; exact anti-snipe 99%→1% disclosure; 2-of-3 Safe mechanics/discretionary grant/wind-down; social-handle risk; softened “compromised wallet” public copy; fixed pump.fun/Bain framing; removed timing gate; Registry hash/body caveats; dev-buy precision |

## 3. Tooling issues found and fixed

1. **agentapi newline truncation on Windows:** `new-conversation` only received the first paragraph (text before the first blank line) when prompts contained newlines. This affected the first contract-review and claims-audit requests (models replied “you didn’t include the text”). Fix: `flatten()` in `tools/agy_client.py` collapses whitespace; follow-up prompts were sent via `send-message` to the same conversations and completed successfully (`05_contract_review_pro.md`, `06_claims_audit_neon.md`, GTM follow-up).
2. **Model self-identification unreliable:** some non-Neon model IDs (Argon/Carbon/Sonnet) self-identified as Hydrogen or returned nothing. Only models with verified distinct outputs were used.
3. **Hallucinated/incorrect claims in AI advice:** Neon’s 100B supply and “AI must never generate creative work” rule; Pro’s earlier Clanker v4/0% tax. Cross-checks against live Clanker docs, Hardhat tests, the Clanker SDK dry run, and the actual build constraints caught them.

## 4. How decisions were cross-checked

- **Market facts:** live web search/webfetch of primary sources (Bain reporting, Spectre, pumpdata.fun, Clanker docs, Base docs, DexScreener API) — not model memory.
- **Brand/name collisions:** DexScreener API + web search for JANKY, SMUDGE, SCRIB, SQUIG, DRAWN, LOWFI, TYPO, MESSY, SPLOTCH, HANDMADE, etc.
- **Contracts:** local tests (15) + Solhint + independent AI audit + testnet deploy + live registry reads.
- **Launch mechanics:** official `clanker-sdk@5.1.1` dry run against live Base mainnet state (`docs/evidence/clanker-dry-run.txt`).
- **Copy/claims:** independent AI red-team audit; every High/Medium finding reviewed and public copy updated (some findings consciously not adopted where they conflicted with factual transparency or operational reality, e.g., keeping the tagline with a clarifier rather than replacing it with a bland line).
- **Final authority:** human founder still owns all accounts, the mainnet wallet/Safe and the signing decision. The AI operator holds no keys or funds.

## 5. What Antigravity was not used for

- No AI image generation was used for the Thumb/logo/memes; those are code-drawn SVG/HTML/CSS (`brand/`). Copy and code were AI-assisted, as disclosed.
- No wallet credentials, seed phrases, passwords, or browser-profile data were requested from or given to Antigravity or any tool.
- No mainnet transactions were signed or broadcast; the testnet key never left the local gitignored `.env`.
