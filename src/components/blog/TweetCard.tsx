import type { Tweet } from '@/data/blogFigures'

/**
 * A post from X, quoted as a quiet card in the site's own type instead of
 * X's embed: no script, no tracking, nothing fetched, and it can't break or
 * flash a white box when X changes. A monogram stands in for the avatar (the
 * UI has no <img>s), the text is verbatim, and the footer links to the post.
 * An optional mono kicker above ("a counterpoint") says why it's here, and a
 * post whose point is a picture gets a one-line description of it. A quoted
 * post sits inset below the text; a cut-down post says "excerpt" by its date.
 */

// By hand rather than Intl: en-GB writes September as "Sept", which breaks
// the three-letter rhythm of the other cards.
const MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')

const shortDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return MONTHS[m - 1] && d ? `${d} ${MONTHS[m - 1]} ${y}` : iso
}

export function TweetCard({ tweet }: { tweet: Tweet }) {
  const initial = [...tweet.name.replace(/[^\p{L}\p{N}]/gu, '')][0]?.toUpperCase() ?? '@'

  return (
    <figure className="my-12 max-w-2xl">
      {tweet.kicker && (
        <figcaption className="mb-3 font-mono text-[11px] lowercase tracking-[0.2em] text-fg-faint">
          {tweet.kicker}
        </figcaption>
      )}
      <div className="border border-line px-5 py-5 transition-colors hover:border-fg/20 sm:px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line font-hero text-sm font-bold text-fg-muted"
          >
            {initial}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[15px] font-semibold text-fg">{tweet.name}</p>
            <p className="truncate font-mono text-[11px] text-fg-faint">@{tweet.handle}</p>
          </div>
        </div>

        <blockquote
          cite={tweet.url}
          className="mt-4 whitespace-pre-line text-[1.05rem] leading-relaxed text-fg/85"
        >
          {tweet.text}
        </blockquote>

        {tweet.media && (
          <p className="mt-3 font-mono text-[11px] lowercase leading-relaxed tracking-wider text-fg-faint">
            [ {tweet.media} ]
          </p>
        )}

        {tweet.quote && (
          <div className="mt-4 border border-line px-4 py-3">
            <p className="truncate font-mono text-[11px] text-fg-faint">
              <span className="text-fg-muted">{tweet.quote.name}</span> · @{tweet.quote.handle}
            </p>
            <p className="mt-2 whitespace-pre-line text-[0.95rem] leading-relaxed text-fg-muted">
              {tweet.quote.text}
            </p>
            {tweet.quote.media && (
              <p className="mt-2 font-mono text-[11px] lowercase tracking-wider text-fg-faint">
                [ {tweet.quote.media} ]
              </p>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-faint">
          <span>
            <time dateTime={tweet.date}>{shortDate(tweet.date)}</time>
            {tweet.excerpt && <span> · excerpt</span>}
          </span>
          <a
            href={tweet.url}
            target="_blank"
            rel="noreferrer noopener"
            className="group/x inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            view on x
            <span aria-hidden className="transition-transform group-hover/x:-translate-y-0.5 group-hover/x:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </figure>
  )
}
