import { useEffect, useRef, type RefObject } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Snow over the footer's top hairline: soft flakes drift down at different
 * depths and pile into a low, uneven drift the critter wades through. After
 * the snow in Google's Antigravity.
 *
 * The drift is real: it opens as a dusting, every flake that lands adds a
 * small mound where it fell, and it levels off at a few px so it never gets
 * in the way. The critter disturbs it through `handle`: footprints that fill
 * back in, and the snow it shakes off. Colours are the --snow-* properties in index.css (white on ink,
 * pale ice on paper). One small canvas that only runs while on screen, and
 * not at all for visitors who prefer reduced motion. Footer.tsx mounts it in
 * winter only (isSnowSeason in lib/seasonal).
 */

interface Flake {
  x: number
  y: number
  radius: number
  speed: number // px/s
  alpha: number
  sway: number // px either side of x
  phase: number
}

/** Loose snow thrown up by the critter; it falls back into the drift. */
interface Clump {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

/** What the critter can do to the snow. x is in px from the footer's edge. */
export interface SnowHandle {
  /** Tread a footprint `width` px wide, centred on x. */
  press: (x: number, width: number) => void
  /** Throw off a burst of snow from `above` px over the line. */
  puff: (x: number, above: number) => void
}

const PX_PER_FLAKE = 22 // one flake per this much width…
const MAX_FLAKES = 72 // …up to this many
const FADE_IN = 0.35 // share of the fall spent fading in
const WIND = 5 // px/s, swinging slowly left and right

const STEP = 2 // px between height samples along the drift
const DUSTING = 0.3 // share of the full depth already there at the start
const DEPTH_MIN = 2.5 // px, full depth in the drift's hollows…
const DEPTH_MAX = 7 // …and at its crests
const MOUND = 0.9 // px a landing flake adds at its centre
const MOUND_REACH = 14 // px either side that it spreads over
const TRODDEN = 0.2 // share of the depth left in a fresh footprint
const PUFF = 18 // clumps in a shaken-off burst
const PUFF_GRAVITY = 260 // px/s²

const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo)

/** `near` 0–1: closer flakes are bigger, brighter and faster. */
const makeFlake = (width: number, y: number): Flake => {
  const near = Math.random() ** 1.6 // mostly far ones
  return {
    x: rand(0, width),
    y,
    radius: 0.6 + near * 0.9,
    speed: 11 + near * 15,
    alpha: 0.3 + near * 0.55,
    sway: rand(2, 6),
    phase: rand(0, Math.PI * 2),
  }
}

export function Snowfall({
  handle,
}: {
  handle?: RefObject<SnowHandle | null>
}) {
  const prefersReduced = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (prefersReduced) return
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let clumps: Clump[] = []
    let drift: number[] = [] // snow depth in px, one sample per STEP
    let flakeColor = ''
    let driftFill: CanvasGradient | string = ''
    let raf = 0
    let last = 0

    // The drift's resting shape: three long waves, different on every visit.
    const waves = [310, 127, 53].map((length) => ({
      length: length * rand(0.85, 1.15),
      phase: rand(0, Math.PI * 2),
    }))
    const fullDepth = (x: number) => {
      const [a, b, c] = waves.map((w) =>
        Math.sin((x / w.length) * Math.PI * 2 + w.phase),
      )
      const level = (a * 0.5 + b * 0.3 + c * 0.2 + 1) / 2
      return DEPTH_MIN + (DEPTH_MAX - DEPTH_MIN) * level
    }

    const readColors = () => {
      const css = getComputedStyle(document.documentElement)
      flakeColor = css.getPropertyValue('--snow-flake')
      const fill = ctx.createLinearGradient(0, height - DEPTH_MAX, 0, height)
      fill.addColorStop(0, css.getPropertyValue('--snow-crest'))
      fill.addColorStop(1, css.getPropertyValue('--snow-base'))
      driftFill = fill
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Start mid-snowfall, and keep whatever has already piled up.
      const count = Math.min(MAX_FLAKES, Math.round(width / PX_PER_FLAKE))
      flakes = Array.from({ length: count }, () =>
        makeFlake(width, rand(0, height * 0.9)),
      )
      drift = Array.from(
        { length: Math.ceil(width / STEP) + 1 },
        (_, i) => drift[i] ?? fullDepth(i * STEP) * DUSTING * rand(0.8, 1.2),
      )
      readColors()
    }

    /** A flake lands: raise a soft mound, less and less as the drift fills. */
    const land = (x: number) => {
      const from = Math.max(0, Math.ceil((x - MOUND_REACH) / STEP))
      const to = Math.min(
        drift.length - 1,
        Math.floor((x + MOUND_REACH) / STEP),
      )
      for (let i = from; i <= to; i++) {
        const away = (i * STEP - x) / MOUND_REACH
        const room = Math.max(0, 1 - drift[i] / fullDepth(i * STEP))
        drift[i] += MOUND * (1 - away * away) ** 2 * room
      }
    }

    const press = (x: number, w: number) => {
      const from = Math.max(0, Math.ceil((x - w / 2) / STEP))
      const to = Math.min(drift.length - 1, Math.floor((x + w / 2) / STEP))
      for (let i = from; i <= to; i++) {
        drift[i] = Math.min(drift[i], fullDepth(i * STEP) * TRODDEN)
      }
    }

    const puff = (x: number, above: number) => {
      for (let i = 0; i < PUFF; i++) {
        const side = rand(-1, 1)
        clumps.push({
          x: x + side * 15,
          y: height - above - rand(0, 4),
          vx: side * rand(30, 80),
          vy: rand(-75, -20),
          radius: rand(0.8, 1.7),
        })
      }
    }
    if (handle) handle.current = { press, puff }

    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t
      const wind = Math.sin(t / 7000) * WIND
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = flakeColor
      flakes.forEach((f, i) => {
        f.y += f.speed * dt
        f.x += wind * dt
        f.phase += dt * 0.9
        const x = f.x + Math.sin(f.phase) * f.sway
        const depth = drift[Math.round(x / STEP)] ?? 0
        if (f.y >= height - depth) {
          land(x)
          flakes[i] = makeFlake(width, rand(-20, 0))
          return
        }
        const fadeIn = Math.max(0, Math.min(1, f.y / (height * FADE_IN)))
        ctx.globalAlpha = f.alpha * fadeIn
        ctx.beginPath()
        ctx.arc(x, f.y, f.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      ctx.globalAlpha = 0.95
      clumps = clumps.filter((c) => {
        c.vy += PUFF_GRAVITY * dt
        c.x += c.vx * dt
        c.y += c.vy * dt
        if (c.y >= height - (drift[Math.round(c.x / STEP)] ?? 0)) {
          land(c.x)
          return false
        }
        ctx.beginPath()
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2)
        ctx.fill()
        return true
      })

      ctx.globalAlpha = 1
      ctx.fillStyle = driftFill
      ctx.beginPath()
      ctx.moveTo(0, height)
      drift.forEach((depth, i) => ctx.lineTo(i * STEP, height - depth))
      ctx.lineTo(width, height)
      ctx.fill()

      raf = requestAnimationFrame(tick)
    }

    // Also fires once on observe, which does the first sizing.
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // The theme switch flips a class on <html>; pick up the new colours.
    const themeObserver = new MutationObserver(readColors)
    themeObserver.observe(document.documentElement, {
      attributeFilter: ['class'],
    })

    // Only animate while the strip is in view.
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (!entry.isIntersecting) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    })
    io.observe(canvas)

    return () => {
      if (handle) handle.current = null
      ro.disconnect()
      themeObserver.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [prefersReduced, handle])

  if (prefersReduced) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute bottom-full left-0 h-28 w-full"
    />
  )
}
