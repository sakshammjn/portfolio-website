import { useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { TerminalRun } from '@/data/blogFigures'

/**
 * A terminal that types its commands out, once, the first time it's mostly
 * on screen: each command at a steady typing pace, a short beat, then its
 * output. Framed exactly like CodeBlock (mono label, hairline, copy) so it
 * reads as the same family, with a replay button instead of a second play.
 *
 * The box is sized by an invisible copy of the finished text, so typing never
 * grows it and nothing below moves. The cursor is a still block that moves
 * as it types; no blinking. Screen readers get the full text at once.
 * Reduced motion: the finished text, no typing.
 */

const CHAR_MS = 24
const BEFORE_OUTPUT_MS = 380
const BETWEEN_MS = 650

interface Frame {
  run: number
  chars: number
  output: boolean
  wait: number
}

function framesOf(runs: TerminalRun[]): Frame[] {
  const frames: Frame[] = []
  runs.forEach((r, run) => {
    for (let c = 1; c <= r.cmd.length; c++) {
      frames.push({ run, chars: c, output: false, wait: CHAR_MS })
    }
    if (frames.length) frames[frames.length - 1].wait = BEFORE_OUTPUT_MS
    frames.push({ run, chars: r.cmd.length, output: true, wait: BETWEEN_MS })
  })
  return frames
}

export function TerminalReplay({ runs }: { runs: TerminalRun[] }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const frames = useMemo(() => framesOf(runs), [runs])
  const last = frames.length - 1
  // -1 = not started (an empty prompt), last = finished.
  const [frame, setFrame] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const [copied, setCopied] = useState(false)

  // Start once, when the terminal is mostly in view.
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true)
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  useEffect(() => {
    if (!playing) return
    if (frame >= last) {
      setPlaying(false)
      return
    }
    const wait = frame < 0 ? 250 : frames[frame].wait
    const id = window.setTimeout(() => setFrame((f) => f + 1), wait)
    return () => window.clearTimeout(id)
  }, [playing, frame, last, frames])

  const replay = () => {
    setFrame(-1)
    setPlaying(true)
  }

  const copy = () => {
    navigator.clipboard?.writeText(runs.map((r) => r.cmd).join('\n')).then(
      () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1400)
      },
      () => {},
    )
  }

  const shown = reduced ? last : frame
  const now = shown >= 0 ? frames[shown] : null
  const typing = playing && now !== null && !now.output

  const prompt = <span className="select-none text-accent">$ </span>
  const cursor = <span className="inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] bg-fg/70" />

  const lines = (visible: boolean) =>
    runs.map((r, i) => {
      const reached = visible ? (now ? i <= now.run : false) : true
      if (!reached) return null
      const current = visible && now?.run === i
      const chars = current ? now.chars : r.cmd.length
      const output = visible ? (current ? now.output : true) : true
      return (
        <span key={i} className="block [&:not(:first-child)]:mt-3">
          <span className="block">
            {prompt}
            <span className="text-fg">{r.cmd.slice(0, chars)}</span>
            {current && typing && cursor}
          </span>
          {output &&
            r.out.map((o, j) => (
              <span key={j} className="block text-fg-muted">
                {o}
              </span>
            ))}
        </span>
      )
    })

  const finished = !playing && shown === last
  const idle = !playing && shown < 0

  return (
    // code-skin: recoloured when a reader picks an Omarchy theme (::themes).
    <div ref={ref} className="code-skin my-8 overflow-hidden border border-line">
      <div className="flex items-center justify-between border-b border-line px-4 py-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
          terminal
        </span>
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
          {!reduced && (
            <button
              type="button"
              onClick={replay}
              disabled={playing}
              className="uppercase transition-colors hover:text-accent disabled:pointer-events-none"
            >
              {playing ? 'typing…' : 'replay'}
            </button>
          )}
          {/* uppercase on the buttons themselves: preflight resets
              text-transform on <button>, so they don't inherit it. */}
          <button type="button" onClick={copy} className="uppercase transition-colors hover:text-accent">
            {copied ? 'copied ✓' : 'copy'}
          </button>
        </div>
      </div>

      <pre className="grid p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
        <span className="sr-only">
          {runs.map((r) => `$ ${r.cmd}\n${r.out.join('\n')}`).join('\n\n')}
        </span>
        {/* Sizing ghost: the finished text, invisible, so the box never grows. */}
        <code aria-hidden className="invisible [grid-area:1/1]">
          {lines(false)}
          <span className="mt-3 block">{prompt}</span>
        </code>
        <code aria-hidden className="[grid-area:1/1]">
          {lines(true)}
          {(idle || finished) && (
            <span className={`block ${finished ? 'mt-3' : ''}`}>
              {prompt}
              {cursor}
            </span>
          )}
        </code>
      </pre>
    </div>
  )
}
