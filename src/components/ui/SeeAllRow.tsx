import { Reveal } from '@/components/ui/Reveal'

/**
 * The closing row of a home chapter that has more on its own page — a count
 * in ember ("07 projects so far") and a large "See all …" link, the whole row
 * clickable, so the way onward is impossible to miss.
 *
 * Shared by Projects (→ /projects) and Writing (→ /blogs) so both chapters
 * end the same way.
 */
export function SeeAllRow({
  href,
  count,
  singular,
  plural,
  label,
}: {
  href: string
  count: number
  /** Noun after the count: "project so far" / "projects so far". */
  singular: string
  plural: string
  /** The link text, e.g. "See all projects". */
  label: string
}) {
  return (
    <Reveal until={0.88}>
      <a
        href={href}
        aria-label={`${label} (${count} ${count === 1 ? singular : plural})`}
        className="group/all flex flex-col gap-4 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10"
      >
        <span className="flex items-baseline gap-3">
          <span className="font-hero text-3xl font-bold tracking-tight text-accent sm:text-4xl">
            {String(count).padStart(2, '0')}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-faint">
            {count === 1 ? singular : plural} so far
          </span>
        </span>
        <span className="inline-flex items-center gap-3 font-hero text-2xl font-bold tracking-tight text-fg transition-colors group-hover/all:text-accent group-focus-visible/all:text-accent sm:text-4xl">
          {label}
          <span
            aria-hidden
            className="text-accent transition-transform duration-300 group-hover/all:translate-x-1.5 motion-reduce:transition-none"
          >
            →
          </span>
        </span>
      </a>
    </Reveal>
  )
}
