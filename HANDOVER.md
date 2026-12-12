# Handover

> Snapshot for the next session. **Rewrite, don't append** — git history keeps the old versions. Keep it under ~60 lines.

**Last updated:** 2026-12-12 — newsletter automation live; Omarchy post emailed to subscribers.

## State

- `main` is live at https://sakshammjn.dev and matches GitHub. Nothing half-done.
- Home order: About 01 → Experience 02 → Open Source 03 → Projects 04 → Global Exposure 05 → Education 06 → Writing 07 → Contact.

## Recent changes (newest first)

- **Newsletter automation (live)**: `scripts/newsletter.mjs` + `.github/workflows/newsletter.yml` email confirmed Buttondown subscribers when a push adds a post (see ARCHITECTURE "Newsletter"). Key is the `BUTTONDOWN_API_KEY` secret (subscribers read, emails read/write, sending on). Verified end to end on 2026-12-12: check → preview to owner → the Omarchy post was sent to all 4 confirmed subscribers (2 more are unconfirmed). Sends carry `X-Buttondown-Live-Dangerously`; dedupe ignores drafts. Never print subscriber addresses in Action logs (public repo).
- **v1.2 "year end cleaning"** added to `src/data/changelog.ts` (footer shows v1.2): lighter/steadier site + revamped home page with the Writing section. The AI context files are deliberately not in the visitor changelog.
- **Context system**: `AGENTS.md` (rules; Claude Code loads it directly, no `CLAUDE.md`), this file (injected by the session-start hook), `docs/CONTEXT.md` (generated on every commit by `.githooks/pre-commit` → `scripts/gen-context.mjs`; CI check in `.github/workflows/context.yml`), `docs/ARCHITECTURE.md` (replaces the stale `ONBOARDING.md`), Claude Code hooks in `.claude/` (session-start state, Stop → refresh this file, block Co-Authored-By).
- Pre-rendered pages, real 404s, JSON-LD, generated sitemap; pages and post bodies load on demand (VS Code session's work, merged).
- Removed the Achievements section and its data; Education moved up to 06; new **Writing** section (07): featured pull quote from the Omarchy post + 3 latest posts + link to `/blogs`.
- Job ticker rolls over into years from Jan 2027.
- "Last shipped" reads GitHub repos `pushed_at` (the events API had dropped a push); `gh-pages` deploy script and branch removed.

## Decisions (don't undo)

- Lab menu item stays "coming soon" on purpose. Sitemap was left alone by choice, then became generated.
- No visible role line under the hero name — owner declined.
- Contribution grid may lag GitHub by ~1 h (third-party proxy cache). Owner accepted; a "light up today from last push" patch was rejected because it can't match real counts.
- Commits: as `sakshammjn`, no AI co-author, push only when asked.

## Next / ideas (owner deferred)

- **Security headers** (planned as v1.2.1 or next release): `public/_headers` with CSP, frame-ancestors/X-Frame-Options, HSTS, Permissions-Policy. Live site currently sends only nosniff + referrer-policy. CSP must allow Google Fonts, api.github.com, github-contributions-api.jogruber.de, the Buttondown form action and the inline theme/JSON-LD scripts — test every page after.
- Project screenshots or live links (Aspire, Wimpy's List).
- A "Now" line (what I'm learning/building this month).
- First Lab demo (post-quantum key exchange).

## Open questions

- None. (The profile repo's daily Action was deleted on 2026-12-12, so it no longer crowds "last shipped". If it comes back, filter `sakshammjn/sakshammjn` out in `useLastShipped.ts`.)
