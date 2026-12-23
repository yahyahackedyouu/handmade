# Channel Setup, Bios & Moderation SOP

**Important:** only the human founder can create or verify accounts. Do not create accounts on the founder’s behalf, buy followers, or use automation to mass-follow/like/post. Reserve consistent handles before promoting the ticker to reduce impersonation risk.

## 1. Handle research (do this first)

Preferred handles (check availability on each platform; do not claim they are ours until reserved):
`@handmadeonbase`, `@handmade_coin`, `@handmadexyz`, `@get_homemade`, `handmadeonbase` (Telegram), `handmade` (Farcaster — likely taken; use a clear variant like `handmadeonbase`).

If official handles don’t match the brand exactly, list the exact handles on the website and GitHub before posting. Never let an unlinked account speak for the project.

## 2. X (Twitter)

**Name:** HANDMADE
**Handle:** [reserved handle]
**Bio (160 chars):**
> AI can fake perfect. It can’t fake handmade. A fair-launch culture coin for people who still make things. Pre-launch. Built with AI, accountable to a human.
(If over limit: `AI can fake perfect. It can’t fake handmade. Fair-launch culture coin for people who still make things. Pre-launch. Not financial advice.`)

**Header:** `brand/exports/promo/x-banner-1500x500.png`
**Avatar:** `brand/exports/handmade-token-1024.png` (or Thumb mark on orange)
**Location:** Internet / Base
**Pinned post:** Section 1 of `x-posts-and-threads.md` (manifesto + disclosure reply).
**Link:** `https://yahyahackedyouu.github.io/handmade/`

**Safety settings:**
- Enable 2FA (authenticator app, not SMS).
- Turn off “Allow anyone to send you a message” or set DMs to people you follow (no support DMs).
- Do not add payment details or use the account for anything financial.
- Never sign in through third-party “growth” tools.
- Post from the official account only for official content; if a team member posts about the project, they should disclose affiliation.

**Rule:** no giveaways, no “like + retweet to win,” no follow-for-follow, no engagement pods, no bought engagement, no paid shills disguised as organic posts.

## 3. Farcaster / Warpcast

- One FID per person (costs a small fee; founder pays if they choose). Do not create multiple accounts.
- **Display name:** HANDMADE · **Bio:** `AI can fake perfect. It can’t fake handmade. Free browser stamp studio + fair-launch culture coin on Base. Pre-launch. Built with AI, accountable to a human.`
- Pinned cast: manifesto + disclosure + Studio link.
- Channels: start with `/art`, `/design`, `/base` only when the post genuinely fits; read channel rules first.
- No mass-casting the same text across channels. No reply-farming.

## 4. Telegram

- **Group name:** HANDMADE (pre-launch) · **Username:** [reserved]
- **Bio:** `Pre-launch. Nothing for sale. No presale. No CA yet. Official links only: [site], [GitHub]. We never DM first or ask for seed phrases.`
- **Settings before sharing the link:**
  - At least two human admins (founder + trusted moderator); 2FA on both.
  - Enable “Approve new members” if the group is small; slow mode 30–60s; disable adding members by non-admins? (Check current Telegram settings; restrict permissions so members cannot pin, edit group info, or add bots.)
  - Hide member list if possible; disable calls if not needed; turn off “suggested” features.
  - Anti-scam bot if trusted — or pinned message + active moderation.
- **Pinned message:**
  > PRE-LAUNCH. Nothing for sale. No presale, no airdrop, no CA yet.
  > Official links: [website] · [GitHub] · [X/Farcaster once live].
  > We will never DM you first, never ask for a seed phrase/private key, and never ask you to “validate” a wallet. Any DM offering a presale, early allocation or help with a “claim” is a scam. Report and block.
  > Rules: be decent, no price spam, no shilling other coins, no unsolicited DMs to members, no fake giveaways. Curators may remove spam.
- **Raid/shilling bots are forbidden.**

## 5. Discord (open only when there are active contributors)

**Name:** HANDMADE · **Icon:** Thumb 1024.
**Channels:** `#welcome-rules`, `#announcements` (read-only), `#show-your-work`, `#studio-help`, `#challenges`, `#bounty-ledger` (post-launch), `#scam-reports`.
**Roles:** Founder, Moderator, Curator (submission reviewers), Contributor (after verified submission), Member.
**Rules (adapt after legal review):**
1. Be a decent human. No harassment, hate, slurs, doxxing, NSFW or scam content.
2. No financial advice, price targets, “when moon,” or promises of returns. Token discussion is optional and risky; Studio/art talk is the main event.
3. No unsolicited DMs, no shilling other projects, no referrals/affiliate links, no giveaways.
4. Credit others; label AI assistance honestly; don’t submit AI slop as a human’s handwork. Curators may decline submissions that violate the community guidelines.
5. No impersonation of moderators or the founder. Mods will never DM first asking for funds/keys.
6. Moderators may hide/remove content and mute/ban for violations; appeals via GitHub Discussions.
**Moderation SOP:**
- On suspected scam: screenshot, delete, ban, post a brief `#scam-reports` update (never click suspicious links).
- On legal/tax/medical questions: “Not financial/legal/tax advice; consult a professional; do not share personal info.”
- On heated crypto arguments: ask to move to a thread or drop it; lock if needed.
- Delete any “admin DM” impersonation instantly; keep server 2FA and audit bots/permissions weekly.
- Publish moderator names/handles on the site or repo.

## 6. GitHub

- Public repo `yahyahackedyouu/handmade`, MIT licence, includes site, contracts, docs, marketing kit, evidence.
- Enable **Discussions** (categories in `community-and-reddit.md`), disable sponsor/funding features unless wanted, protect main branch after initial launch (require PR/checks for external contributions), use GitHub pages from `gh-pages` branch or Actions.
- Enable private vulnerability reporting / security advisories for `docs/SECURITY.md`.
- No secrets in repo; `.env` gitignored; double-check with `git status` and `gitleaks` if available.

## 7. Backup & recovery
- Store 2FA backup codes and passwords in a password manager, not in plain text or this repo.
- No shared passwords; each channel has at least two trusted humans with admin access.
- If an account is compromised: change password, revoke sessions, rotate 2FA, post a public notice from remaining channels, do not pay extortion. Do not let the compromised account claim new contracts/addresses.

## 8. Visual kit checklist
- [ ] Avatar: `handmade-token-1024.png`
- [ ] Header: `x-banner-1500x500.png`
- [ ] Pinned image: `og-image-1200x630.png`
- [ ] First posts: `meme-too-smooth-1080.png`, `meme-perfect-cheap-1080.png`, `meme-roadmap-1080.png`
- [ ] Sticker sheet: `sticker-sheet-1275x1650.png`
- [ ] Disclosure page link: `/transparency.html`
- [ ] Verify page link: `/launch.html#verify` (after launch)
