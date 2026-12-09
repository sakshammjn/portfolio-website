import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

/**
 * "Same laptop. Completely different computer." One laptop screen, split by
 * a divider the reader drags: Windows on the left (overlapping windows, one
 * half-lost behind another, a taskbar along the bottom), Omarchy on the
 * right (a thin top bar with numbered workspaces, windows tiled edge to
 * edge, the focused terminal outlined, with a fresh prompt: this is the
 * installed system, so none of the installer's debugging belongs here).
 * Both are abstract drawings in divs, with no logos or real screenshots.
 *
 * The Omarchy half is a `.code-skin`, so it takes on whichever theme the
 * reader picks further down (`::themes`); until then it keeps the site's
 * dark palette (`.om-screen`), whatever the site theme, because a light
 * Omarchy would undersell it.
 *
 * Drag anywhere on the screen, or focus the handle and use the arrow keys
 * (it's a real slider). touch-action: pan-y keeps vertical page scrolling
 * working on phones. Nothing animates on its own.
 */

const clamp = (n: number) => Math.max(0, Math.min(100, n))

function WindowsScreen() {
  const win = 'absolute overflow-hidden rounded-[5px] bg-[#f4f4f5] shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
  const bar = 'flex h-[11%] items-center justify-end gap-[6%] bg-[#e4e4e7] px-[4%] text-[8px] leading-none text-[#52525b]'
  const lines = (widths: number[]) =>
    widths.map((w, i) => (
      <span key={i} className="mt-[4%] block h-[5%] rounded-sm bg-[#d4d4d8]" style={{ width: `${w}%` }} />
    ))
  return (
    <div className="absolute inset-0 bg-[linear-gradient(140deg,#1d2a40_0%,#3b5378_55%,#6f87ad_100%)]">
      {/* The one half-lost behind the others. */}
      <div className={`${win} left-[54%] top-[9%] h-[40%] w-[38%]`}>
        <div className={bar}>— ▢ ✕</div>
        <div className="px-[6%]">{lines([60, 75, 40])}</div>
      </div>
      <div className={`${win} left-[6%] top-[11%] h-[50%] w-[50%]`}>
        <div className={bar}>— ▢ ✕</div>
        <div className="px-[5%]">{lines([70, 55, 80, 45])}</div>
      </div>
      <div className={`${win} left-[27%] top-[28%] h-[50%] w-[50%]`}>
        <div className={bar}>— ▢ ✕</div>
        <div className="mx-[5%] mt-[4%] h-[9%] rounded-full bg-[#e4e4e7]" />
        <div className="px-[5%]">{lines([85, 65, 75])}</div>
      </div>
      {/* Taskbar: icons centred, clock on the right. */}
      <div className="absolute inset-x-0 bottom-0 flex h-[9%] items-center justify-center gap-[1.4%] bg-[#f4f4f5]/85">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={`aspect-square h-[48%] rounded-[3px] ${i === 0 ? 'bg-[#3b5378]/70' : 'bg-[#a1a1aa]/70'}`}
          />
        ))}
        <span className="absolute right-[2.5%] font-mono text-[8px] text-[#3f3f46]">1:26</span>
      </div>
      <span className="absolute left-[2.5%] top-[3%] font-mono text-[9px] lowercase tracking-[0.15em] text-white/85">
        windows 11
      </span>
    </div>
  )
}

function OmarchyScreen() {
  const tile = 'overflow-hidden rounded-[2px] border bg-ink px-[3%] py-[2.5%]'
  return (
    <div className="om-screen code-skin absolute inset-0 flex flex-col gap-[1.4%] bg-ink p-[1.4%]">
      {/* Top bar: workspaces, clock, a few status marks. */}
      <div className="flex h-[6%] items-center justify-between px-[1.2%] font-mono text-[8px] text-fg-muted sm:text-[9px]">
        <span className="flex gap-[0.9em]">
          <span className="text-accent">1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
        </span>
        <span>1:26 am</span>
        <span className="flex gap-[0.5em]">
          <span className="h-[0.6em] w-[0.6em] rounded-full bg-fg-faint" />
          <span className="h-[0.6em] w-[0.6em] rounded-full bg-fg-faint" />
          <span className="h-[0.6em] w-[1.2em] rounded-sm bg-fg-faint" />
        </span>
      </div>

      {/* Tiles: a tall browser on the left; on the right, the focused
          terminal over a system monitor, so the half the divider uncovers
          first is the busy one. */}
      <div className="grid flex-1 grid-cols-[1fr_1.15fr] grid-rows-2 gap-[1.4%]">
        <div className={`${tile} row-span-2 border-line`}>
          <div className="flex h-[8%] items-center rounded-sm border border-line px-[4%] font-mono text-[7px] text-fg-faint sm:text-[8px]">
            sakshammjn.dev/blogs
          </div>
          <span className="mt-[8%] block h-[5%] w-[70%] rounded-sm bg-fg/25" />
          <span className="mt-[5%] block h-[2.5%] w-[90%] rounded-sm bg-fg/12" />
          <span className="mt-[3%] block h-[2.5%] w-[84%] rounded-sm bg-fg/12" />
          <span className="mt-[3%] block h-[2.5%] w-[88%] rounded-sm bg-fg/12" />
          <span className="mt-[3%] block h-[2.5%] w-[60%] rounded-sm bg-fg/12" />
          <span className="mt-[7%] block h-[20%] w-full rounded-sm bg-fg/[0.06]" />
          <span className="mt-[6%] block h-[2.5%] w-[86%] rounded-sm bg-fg/12" />
          <span className="mt-[3%] block h-[2.5%] w-[78%] rounded-sm bg-fg/12" />
        </div>
        <div className={`${tile} border-accent font-mono text-[8px] leading-relaxed sm:text-[9px]`}>
          <p className="text-fg">
            <span className="text-accent">$</span>{' '}
            <span className="inline-block h-[1em] w-[0.55em] translate-y-[0.15em] bg-fg" />
          </p>
        </div>
        <div className={`${tile} flex items-end gap-[4%] border-line`}>
          {[30, 48, 36, 62, 44, 55, 32, 50, 40, 58].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-[1px] bg-fg/20" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <span className="absolute bottom-[3%] right-[2.5%] font-mono text-[9px] lowercase tracking-[0.15em] text-fg-faint">
        omarchy
      </span>
    </div>
  )
}

export function Desktops() {
  // 42, not 50: the Omarchy terminal's column starts just under half-way,
  // so this uncovers its prompt from the start.
  const [pos, setPos] = useState(42)
  const frame = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const fromX = (clientX: number) => {
    const r = frame.current?.getBoundingClientRect()
    if (r && r.width) setPos(clamp(((clientX - r.left) / r.width) * 100))
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    fromX(e.clientX)
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) fromX(e.clientX)
  }
  const onUp = () => {
    dragging.current = false
  }

  const onKey = (e: KeyboardEvent) => {
    const to =
      e.key === 'ArrowLeft' || e.key === 'ArrowDown'
        ? pos - 5
        : e.key === 'ArrowRight' || e.key === 'ArrowUp'
          ? pos + 5
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? 100
              : null
    if (to === null) return
    e.preventDefault()
    setPos(clamp(to))
  }

  return (
    <figure className="my-12 border-y border-line py-8">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <figcaption className="font-mono text-[11px] lowercase tracking-[0.2em] text-fg-faint">
          the same screen, before and after
        </figcaption>
        <span aria-hidden className="shrink-0 whitespace-nowrap font-mono text-[11px] lowercase tracking-[0.15em] text-fg-faint">
          drag ↔
        </span>
      </div>

      <div
        ref={frame}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="relative aspect-[16/10] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden border border-line"
      >
        <OmarchyScreen />
        <div aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <WindowsScreen />
        </div>

        <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
          <span aria-hidden className="absolute inset-y-0 w-px -translate-x-1/2 bg-white/80 shadow-[0_0_0_1px_rgba(0,0,0,0.25)]" />
          <span
            role="slider"
            tabIndex={0}
            aria-label="Divider between the Windows and Omarchy screens"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% Windows, ${100 - Math.round(pos)}% Omarchy`}
            onKeyDown={onKey}
            className="absolute top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/60 font-mono text-[11px] text-white outline-none backdrop-blur-sm focus-visible:border-accent focus-visible:text-accent"
          >
            ‹›
          </span>
        </div>
      </div>

      <p className="sr-only">
        An abstract drawing of the same laptop screen two ways. Windows 11: overlapping windows, one
        half-hidden behind the others, and a taskbar along the bottom. Omarchy: a thin top bar with
        numbered workspaces and windows tiled edge to edge, a terminal, a browser and a system
        monitor.
      </p>
    </figure>
  )
}
