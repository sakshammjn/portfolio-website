import { useEffect, useRef, useState } from 'react'
import { profile } from '@/data/content'
import { CURRENT_VERSION } from '@/data/changelog'
import { FooterWalker } from '@/components/effects/FooterWalker'
import { Snowfall, type SnowHandle } from '@/components/effects/Snowfall'
import { isSnowSeason } from '@/lib/seasonal'

/**
 * The last line of the page — the quiet copyright strip (with the version
 * linking to /changelog), and the pixel critter out on its walk along the
 * footer's top hairline (feet on the rule) — in winter, through snow that piles
 * up as you watch.
 *
 * `walker` can be turned off where a page already has its own critter — the
 * 404, where a second one in the footer would just be odd.
 */
export function Footer({ walker = true }: { walker?: boolean }) {
  const footerRef = useRef<HTMLElement>(null)
  const snow = useRef<SnowHandle>(null) // lets the critter disturb the drift
  const [snowing, setSnowing] = useState(() => isSnowSeason())

  // "snow season" in the ⌘K critter calendar: let it snow whatever the month,
  // and bring the footer on screen so you see it.
  useEffect(() => {
    if (!walker) return
    let timer = 0
    const onSnow = () => {
      setSnowing(true)
      timer = window.setTimeout(() => {
        footerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
      }, 50) // let the palette finish closing first
    }
    window.addEventListener('critter-snow', onSnow)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('critter-snow', onSnow)
    }
  }, [walker])

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-line px-6 py-8"
    >
      {walker && (
        <>
          <FooterWalker snowing={snowing} snow={snow} />
          {/* After the walker, so its feet sink into the drift. */}
          {snowing && <Snowfall handle={snow} />}
        </>
      )}
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <p className="font-mono text-xs text-fg-faint">
          © {new Date().getFullYear()} {profile.name} mahajan
          <span className="px-2 text-accent">·</span>
          <a
            href="/changelog"
            className="text-fg-muted transition-colors hover:text-accent"
          >
            {CURRENT_VERSION}
          </a>
          <span className="px-2 text-accent">·</span>
          <span className="italic opacity-80">
            ALL RIGHTS RESERVED. ALL WRONGS REVERSED.
          </span>
        </p>
      </div>
    </footer>
  )
}
