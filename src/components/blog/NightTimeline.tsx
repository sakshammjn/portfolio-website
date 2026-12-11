import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, type KeyboardEvent } from 'react'
import type { TimelineStop } from '@/data/blogFigures'

/**
 * A night at a glance: every stop on one hairline, evenly spaced (the times
 * bunch up after midnight, so true-to-scale would pile them on top of each
 * other). Plain stops are faint dots, failed attempts are hollow rings with
 * their attempt numbers under them, and the one moment that worked gets the
 * ember. A readout above names the selected stop; step through it with the
 * ‹ › buttons, the arrow keys, or by hovering or tapping a stop. A stop
 * with an `href` shows its text as a link (styled like the prose's links).
 *
 * The only motion is the hairline drawing itself in as the figure scrolls
 * into view (scroll-scrubbed, so it's reversible; transform-only). Reduced
 * motion: the line is simply there.
 */
export function NightTimeline({
  stops,
  label = 'the night, roughly',
}: {
  stops: TimelineStop[]
  label?: string
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const dots = useRef<(HTMLButtonElement | null)[]>([])
  const [index, setIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'center 0.6'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  const n = stops.length
  if (!n) return null
  const stop = stops[index]
  const left = (i: number) => (n === 1 ? 50 : (i / (n - 1)) * 100)

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(n - 1, i))
    setIndex(next)
    if (focus) dots.current[next]?.focus()
  }

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === 'ArrowRight'
        ? index + 1
        : e.key === 'ArrowLeft'
          ? index - 1
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? n - 1
              : null
    if (to === null) return
    e.preventDefault()
    go(to, true)
  }

  const step =
    'px-1.5 py-1 text-fg-muted transition-colors hover:text-accent disabled:pointer-events-none disabled:opacity-30'

  return (
    <figure ref={ref} className="my-12 border-y border-line py-8">
      <div className="flex items-baseline justify-between gap-4">
        <figcaption className="font-mono text-[11px] lowercase tracking-[0.2em] text-fg-faint">
          {label}
        </figcaption>
        <div className="flex items-center font-mono text-[11px] tracking-[0.15em]">
          <button
            type="button"
            className={step}
            onClick={() => go(index - 1)}
            disabled={index === 0}
            aria-label="Previous stop"
          >
            ‹
          </button>
          <span aria-hidden className="min-w-[3.5ch] text-center tabular-nums text-fg-faint">
            {index + 1}/{n}
          </span>
          <button
            type="button"
            className={step}
            onClick={() => go(index + 1)}
            disabled={index === n - 1}
            aria-label="Next stop"
          >
            ›
          </button>
        </div>
      </div>

      {/* Readout. A fixed minimum height so stepping never nudges the page. */}
      <p className="mt-5 flex min-h-[5.5rem] flex-col gap-1 sm:min-h-[3rem] sm:flex-row sm:items-baseline sm:gap-x-5">
        <span
          className={`shrink-0 font-hero text-3xl font-bold tracking-tight sm:text-4xl ${
            stop.kind === 'win' ? 'text-accent' : 'text-fg'
          }`}
        >
          {stop.time}
        </span>
        {stop.href ? (
          <a
            href={stop.href}
            target="_blank"
            rel="noreferrer noopener"
            className="text-lg leading-snug text-fg underline decoration-accent decoration-1 underline-offset-2 transition-colors hover:text-accent"
          >
            {stop.text}
            <span aria-hidden> ↗</span>
          </a>
        ) : (
          <span className="text-lg leading-snug text-fg/85">{stop.text}</span>
        )}
      </p>

      {/* The strip: hairline, then one button per stop. */}
      <div
        role="group"
        aria-label="Stops through the night"
        className="relative mx-2 mt-6 h-14 sm:mx-3"
        onKeyDown={onKey}
      >
        <span aria-hidden className="absolute inset-x-0 top-4 h-px bg-line" />
        {reduced ? (
          <span aria-hidden className="absolute inset-x-0 top-4 h-px bg-fg-faint" />
        ) : (
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-4 h-px origin-left bg-fg-faint"
            style={{ scaleX: lineScale }}
          />
        )}

        {stops.map((s, i) => {
          const on = i === index
          const dot =
            s.kind === 'win'
              ? 'h-3 w-3 bg-accent'
              : s.kind === 'fail'
                ? 'h-2.5 w-2.5 border border-fg-muted bg-ink'
                : 'h-1.5 w-1.5 bg-fg-faint'
          return (
            <button
              key={i}
              ref={(el) => {
                dots.current[i] = el
              }}
              type="button"
              tabIndex={on ? 0 : -1}
              aria-label={`${s.time}: ${s.text}`}
              aria-current={on ? 'step' : undefined}
              onClick={() => go(i)}
              onMouseEnter={() => setIndex(i)}
              onFocus={() => setIndex(i)}
              className="group absolute top-0 flex h-full -translate-x-1/2 flex-col items-center outline-none"
              style={{ left: `${left(i)}%`, width: `${100 / n}%` }}
            >
              <span className="flex h-8 items-center">
                <span
                  className={`block rounded-full transition-transform duration-200 group-hover:scale-125 ${dot} ${
                    on ? 'outline outline-1 outline-offset-[3px] outline-fg' : ''
                  } group-focus-visible:outline group-focus-visible:outline-1 group-focus-visible:outline-offset-[3px] group-focus-visible:outline-accent`}
                />
              </span>
              {s.tag && (
                <span
                  aria-hidden
                  className={`font-mono text-[10px] tabular-nums transition-colors ${
                    on ? 'text-fg' : 'text-fg-faint'
                  }`}
                >
                  {s.tag}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div
        aria-hidden
        className="mt-1 flex justify-between font-mono text-[10px] lowercase tracking-[0.15em] text-fg-faint"
      >
        <span>{stops[0].time}</span>
        <span className="hidden sm:inline">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full border border-fg-muted align-middle" />
          failed attempts
        </span>
        <span>{stops[n - 1].time}</span>
      </div>
    </figure>
  )
}
