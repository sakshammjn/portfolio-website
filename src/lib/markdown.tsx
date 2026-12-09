import { type ReactNode } from 'react'
import { CodeBlock } from '@/components/blog/CodeBlock'
import { Embed } from '@/components/blog/Embed'

/**
 * A tiny, dependency-free Markdown renderer for the blog reader — enough for
 * essays without pulling in a library: headings (##, ###), bold, italic,
 * inline `code`, [links](url), unordered/ordered lists, > blockquotes, ```
 * fenced code, and --- rules. It builds real React nodes (never
 * dangerouslySetInnerHTML), so styling stays in the site's voice and there's
 * no injection surface.
 *
 * One extension: a line of its own like `::morse SAKSHAM` is an embed — it
 * renders an interactive figure from blog/Embed.tsx (args after the name,
 * `|`-separated). Unknown names render nothing.
 */

/** `::name args` on its own line. */
const EMBED_LINE = /^::([a-z]+)(?:\s+(.*))?$/

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

/** Flatten markdown to speakable prose for read-aloud. */
export function toPlainText(md: string): string {
  return md
    // Embeds are visual. A phrase is spoken (the line, then its meaning), a
    // warning and a screen message are spoken as their text; the rest are
    // skipped, as the prose around them already says it.
    .replace(/^::phrase\s+(.*)$/gm, (_, args: string) => {
      const [, line = '', meaning = ''] = args.split('|').map((s) => s.trim())
      return `${line}\n\n${meaning}`
    })
    .replace(/^::warning\s+(.*)$/gm, '$1')
    .replace(/^::screen\s+(.*)$/gm, (_, args: string) => args.split('|').pop()!.trim())
    .replace(/^::.*$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*|_([^_]+)_/g, (_, a, b) => a || b)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^[-*]\s+/gm, '')
    .replace(/^\d+\.\s+/gm, '')
    .replace(/^---+$/gm, '')
    .replace(/\n{2,}/g, '. ')
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Headings for the table of contents (h2 only — the section level). */
export function getHeadings(md: string): { id: string; text: string }[] {
  return md
    .split('\n')
    .filter((l) => /^##\s+/.test(l))
    .map((l) => {
      const text = l.replace(/^##\s+/, '').trim()
      return { id: slugify(text), text }
    })
}

// Inline tokens: `code`, **bold**, *italic* / _italic_, [text](url).
const INLINE =
  /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*|_[^_]+_)|(\[[^\]]+\]\([^)]+\))/g

function parseInline(text: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  let key = 0
  INLINE.lastIndex = 0
  while ((m = INLINE.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    const [full, code, bold, italic, link] = m
    if (code) {
      out.push(
        <code
          key={key++}
          className="rounded bg-fg/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-fg"
        >
          {code.slice(1, -1)}
        </code>,
      )
    } else if (bold) {
      out.push(
        <strong key={key++} className="font-semibold text-fg">
          {bold.slice(2, -2)}
        </strong>,
      )
    } else if (italic) {
      out.push(
        <em key={key++} className="italic">
          {italic.slice(1, -1)}
        </em>,
      )
    } else if (link) {
      const mm = /\[([^\]]+)\]\(([^)]+)\)/.exec(link)!
      const external = /^https?:\/\//.test(mm[2])
      out.push(
        <a
          key={key++}
          href={mm[2]}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer noopener' : undefined}
          className="text-fg underline decoration-accent decoration-1 underline-offset-2 transition-colors hover:text-accent"
        >
          {mm[1]}
        </a>,
      )
    }
    last = m.index + full.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

/**
 * A section opener in the home page's chapter voice: a hairline rule, the
 * `{ 01 }` brace label (numbered like SectionRail's panel),
 * then the heading itself, larger than body copy so a new section reads as
 * one at a glance. The label is decorative (aria-hidden), so the heading's
 * accessible name stays just its text.
 */
function Heading({ text, index }: { text: string; index: number }) {
  const id = slugify(text)
  const copyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`
    navigator.clipboard?.writeText(url).catch(() => {})
    history.replaceState(null, '', `#${id}`)
  }
  return (
    <h2
      id={id}
      className="group mb-5 mt-16 scroll-mt-24 border-t border-line pt-10 font-hero text-[1.75rem] font-bold leading-tight tracking-tight text-fg sm:text-[2.1rem]"
    >
      <span
        aria-hidden
        className="mb-3 block font-mono text-xs font-normal tracking-[0.2em] text-fg-faint"
      >
        <span className="text-accent">{'{'}</span>{' '}
        {String(index + 1).padStart(2, '0')}{' '}
        <span className="text-accent">{'}'}</span>
      </span>
      {parseInline(text)}
      <button
        type="button"
        onClick={copyLink}
        aria-label="Copy link to this section"
        className="ml-2 align-middle font-mono text-lg text-accent opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
      >
        #
      </button>
    </h2>
  )
}

export function Markdown({ source }: { source: string }): ReactNode {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const blocks: ReactNode[] = []
  let i = 0
  let key = 0
  let section = 0 // h2 count, for the { 01 } labels

  while (i < lines.length) {
    const line = lines[i]

    if (line.trim() === '') {
      i++
      continue
    }

    // Fenced code.
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        buf.push(lines[i])
        i++
      }
      i++ // closing fence
      blocks.push(<CodeBlock key={key++} code={buf.join('\n')} lang={lang} />)
      continue
    }

    // Headings (## / ###).
    if (/^###\s+/.test(line)) {
      blocks.push(
        <h3
          key={key++}
          className="mb-3 mt-10 font-hero text-xl font-semibold tracking-tight text-fg"
        >
          {parseInline(line.replace(/^###\s+/, ''))}
        </h3>,
      )
      i++
      continue
    }
    if (/^##\s+/.test(line)) {
      blocks.push(
        <Heading
          key={key++}
          text={line.replace(/^##\s+/, '').trim()}
          index={section++}
        />,
      )
      i++
      continue
    }

    // Embed (::name args).
    const embed = EMBED_LINE.exec(line.trim())
    if (embed) {
      blocks.push(<Embed key={key++} name={embed[1]} args={embed[2] ?? ''} />)
      i++
      continue
    }

    // Horizontal rule.
    if (/^---+$/.test(line.trim())) {
      blocks.push(<hr key={key++} className="my-12 border-line" />)
      i++
      continue
    }

    // Blockquote.
    if (/^>\s?/.test(line)) {
      const buf: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''))
        i++
      }
      blocks.push(
        <blockquote
          key={key++}
          className="my-8 border-l-2 border-accent pl-5 text-lg italic leading-relaxed text-fg-muted"
        >
          {parseInline(buf.join(' '))}
        </blockquote>,
      )
      continue
    }

    // Ordered / unordered lists — set in the paragraphs' own size and rhythm,
    // with the markers (mono 01, 02… or a faint dash) in a quiet gutter. From
    // `sm` up the gutter hangs into the margin, so list text lines up with
    // the paragraphs around it instead of stepping in; on phones, where
    // there's no margin to spare, it sits just inside.
    const ordered = /^\d+\.\s+/.test(line)
    if (ordered || /^[-*]\s+/.test(line)) {
      const items: ReactNode[] = []
      const re = ordered ? /^\d+\.\s+/ : /^[-*]\s+/
      while (i < lines.length && re.test(lines[i])) {
        const n = items.length
        items.push(
          <li
            key={n}
            className="grid grid-cols-[1.75rem_1fr] items-baseline sm:-ml-10 sm:grid-cols-[2.5rem_1fr]"
          >
            <span
              aria-hidden
              className="select-none font-mono text-[11px] tabular-nums tracking-wider text-fg-faint"
            >
              {ordered ? String(n + 1).padStart(2, '0') : '–'}
            </span>
            <span>{parseInline(lines[i].replace(re, ''))}</span>
          </li>,
        )
        i++
      }
      const cls =
        'my-7 flex list-none flex-col gap-3 text-[1.15rem] leading-[1.75] text-fg/85'
      blocks.push(
        ordered ? (
          <ol key={key++} className={cls}>
            {items}
          </ol>
        ) : (
          <ul key={key++} className={cls}>
            {items}
          </ul>
        ),
      )
      continue
    }

    // Paragraph — gather consecutive plain lines.
    const buf: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('```') &&
      !/^#{2,3}\s+/.test(lines[i]) &&
      !/^>\s?/.test(lines[i]) &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim()) &&
      !EMBED_LINE.test(lines[i].trim())
    ) {
      buf.push(lines[i])
      i++
    }
    blocks.push(
      <p key={key++} className="mb-6 text-[1.15rem] leading-[1.75] text-fg/85">
        {parseInline(buf.join(' '))}
      </p>,
    )
  }

  return blocks
}
