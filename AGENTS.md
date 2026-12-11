# AGENTS.md — rules for any AI working in this repo

Saksham Mahajan's personal site, **https://sakshammjn.dev** — React 19 + TypeScript + Vite + Tailwind v4, pre-rendered static pages, no backend.

## Read first (in this order, stop when you have enough)

1. **`HANDOVER.md`** — where things stand: in progress, recent decisions, next steps.
2. **`docs/CONTEXT.md`** — generated map: routes, home sections + numbers, posts, every file in one line. **Read this instead of scanning `src/`.**
3. **`docs/ARCHITECTURE.md`** — how it works and why (build, routing, styling, gotchas). Only when touching structure.

## Git & deploy — hard rules

- **Pushing to `main` deploys to production** (Cloudflare builds every push). Never push unless the owner asks in this conversation. Never force-push `main`.
- **Don't commit unless asked.** When asked, group changes into logical commits; subjects are short, lowercase, imperative-ish, like the existing log (`add writing section to home page`).
- **No `Co-Authored-By` or any AI attribution** in commits or PRs. Commit as the configured user (`sakshammjn`). A hook rejects commits that include it.
- **Other sessions work here at the same time** (VS Code, herdr panes, other machines). Before editing, check `git status`. Never revert, reformat or commit changes you didn't make; if a file mixes yours and theirs, stage only your hunks.
- Don't run `npm run format` across the repo — it rewrites other people's in-progress files.

## Verify before saying "done"

`npx tsc -b` → `npm run lint` → `npm run build` (build also pre-renders every page; a page that throws ships empty with a warning — read the output). For visual changes, look at it: headless Chrome with `--force-prefers-reduced-motion` (skips the splash), desktop 1440 wide and mobile 390 wide, dark and light theme.

## Design rules (brutalist-editorial — keep it)

- Home page = numbered chapters: `<Chapter index="NN" label=… lede=…>` header, then rows divided by hairlines (`border-t border-line`). No cards, shadows, rounded "pills", gradients or timeline spines.
- One accent: ember `accent` (#ff6a3d), used sparingly — braces, hovers, one key word or number. Mono uppercase micro-labels with wide tracking; Clash Display (`font-hero`) for headings.
- Only theme tokens (`ink`, `surface`, `fg`, `fg-muted`, `fg-faint`, `line`, `accent`) — never raw colours — so dark and light both work.
- Every animation respects `prefers-reduced-motion` and animates transform/opacity only.
- Copy voice: dry, first-person, specific numbers over adjectives. Short ledes ("Where the foundation was laid.").
- Chapter numbers are hard-coded per section; if you add/remove/reorder a section, renumber the files and update `CommandPalette.tsx` and `PeekABoo.tsx`.

## Code conventions

- Content lives in `src/data/content.ts` (site copy), `src/data/posts/<slug>.md` (post bodies), `src/data/changelog.ts`, `src/data/blogFigures.ts`. Components render data; to change what the site *says*, edit data.
- Prettier style: no semicolons, single quotes, trailing commas, 80 cols. `@/` import alias. Named exports (only `App` is default). One component per file.
- Each component starts with a doc comment explaining intent (the *why*) — the generator lifts its first sentence into `docs/CONTEXT.md`, so make that sentence a real summary.
- No new dependencies without asking. No router/state/fetch libraries — the site is deliberately dependency-light.
- Accessibility floor: semantic landmarks, `aria-label` on sections, `aria-hidden` on ornaments, sr-only text for decorative type, focus-visible rings. Don't regress.

## Keeping the context files current

| File | Who updates it | When |
|---|---|---|
| `docs/CONTEXT.md` | **The pre-commit hook** (`scripts/gen-context.mjs`) | Every commit, automatically. **Never edit by hand.** If it looks wrong, fix the generator. |
| `HANDOVER.md` | You | Whenever you change code: rewrite it (don't append) before you finish. A Stop hook reminds Claude Code. |
| `docs/ARCHITECTURE.md` | You | When you change how something works (build, routing, styling system, data flow). |
| `AGENTS.md` (this file) | Only when the owner states a new rule | Never on your own initiative. |

Claude Code loads this file by itself (v2.1.277+; there is deliberately no `CLAUDE.md` — adding one would stop `AGENTS.md` loading) and gets `HANDOVER.md` from the session-start hook. Other tools: read this file, then `HANDOVER.md`.
