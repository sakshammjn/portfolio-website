import { blogPosts, type BlogPost } from '@/data/content'
import { Chapter } from '@/components/ui/Chapter'
import { Reveal } from '@/components/ui/Reveal'

/** The essay the chapter leads with. */
const FEATURED_SLUG = 'omarchy-dual-boot'

/** Pull quote, verbatim from "Installed in 21.65 Seconds"
 *  (blogPosts → omarchy-dual-boot, the "1:26 AM" section). Hardcoded so the
 *  home bundle never needs the post body. One line, split by sentence so
 *  each sets on its own line at desktop widths. */
const FEATURED_QUOTE = [
  'Four hours of trying.',
  'Twenty-one seconds of installing.',
] as const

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

/** Only the index fields — never `body` — so this chapter stays a light read. */
type PostSummary = Pick<
  BlogPost,
  | 'id'
  | 'slug'
  | 'title'
  | 'blurb'
  | 'category'
  | 'date'
  | 'readMins'
  | 'href'
  | 'external'
>
const posts: PostSummary[] = blogPosts

const featured = posts.find((p) => p.slug === FEATURED_SLUG)
// blogPosts is kept newest-first, as /blogs renders it.
const latest = posts.filter((p) => p.slug !== FEATURED_SLUG).slice(0, 3)

/** Link props for a post — new tab only for posts hosted elsewhere. */
const linkProps = (post: PostSummary) => ({
  href: post.href,
  target: post.external ? '_blank' : undefined,
  rel: post.external ? 'noreferrer noopener' : undefined,
})

export function Writing() {
  if (posts.length === 0) return null

  return (
    <Chapter
      id="writing"
      index="07"
      label="Writing"
      lede="Notes from building and breaking things."
    >
      {/* The lead essay, opened on its best line — a pull quote in the
          milestone voice: mono meta left, the words right. */}
      {featured && (
        <Reveal>
          <a {...linkProps(featured)} className="group block">
            <article className="border-t border-line py-8 sm:py-10">
              <div className="grid gap-x-12 gap-y-4 sm:grid-cols-[12rem_1fr]">
                <div className="font-mono text-xs uppercase tracking-[0.15em] text-fg-faint transition-colors group-hover:text-fg-muted">
                  <span className="text-accent">Featured</span>
                  <span className="mx-2" aria-hidden>
                    ·
                  </span>
                  {featured.date}
                </div>
                <div>
                  {/* Ember quote marks; on desktop the opener hangs into the
                      gutter so the words keep the column's left edge. */}
                  <blockquote className="font-hero text-[clamp(1.75rem,4.2vw,2.6rem)] font-bold leading-[1.1] tracking-tight text-fg">
                    {FEATURED_QUOTE.map((line, i) => (
                      <span key={line} className="sm:block">
                        {i === 0 ? (
                          <span
                            aria-hidden
                            className="text-accent sm:-ml-[0.45em] sm:inline-block sm:w-[0.45em]"
                          >
                            “
                          </span>
                        ) : (
                          ' '
                        )}
                        {line}
                        {i === FEATURED_QUOTE.length - 1 && (
                          <span aria-hidden className="text-accent">
                            ”
                          </span>
                        )}
                      </span>
                    ))}
                  </blockquote>
                  <h3 className="mt-6 font-hero text-xl font-semibold tracking-tight text-fg-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:text-2xl">
                    — {featured.title}
                    <span className="ml-2 inline-block -translate-x-1 text-base text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                      {featured.external ? '↗' : '→'}
                    </span>
                  </h3>
                  <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-fg-faint">
                    <span>{featured.category}</span>
                    <span aria-hidden>·</span>
                    <span>{featured.readMins} min read</span>
                  </div>
                </div>
              </div>
            </article>
          </a>
        </Reveal>
      )}

      {latest.length > 0 && (
        <>
          <Reveal>
            <p className="mb-1 mt-10 font-mono text-xs uppercase tracking-[0.2em] text-fg-faint">
              Latest
            </p>
          </Reveal>
          <ul>
            {latest.map((post) => (
              <Reveal as="li" key={post.id}>
                <PostRow post={post} />
              </Reveal>
            ))}
          </ul>
        </>
      )}

      {/* Closing stat — mirrors the Education / Open Source highlight. */}
      <Reveal until={0.88}>
        <div className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-3 border-t border-line pt-8">
          <span className="font-hero text-3xl font-bold tracking-tight text-accent sm:text-4xl">
            {String(posts.length).padStart(2, '0')}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-faint">
            {posts.length === 1 ? 'essay' : 'essays'} so far
          </span>
          <a
            href="/blogs"
            className="group/link inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-fg-muted transition-colors hover:text-accent max-sm:mt-3 max-sm:w-full sm:ml-auto"
          >
            All writing <ArrowIcon />
          </a>
        </div>
      </Reveal>
    </Chapter>
  )
}

/** A compact /blogs row on the home page's 12rem grid: date left; title,
 *  blurb and meta right. Hover lifts the title to ember, as on /blogs. */
function PostRow({ post }: { post: PostSummary }) {
  const inner = (
    <div className="grid grid-cols-1 gap-y-2 border-t border-line py-6 sm:grid-cols-[12rem_1fr] sm:gap-x-12 sm:py-7">
      <div className="font-mono text-xs uppercase tracking-[0.15em] text-fg-faint transition-colors group-hover:text-fg-muted sm:pt-1.5">
        {post.date}
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h4 className="font-hero text-lg font-semibold tracking-tight text-fg transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:text-xl">
            {post.title}
            <span className="ml-2 inline-block -translate-x-1 text-sm text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {post.external ? '↗' : '→'}
            </span>
          </h4>
          <div className="hidden shrink-0 items-baseline gap-6 font-mono text-xs uppercase tracking-[0.15em] text-fg-faint sm:flex">
            <span>{post.category}</span>
            <span>{post.readMins} min</span>
          </div>
        </div>
        <p className="mt-2 max-w-2xl leading-relaxed text-fg-muted">
          {post.blurb}
        </p>
        {/* On narrow screens, fold the meta beneath the blurb. */}
        <div className="mt-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-fg-faint sm:hidden">
          <span>{post.category}</span>
          <span aria-hidden>·</span>
          <span>{post.readMins} min</span>
        </div>
      </div>
    </div>
  )

  // Placeholder posts (href '#') aren't real links yet.
  if (post.href === '#') {
    return <div className="group block cursor-default">{inner}</div>
  }
  return (
    <a {...linkProps(post)} className="group block">
      {inner}
    </a>
  )
}
