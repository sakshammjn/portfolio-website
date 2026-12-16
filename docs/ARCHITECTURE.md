# Architecture

How the site works and why. For *what* exists (routes, sections, files) see the generated `docs/CONTEXT.md`; for rules see `AGENTS.md`. Update this file when you change how something works — not for content edits.

## Hosting & deploy

- Live at **https://sakshammjn.dev**, served by Cloudflare, which builds and deploys **every push to `main`** with `npm run build` → `dist/`. There is no other deploy path (the old `gh-pages` script and branch were removed: those pushes skewed "last shipped" and duplicated the site).
- The domain is hard-coded in `index.html` (canonical, OG/Twitter, JSON-LD), `SITE` in `vite.config.ts`, and `public/robots.txt`. Change all of them together.
- `public/_redirects` deliberately has **no SPA catch-all**: each route has its own HTML file, and unknown paths get `404.html` with a real 404 status.
- **Security headers** come from `dist/_headers`, which `scripts/headers.mjs` writes at the end of every build (there is no `public/_headers`). It sends a Content-Security-Policy, HSTS, `X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy` and a `Permissions-Policy`; Cloudflare itself already adds `nosniff` and `Referrer-Policy`. The CSP allows the inline theme script in `index.html` by its SHA-256 hash, recomputed from the built pages each build, so editing that script needs no manual step. **A new outside host** (font, API, embed, form target) must be added to the CSP in `scripts/headers.mjs`, or browsers block it silently.

## A request, start to finish

1. **Build time** (`npm run build` = `tsc -b && vite build && node scripts/prerender.mjs && node scripts/headers.mjs`):
   - `vite.config.ts` plugin **`generate-rss`** emits `rss.xml` from `blogPosts`.
   - Plugin **`route-heads`** copies the built `index.html` per route (`projects.html`, `blogs.html`, `blogs/<slug>.html`, `changelog.html`), swapping in each page's title, description, canonical, OG/Twitter tags and JSON-LD; it also emits `404.html` (noindex) and `sitemap.xml` from the same `routeHeads` list. Blog posts are added automatically; a new non-post route must be added to `routeHeads` by hand.
   - **`scripts/prerender.mjs`** loads `src/entry-server.tsx` through Vite's SSR loader and renders every route (`/`, `/projects`, `/blogs`, `/changelog`, each post) with `renderToString` into that page's `<div id="root">`, so crawlers and link previews get real text. A page that throws is skipped with a warning and ships empty — check the build log.
   - **`scripts/headers.mjs`** hashes the inline scripts in the built pages and writes `dist/_headers` (see Hosting & deploy).
2. **In the browser**: `src/main.tsx` calls `resolveRoute(location.pathname)` from **`src/routes.tsx`** — the single router, shared with the pre-render so both always agree — then `createRoot(...).render()` replaces the pre-rendered markup (no hydration; browser-only effects like the clock and theme just run normally).
   - Each page is a dynamic `import()` (`App`, `pages/ProjectsList`, `pages/BlogList`, `pages/BlogPost`, `pages/Changelog`), so the home page never downloads the blog reader.
   - Post bodies are `src/data/posts/<slug>.md`, loaded via `import.meta.glob` — one small chunk per post.
   - If a chunk fails to load (e.g. a tab open across a deploy), `main.tsx` reloads once; a sessionStorage flag prevents loops.

## Adding things

- **A blog post**: an entry in `blogPosts` (`src/data/content.ts`, newest first; set `published`, which also makes the footer critter carry a newspaper for 30 days, `lib/newPost.ts`) + `src/data/posts/<slug>.md`. Route, sitemap, RSS, per-page head and pre-render pick it up. Optional share card: `ogImage: '/og/<slug>.png'` (1200×630 in `public/`). Home chapter 07 (`Writing.tsx`) shows only two posts: the pull quote from `FEATURED_SLUG` and the newest other post; the rest are reached through its "See all writing" row.
- **A project**: an entry in `projects` (`src/data/content.ts`; order = display order) with a `category`. Categories: `'Featured' | 'Omarchy plugin' | 'Machine learning' | 'Small build' | 'Web'`. Only `'Featured'` ones appear in home chapter 04 (keep it to the best two — they sit side by side from `md` up, stacked below); every project is listed on `/projects`. Both render the shared `src/components/ui/ProjectRow.tsx`, so a row change shows in both places. Categories are plain labels on /projects — deliberately no filter or grouping UI. The /projects JSON-LD list and the home "NN projects so far" count follow automatically.
- **"See all" rows**: a home chapter that continues on its own page ends with `src/components/ui/SeeAllRow.tsx` (ember count + large "See all … →", whole row a link). Projects → `/projects` and Writing → `/blogs` share it, so change it once for both.
- **A new page** (like `/projects`): a component in `src/pages/`, a branch in `resolveRoute` (`src/routes.tsx`), an entry in `pages` in `scripts/prerender.mjs`, and a `routeHeads` entry in `vite.config.ts` (head tags + sitemap). Link it from the Brand menu / ⌘K palette if visitors should find it, and add it to the routes table in `scripts/gen-context.mjs`.
- **Interactive figures in a post**: a line `::name args` in the Markdown renders a component from the registry in `src/components/blog/Embed.tsx`; their words/data live in `src/data/blogFigures.ts`. The Markdown renderer is the tiny, dependency-free `src/lib/markdown.tsx`.
- **A home-page section**: a component in `src/components/sections/` wrapping `<Chapter id index label lede>`, mounted in `<main>` in `src/App.tsx`; then renumber following chapters and update the lists in `CommandPalette.tsx` and `PeekABoo.tsx`.
- **A release note**: top of `src/data/changelog.ts` (rendered at `/changelog`, version shown in the footer).

## Newsletter (new post → email)

Subscribers sign up through the Buttondown form under each post (`Subscribe.tsx`, endpoint in `newsletter` in `content.ts`). Buttondown never emails on its own (its RSS-to-email is a paid add-on), so `.github/workflows/newsletter.yml` does it: on a push to `main` that touches `content.ts` or `src/data/posts/`, `scripts/newsletter.mjs` diffs `blogPosts` against the previous commit, waits until each new post's URL returns 200 on the live site, then creates a Buttondown email ("New post: <title>", blurb, link) with status `about_to_send`. It skips any post whose subject was already emailed, so re-runs never double-send. Needs the `BUTTONDOWN_API_KEY` repo secret. Manual runs (Actions tab): `check` (key + subscriber counts, no addresses), `draft`, `send` for a given slug.

## Styling

- Tailwind **v4, CSS-first**: no `tailwind.config.js`. Tokens live in the `@theme` block of `src/styles/index.css` (`ink`, `surface`, `fg`, `fg-muted`, `fg-faint`, `line`, `accent` #ff6a3d, `accent-soft`; fonts `sans` Inter, `mono` JetBrains Mono, `hero` Clash Display, `scrawl` Permanent Marker).
- **Themes**: `html.dark` (default) / `html.light` reassign the same tokens, so every utility follows. An inline script in `index.html` sets the class before first paint from `localStorage.theme` (dark unless the visitor chose light — the OS setting is ignored on purpose). The visitor switches it from the ⌘K palette (`CommandPalette.tsx`), with a View Transitions diagonal wipe.
- Clash Display and Permanent Marker are self-hosted in `public/fonts` (a CDN copy fell back badly in Safari); Inter/JetBrains Mono come from Google Fonts.

## Live data (all client-side, all fail quietly)

| Piece | Source | Cache | Notes |
|---|---|---|---|
| "Last shipped" (`useLastShipped.ts`) | GitHub REST `users/<u>/repos?sort=pushed` → `pushed_at` | sessionStorage 10 min | Not the events API — it silently drops pushes. Any branch push counts. |
| Contribution grid (`ContribGraph.tsx`) | `github-contributions-api.jogruber.de` proxy | sessionStorage 30 min | The proxy caches ~1 h, so today's commits can show late. GitHub's own calendar can't be fetched from the browser. |
| Job ticker (`WorkDuration.tsx`) | `since` date | — | Counted on IST wall-clock; rolls into years (`1y 0mo …`). |
| Local time (`LocalTime.tsx`) | visitor clock | — | Collapses to "for both of us" when the visitor is in IST. |

## Personality layer (part of the brand — keep it working)

Once-per-session splash (`LoadingSplash`), the pixel critter (`FooterWalker`, `PeekABoo`, `ThemeWipeChaser`; seasonal outfits in `lib/seasonal.ts` + `effects/wardrobe.tsx`), December–February snow that piles up on the footer line (`Snowfall`, canvas, gated by `isSnowSeason` in `lib/seasonal.ts`, `?snow` or ⌘K → critter calendar → "snow season" to see it any time; `--snow-*` colours in `index.css`; the critter disturbs it through the `SnowHandle` ref that `Footer` passes to both), click sparks, tab-title tease, DevTools console greeting (`lib/consoleGreeting.ts`), ⌘K palette. All honour reduced motion.

## Gotchas

- **Screenshots**: the splash covers the page in headless Chrome — use `--force-prefers-reduced-motion`. A `#hash` URL doesn't scroll in headless (applied before React renders); scroll via script/CDP instead.
- **Chapter numbers are manual** — see "Adding things".
- `noUnusedLocals` is on: removing a usage without its import fails the build.
- `npm install` sets `core.hooksPath` to `.githooks` (the pre-commit hook that regenerates `docs/CONTEXT.md`). The generator needs Node ≥ 22.18 (it reads `.ts` files with built-in type stripping).
