/**
 * One project as an editorial row — number, name and tagline, description,
 * stack tags and outbound links — shared by the home Projects chapter and
 * the /projects page. Renders the <article> only; callers wrap it in
 * <Reveal as="li"> inside their own list. With `showCategory`, the project's
 * category sits top-right as a plain label (ember for 'Featured', neutral
 * otherwise) — never a filter, never clickable.
 */
import type { Project } from '@/data/content'
import { Tag } from './Tag'

const ArrowIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden
    className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
  >
    <path
      d="M3 11L11 3M11 3H5M11 3V9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const linkClass =
  'group/link inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-fg-muted transition-colors hover:text-accent'

export function ProjectRow({
  project,
  index,
  showCategory = false,
  headingLevel = 'h3',
  className = '',
}: {
  project: Project
  /** 0-based position in the caller's list; printed as 01, 02… */
  index: number
  showCategory?: boolean
  /** h3 under a chapter's h2 on home; h2 straight under the /projects h1. */
  headingLevel?: 'h2' | 'h3'
  /** Extra classes for the <article>, e.g. to drop its top rule in a grid. */
  className?: string
}) {
  const Heading = headingLevel

  const featured = project.category === 'Featured'

  return (
    <article
      className={`group border-t border-line py-8 sm:py-10 ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div className="flex items-baseline gap-5">
          <span className="font-hero text-lg font-bold leading-none text-fg-faint">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <Heading className="font-hero text-2xl font-bold tracking-tight text-fg transition-colors group-hover:text-accent sm:text-3xl">
              {project.name}
            </Heading>
            <p className="mt-1.5 text-fg-muted">{project.tagline}</p>
          </div>
        </div>
        {showCategory && (
          <span
            className={`w-fit shrink-0 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              featured
                ? 'border-accent/40 text-accent'
                : 'border-line text-fg-muted'
            }`}
          >
            {project.category}
          </span>
        )}
      </div>

      <div className="sm:pl-[2.75rem]">
        <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s} label={s} />
          ))}
        </div>

        {(project.repo || project.link) && (
          <div className="mt-6 flex gap-6">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                Code <ArrowIcon />
              </a>
            )}
            {project.link && (
              <a
                href={project.link.href}
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                {project.link.label} <ArrowIcon />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
