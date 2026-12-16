# sakshammjn.dev

My personal site. It reads like a magazine and is patrolled by a small
orange critter.

**Live at [sakshammjn.dev](https://sakshammjn.dev)**

## Things to try

- **Press ⌘K / Ctrl+K.** Most of the site is in there, including the
  critter's calendar.
- **Bother the critter** in the footer. Click it, drag it, throw it. It
  holds a grudge for about seven seconds.
- **Visit on a special day.** It has outfits for 70-odd of them, and from
  December to February it walks through snow.
- **Open DevTools** and type `help`.

Prefer less motion? The site respects that setting, and the critter stands
still.

## Built with

React 19, TypeScript, Vite and Tailwind v4, with Framer Motion for the
moving parts. No router, no state library, no CMS. Every page is
pre-rendered to plain HTML, because it's a portfolio, not a spaceship.

## Run it

Needs Node 22.18 or newer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck, build and pre-render into dist/
```

## Change it

- **Words:** `src/data/content.ts`
- **Blog posts:** `src/data/posts/`
- **Colours and fonts:** `src/styles/index.css`
- **How it all works:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## License

MIT © Saksham Mahajan. Borrow the code, but please write your own jokes.
