# Handover

> Snapshot for the next session. **Rewrite, don't append** — git history keeps the old versions. Keep it under ~60 lines.

**Last updated:** 2026-12-16 — security headers (CSP, HSTS and more) generated at build time; earlier today: the critter's newspaper for new posts, footer snow and the critter reacting to it, a Windows fix for the context generator, a shorter README.

## State

- `main` is live at https://sakshammjn.dev and matches GitHub. Nothing half-done.
- Home order: About 01 → Experience 02 → Open Source 03 → Projects 04 → Education 05 → Global Exposure 06 → Writing 07 → Contact.

## Recent changes (newest first)

- **Security headers**: `scripts/headers.mjs` runs last in `npm run build` and writes `dist/_headers` for Cloudflare: CSP (inline theme script allowed by SHA-256 hash, recomputed each build; outside hosts = Google Fonts, api.github.com, jogruber contributions proxy, api.dictionaryapi.dev, buttondown.com form, Cloudflare Web Analytics — injected by Cloudflare for real browsers only, so a curl or source check misses it), HSTS 1 year + includeSubDomains (no preload), X-Frame-Options DENY, COOP same-origin, Permissions-Policy. Tested with a local server that applies `_headers`: all 9 pages + 404 load in headless Chrome with 0 CSP errors; a deliberately broken policy produced 5 errors, so the check is real. Not tested by hand: the dictionary "define" lookup and a newsletter signup — try both after deploy. Live since 2026-12-16: securityheaders.com went from D to A+. No changelog entry yet, on purpose: it waits for the next version bump (see Next).
- **Footer snowfall**: new `src/components/effects/Snowfall.tsx`, mounted in `Footer.tsx` in front of the critter so its feet sink in (every page except the 404). Modelled, at the owner's request, on Antigravity's seasonal snow: soft round flakes at different depths pile into a low, uneven drift — a dusting at first, levelling off at 2.5–7px after a couple of minutes; resets on page load. Tuning constants at the top of the file; colours are `--snow-*` in `index.css` (white on dark, pale ice on light). `FooterWalker` now clips the sleeping critter's feet at the line. Runs 1 December to end of February by the visitor's date (owner's choice; `isSnowSeason` in `lib/seasonal.ts`); `?snow` or the "snow season" row at the top of the ⌘K critter calendar (event `critter-snow`, handled in `Footer.tsx`) turns it on out of season. `Footer` owns the snowing state and passes it to `FooterWalker`. One line in the v1.2 changelog entry.
- **Critter delivers new posts**: for 30 days after the newest post's `published` date (`src/lib/newPost.ts`) it carries a newspaper (`newspaper` in `wardrobe.tsx`, plus a nightcap version late at night) and the hover sign gives the title. The paper is a link to the post (laid over it, beside the critter's button); clicking the critter itself still spooks it. Special days win over it. Automatic for future posts as long as `published` is set; `?new-post` previews it. Not in the changelog.
- **Critter reacts to the snow**: footprints that fill back in, snow settling on its head, shoulders and ears while it naps (`snowedOn` on `Critter`, drawn under any hat), and a shake that throws it off before it bolts (`shake` mode in `FooterWalker`). `Footer` holds a `SnowHandle` ref (`press`, `puff`) that `Snowfall` fills in and `FooterWalker` calls; it is empty when it is not snowing, so the critter behaves as before. Covered by the existing v1.2 snow line in the changelog.
- **README rewritten**: short and witty, for visitors to the repo; technical detail stays in `docs/`. Owner reviewed the wording — keep it short.
- **Context generator fixed on Windows**: `scripts/gen-context.mjs` built paths with backslashes there, so the pre-commit hook dropped the `src/data/` section from `docs/CONTEXT.md` and the CI check failed. It now uses forward slashes on every OS.
- **Tasks for Omarchy** added to `projects` in `content.ts`, after Ports (Omarchy plugin group): Google Tasks bar panel, repo `sakshammjn/omarchy-tasks`. /projects now lists 8; home unchanged (not Featured). The GitHub profile README cards (other repo) do not include it — owner's call.
- **/projects page + featured-only home chapter** (live): `Project.category` (`'Featured' | 'Omarchy plugin' | 'Machine learning' | 'Small build' | 'Web'`; this site is `Web`, not `Small build`, by owner's choice) replaces `featured`; 7 projects at the time (8 now) in `content.ts`. Shared row `src/components/ui/ProjectRow.tsx` (`showCategory` label, `headingLevel` h2/h3). Home chapter 04 shows only `Featured` (Aspire, Learnova) side by side (2 columns from `md`, hairline between, stacked on mobile). Projects and Writing both end with the shared `src/components/ui/SeeAllRow.tsx`: ember count + large "See all projects/writing →", whole row a link. Writing shows the featured quote + 1 latest post (was quote + 3). New `src/pages/ProjectsList.tsx` lists them all, wired into `routes.tsx`, `prerender.mjs`, `vite.config.ts` route heads (title, description, JSON-LD, sitemap), Brand menu (Home, Projects, Blogs, Lab), ⌘K "all projects", `gen-context.mjs`, `_redirects` comment. One extra bullet on the v1.2 changelog entry.
- **GitHub profile README** (other repo, `sakshammjn/sakshammjn`, pushed 2026-12-12): project cards are now Aspire, Learnova, Translator, Ports (Phishing and Wimpy's List removed). Cards are generated by `scripts/art.mjs` in that repo (`node scripts/art.mjs`); its daily build workflow was deleted. If the site's featured projects change, the owner may want those cards changed too.
- **Newsletter automation (live)**: `scripts/newsletter.mjs` + `.github/workflows/newsletter.yml` email confirmed Buttondown subscribers when a push adds a post (see ARCHITECTURE "Newsletter"). Key is the `BUTTONDOWN_API_KEY` secret. Verified end to end on 2026-12-12 (the Omarchy post went to all 4 confirmed subscribers). Sends carry `X-Buttondown-Live-Dangerously`; dedupe ignores drafts. Never print subscriber addresses in Action logs (public repo).
- **v1.2 "year end cleaning"** in `src/data/changelog.ts` (footer shows v1.2): lighter/steadier site, revamped home with Writing, and now the /projects split. The AI context files are deliberately not in the visitor changelog.
- **Context system**: `AGENTS.md` (rules; no `CLAUDE.md`), this file (session-start hook), `docs/CONTEXT.md` (generated by `.githooks/pre-commit` → `scripts/gen-context.mjs`; CI check in `.github/workflows/context.yml`), `docs/ARCHITECTURE.md`, Claude Code hooks in `.claude/`.
- Pre-rendered pages, real 404s, JSON-LD, generated sitemap; pages and post bodies load on demand.
- Achievements section removed; Education is 05, Global Exposure 06 (swapped 2026-12-12); **Writing** (07): pull quote + 1 latest post (2 posts total on home) + "See all writing" row to `/blogs`.

## Decisions (don't undo)

- CSP is **generated**, not a fixed `public/_headers`, so the theme-script hash can't go stale. New outside hosts go in `scripts/headers.mjs`.
- Project categories are **tags, not filters** — no filter, dropdown or grouping UI on /projects, on purpose. One honest list.
- Home Projects shows **only `category: 'Featured'`** (the best two); everything else lives on /projects.
- The /projects change went into the **existing v1.2** changelog entry by choice — not a v1.3.
- Lab menu item stays "coming soon" on purpose.
- No visible role line under the hero name — owner declined.
- Contribution grid may lag GitHub by ~1 h (proxy cache). Owner accepted; a "light up today from last push" patch was rejected.
- Commits: as `sakshammjn`, no AI co-author, push only when asked.

## Next / ideas (owner deferred)

- **Pending changelog line — add it at the next version bump (v1.3), not before.** When the next release is cut in `src/data/changelog.ts`, include this note in it: `'safer under the hood — an A+ on securityheaders.com'`. Owner decided 2026-12-16 not to give it a release of its own, since visitors can't see it. Remove this bullet once it's in.
- Aspire demo/screen recording link when available.
- A "Now" line (what I'm learning/building this month).
- First Lab demo (post-quantum key exchange).

## Open questions

- None. (The profile repo's daily Action was deleted on 2026-12-12, so it no longer crowds "last shipped". If it comes back, filter `sakshammjn/sakshammjn` out in `useLastShipped.ts`.)
