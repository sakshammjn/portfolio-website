import { useEffect, useState } from 'react'
import { omarchyThemes, type OmarchyTheme } from '@/data/blogFigures'
import { CodeBlock } from '@/components/blog/CodeBlock'

/**
 * "Re-theme this post." Omarchy swaps the whole desktop's colours with one
 * shortcut (Super + Ctrl + T); this does the same to the post. Pick a theme
 * and every terminal and code block on the page, plus the Omarchy half of
 * `::desktops`, switches to it at once; "this site" puts the site's own
 * look back. A small terminal sits right here so the change shows without
 * scrolling. It runs Omarchy's own theme scripts (omacom/omarchy bin/,
 * read 9 Dec 2026): with nothing picked, `omarchy-theme-set` with no
 * argument and the usage line it really prints; with a theme picked, the
 * command that sets it, then `omarchy-theme-current` printing its name.
 * A successful set prints nothing, so no output is shown for it.
 *
 * The palette is written to <html> as --om-* properties with
 * data-omarchy-theme; `.code-skin` elements remap the site's colour tokens
 * to it (styles/index.css), so nothing else needs to know. It's undone when
 * the post unmounts, and never saved: the next visit starts on the site's
 * colours.
 *
 *   ::themes
 */

const PROPS = ['ink', 'surface', 'line', 'fg', 'accent', 'soft'] as const

function apply(theme: OmarchyTheme | null) {
  const root = document.documentElement
  if (!theme) {
    delete root.dataset.omarchyTheme
    PROPS.forEach((p) => root.style.removeProperty(`--om-${p}`))
    return
  }
  PROPS.forEach((p) => root.style.setProperty(`--om-${p}`, theme[p]))
  root.dataset.omarchyTheme = theme.key
}

/** Four stripes: background, text, keyword, string. */
function Swatch({ colors }: { colors: string[] }) {
  return (
    <span aria-hidden className="flex h-3.5 w-7 shrink-0 overflow-hidden rounded-[2px] border border-line">
      {colors.map((c, i) => (
        <span key={i} className="h-full flex-1" style={{ background: c }} />
      ))}
    </span>
  )
}

export function ThemePicker() {
  const [key, setKey] = useState<string | null>(null)
  const theme = omarchyThemes.find((t) => t.key === key) ?? null

  useEffect(() => apply(theme), [theme])
  useEffect(() => () => apply(null), [])

  const sample = theme
    ? `$ omarchy-theme-set "${theme.name}"\n$ omarchy-theme-current\n${theme.name}`
    : '$ omarchy-theme-set\nUsage: omarchy-theme-set <theme-name>'

  const chip = (on: boolean) =>
    `flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[11px] lowercase tracking-[0.12em] transition-colors ${
      on ? 'border-fg/50 text-fg' : 'border-line text-fg-faint hover:border-fg/25 hover:text-fg-muted'
    }`

  return (
    <figure className="my-12 border-y border-line py-8">
      <div className="flex items-baseline justify-between gap-4">
        <figcaption className="font-mono text-[11px] lowercase tracking-[0.2em] text-fg-faint">
          the look · super + ctrl + t
        </figcaption>
        <span className="hidden font-mono text-[11px] lowercase tracking-[0.15em] text-fg-faint sm:inline">
          every code block on this page follows
        </span>
      </div>

      <div role="group" aria-label="Theme for this post's code" className="mt-5 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!theme} onClick={() => setKey(null)} className={chip(!theme)}>
          <Swatch
            colors={[
              'var(--color-ink)',
              'var(--color-fg)',
              'var(--color-accent)',
              'var(--color-accent-soft)',
            ]}
          />
          this site
        </button>
        {omarchyThemes.map((t) => (
          <button
            key={t.key}
            type="button"
            aria-pressed={key === t.key}
            onClick={() => setKey(t.key)}
            className={chip(key === t.key)}
          >
            <Swatch colors={[t.ink, t.fg, t.accent, t.soft]} />
            {t.name}
          </button>
        ))}
      </div>

      {/* CodeBlock carries its own my-8; tighten it inside the figure. */}
      <div className="[&>div]:mb-0 [&>div]:mt-6">
        <CodeBlock code={sample} lang="terminal" />
      </div>

      <p className="sr-only" aria-live="polite">
        {theme ? `Code on this page now uses ${theme.name}.` : "Code on this page uses the site's colours."}
      </p>
    </figure>
  )
}
