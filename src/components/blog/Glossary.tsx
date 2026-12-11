import { useRef, useState, type KeyboardEvent } from 'react'
import type { GlossaryTerm } from '@/data/blogFigures'

/**
 * A glossary read like a launcher: every term in a quiet list on the left,
 * the selected one's meaning set large on the right, the way a keyboard
 * launcher or fzf previews whatever you're on. One term is always selected (the
 * first, to start), so there's never an empty box to click open; hover,
 * tap, or the arrow keys move through the rest, and running the pointer down
 * the list reads the whole thing in a few seconds.
 *
 * It's the ARIA tabs pattern: the terms are tabs (roving tabindex, arrows,
 * Home/End, automatic activation) and the meaning is their panel. Every
 * meaning sits in the same grid cell, so the panel is as tall as the longest
 * one and switching never nudges the page. On phones the list becomes a
 * wrapping row of terms above the meaning. Only opacity changes.
 */
export function Glossary({
  terms,
  label = 'what i understand now',
}: {
  terms: GlossaryTerm[]
  label?: string
}) {
  const [index, setIndex] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const n = terms.length
  if (!n) return null

  const go = (i: number) => {
    const next = (i + n) % n
    setIndex(next)
    tabs.current[next]?.focus()
  }

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === 'ArrowDown' || e.key === 'ArrowRight'
        ? index + 1
        : e.key === 'ArrowUp' || e.key === 'ArrowLeft'
          ? index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null
    if (to === null) return
    e.preventDefault()
    go(to)
  }

  return (
    <figure className="my-12 border-y border-line py-8">
      <div className="flex items-baseline justify-between gap-4">
        <figcaption className="font-mono text-[11px] lowercase tracking-[0.2em] text-fg-faint">
          {label}
        </figcaption>
        <span aria-hidden className="font-mono text-[11px] tabular-nums tracking-[0.15em] text-fg-faint">
          {index + 1}/{n}
        </span>
      </div>

      <div className="mt-6 grid gap-7 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-0">
        <div
          role="tablist"
          aria-label="Terms"
          aria-orientation="vertical"
          onKeyDown={onKey}
          className="flex flex-wrap gap-x-4 gap-y-2 sm:flex-col sm:gap-0 sm:border-r sm:border-line sm:pr-6"
        >
          {terms.map((t, i) => {
            const on = i === index
            return (
              <button
                key={t.term}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`glossary-tab-${i}`}
                aria-selected={on}
                aria-controls="glossary-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setIndex(i)}
                onMouseEnter={() => setIndex(i)}
                onFocus={() => setIndex(i)}
                className={`group flex items-baseline gap-2 text-left font-mono text-[13px] tracking-wide transition-colors sm:py-1.5 ${
                  on ? 'text-accent sm:text-fg' : 'text-fg-faint hover:text-fg-muted'
                }`}
              >
                <span
                  aria-hidden
                  className={`hidden w-3 shrink-0 text-accent transition-opacity sm:inline ${
                    on ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  ›
                </span>
                {t.term}
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          id="glossary-panel"
          aria-labelledby={`glossary-tab-${index}`}
          className="grid sm:pl-8"
        >
          {terms.map((t, i) => {
            const on = i === index
            return (
              <div
                key={t.term}
                aria-hidden={!on}
                className={`[grid-area:1/1] transition-opacity duration-200 motion-reduce:transition-none ${
                  on ? 'opacity-100' : 'pointer-events-none select-none opacity-0'
                }`}
              >
                <p className="font-hero text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                  {t.term}
                </p>
                <p className="mt-3 text-lg leading-relaxed text-fg/85 first-letter:uppercase">
                  {t.meaning}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </figure>
  )
}
