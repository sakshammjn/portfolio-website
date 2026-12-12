import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { blogPosts, projects } from './src/data/content'

const SITE = 'https://sakshammjn.dev'

const xmlEscape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[
        c
      ]!,
  )

/**
 * Emit /rss.xml at build time from the posts in content.ts, so the blog is
 * subscribable. No runtime cost, no dependency — the feed is a static asset
 * in the bundle. (content.ts is import-free, so pulling it in here is safe.)
 */
function rssFeed(): Plugin {
  return {
    name: 'generate-rss',
    generateBundle() {
      const items = blogPosts
        .map((p) => {
          const url = p.external ? p.href : SITE + p.href
          return `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${xmlEscape(url)}</link>
      <guid isPermaLink="${!p.external}">${xmlEscape(url)}</guid>
      <description>${xmlEscape(p.blurb)}</description>
      <category>${xmlEscape(p.category)}</category>${
        p.published
          ? `\n      <pubDate>${new Date(`${p.published}T00:00:00Z`).toUTCString()}</pubDate>`
          : ''
      }
    </item>`
        })
        .join('\n')

      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Saksham Mahajan — Writing</title>
    <link>${SITE}/blogs</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Notes on backend, systems, open source, and whatever I'm figuring out.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`
      this.emitFile({ type: 'asset', fileName: 'rss.xml', source: xml })
    },
  }
}

interface PageHead {
  /** Route path, as routes.tsx matches it (no trailing slash; '' = home). */
  path: string
  title: string
  description: string
  type?: 'website' | 'article'
  /** Share image as a root path in public/; the site-wide og-image.png if unset. */
  image?: string
  /** ISO dates, for article meta, JSON-LD and the sitemap's <lastmod>. */
  published?: string
  updated?: string
  /** Section label, for article:section. */
  section?: string
  /** schema.org objects, emitted as one JSON-LD script in the <head>. */
  jsonLd?: object[]
}

const PERSON = { '@id': `${SITE}/#person` }

const nativePosts = blogPosts.filter((p) => !p.external)
const newestPost = nativePosts
  .map((p) => p.updated ?? p.published)
  .filter(Boolean)
  .sort()
  .at(-1)

const breadcrumb = (...trail: [name: string, path: string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: SITE + (path || '/'),
  })),
})

/**
 * The non-home routes that get their own <head>. ✏️ When you add a route to
 * routes.tsx, add it here too (blog posts are picked up automatically). The
 * sitemap is built from this list as well.
 */
const routeHeads: PageHead[] = [
  {
    path: '/projects',
    title: 'Projects — Saksham Mahajan',
    description:
      'Everything I have built: hackathon builds, Omarchy plugins, machine learning and small tools.',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE}/projects#page`,
        name: 'Projects — Saksham Mahajan',
        url: `${SITE}/projects`,
        author: PERSON,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'SoftwareSourceCode',
              name: p.name,
              description: p.tagline,
              ...(p.repo && { codeRepository: p.repo }),
              programmingLanguage: p.stack,
            },
          })),
        },
      },
      breadcrumb(['Home', ''], ['Projects', '/projects']),
    ],
  },
  {
    path: '/blogs',
    title: 'Blogs — Saksham Mahajan',
    description:
      "Essays and notes on what I'm building, breaking, and learning.",
    updated: newestPost,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        '@id': `${SITE}/blogs#blog`,
        name: 'Saksham Mahajan — Writing',
        url: `${SITE}/blogs`,
        author: PERSON,
        blogPost: nativePosts.map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: SITE + p.href,
          ...(p.published && { datePublished: p.published }),
        })),
      },
      breadcrumb(['Home', ''], ['Blogs', '/blogs']),
    ],
  },
  {
    path: '/changelog',
    title: 'Changelog — Saksham Mahajan',
    description:
      "The site, version by version — every release of Saksham Mahajan's portfolio.",
    jsonLd: [breadcrumb(['Home', ''], ['Changelog', '/changelog'])],
  },
  ...nativePosts.map((p): PageHead => {
    const url = `${SITE}/blogs/${p.slug}`
    return {
      path: `/blogs/${p.slug}`,
      // Matches the title BlogPostPage sets at runtime.
      title: `${p.title} — Saksham Mahajan`,
      description: p.blurb,
      type: 'article',
      image: p.ogImage,
      published: p.published,
      updated: p.updated ?? p.published,
      section: p.category,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${url}#post`,
          headline: p.title,
          description: p.blurb,
          url,
          mainEntityOfPage: url,
          image: SITE + (p.ogImage ?? '/og-image.png'),
          ...(p.published && { datePublished: p.published }),
          ...((p.updated ?? p.published) && {
            dateModified: p.updated ?? p.published,
          }),
          articleSection: p.category,
          timeRequired: `PT${p.readMins}M`,
          inLanguage: 'en',
          author: { ...PERSON, '@type': 'Person', name: 'Saksham Mahajan', url: `${SITE}/` },
          publisher: PERSON,
          isPartOf: { '@id': `${SITE}/blogs#blog` },
        },
        breadcrumb(['Home', ''], ['Blogs', '/blogs'], [p.title, `/blogs/${p.slug}`]),
      ],
    }
  }),
]

/** JSON for inside a <script>: `<` escaped so text can't close the tag. */
const jsonForScript = (v: unknown) =>
  JSON.stringify(v).replace(/</g, '\\u003c')

/** Insert tags just before </head>. */
const intoHead = (html: string, tags: string[]) =>
  tags.length ? html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`) : html

/** Swap one tag's value in the built HTML. Throws if the tag is missing, so
 *  an edit to index.html can't silently break every page's SEO. */
function swap(html: string, pattern: RegExp, value: string): string {
  if (!pattern.test(html)) {
    throw new Error(`[route-heads] index.html has no match for ${pattern}`)
  }
  return html.replace(pattern, (_, open: string, close: string) => open + value + close)
}

const metaTag = (attr: 'name' | 'property', key: string) =>
  new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`)

/**
 * Give every route its own <head>. The app ships one index.html for every
 * path, so without this each page — every blog post included — told search
 * engines it *was* the homepage (same canonical URL) and showed the homepage
 * card when shared. At build time this writes a copy of the built index.html
 * per route (`projects.html`, `blogs.html`, `blogs/<slug>.html`,
 * `changelog.html`) with that
 * route's title, description, canonical and Open Graph / Twitter tags.
 *
 * Static hosts serve `blogs.html` at `/blogs` (Cloudflare Pages, Netlify,
 * GitHub Pages). scripts/prerender.mjs then fills each file's <body> with
 * the page's rendered HTML. Also emits 404.html and sitemap.xml.
 */
function perRouteHeads(): Plugin {
  return {
    name: 'route-heads',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') {
        this.error('[route-heads] built index.html not found')
      }
      const base = String(index.source)

      for (const page of routeHeads) {
        const url = xmlEscape(SITE + page.path)
        const title = xmlEscape(page.title)
        const description = xmlEscape(page.description)
        let html = base
        html = swap(html, /(<title>)[^<]*(<\/title>)/, title)
        html = swap(html, metaTag('name', 'description'), description)
        html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url)
        html = swap(html, metaTag('property', 'og:type'), page.type ?? 'website')
        html = swap(html, metaTag('property', 'og:title'), title)
        html = swap(html, metaTag('property', 'og:description'), description)
        html = swap(html, metaTag('property', 'og:url'), url)
        html = swap(html, metaTag('name', 'twitter:title'), title)
        html = swap(html, metaTag('name', 'twitter:description'), description)
        if (page.image) {
          const image = xmlEscape(SITE + page.image)
          html = swap(html, metaTag('property', 'og:image'), image)
          html = swap(html, metaTag('name', 'twitter:image'), image)
        }

        const extra: string[] = []
        if (page.type === 'article') {
          if (page.published)
            extra.push(`<meta property="article:published_time" content="${page.published}" />`)
          if (page.updated)
            extra.push(`<meta property="article:modified_time" content="${page.updated}" />`)
          extra.push(`<meta property="article:author" content="${SITE}/" />`)
          if (page.section)
            extra.push(`<meta property="article:section" content="${xmlEscape(page.section)}" />`)
        }
        if (page.jsonLd?.length) {
          extra.push(
            `<script type="application/ld+json">${jsonForScript(
              page.jsonLd.length === 1 ? page.jsonLd[0] : page.jsonLd,
            )}</script>`,
          )
        }
        html = intoHead(html, extra)

        this.emitFile({
          type: 'asset',
          fileName: `${page.path.slice(1)}.html`,
          source: html,
        })
      }

      // 404.html — what the host serves, with a real 404 status, for any
      // path that has no file. The app still renders its NotFound page.
      // noindex, and no canonical, so a mistyped URL never gets indexed.
      let notFound = swap(base, /(<title>)[^<]*(<\/title>)/, '404 — page not found')
      notFound = notFound.replace(/\s*<link rel="canonical"[^>]*>/, '')
      notFound = intoHead(notFound, ['<meta name="robots" content="noindex" />'])
      this.emitFile({ type: 'asset', fileName: '404.html', source: notFound })

      // sitemap.xml, from the same route list, so a new post is listed the
      // moment it's published. <lastmod> only where the date is known.
      const urls = [{ path: '', updated: undefined }, ...routeHeads]
        .map(
          (r) => `  <url>
    <loc>${xmlEscape(SITE + (r.path || '/'))}</loc>${
      r.updated ? `\n    <lastmod>${r.updated}</lastmod>` : ''
    }
  </url>`,
        )
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
      })
    },
  }
}

// `base` controls the public path the app is served from.
//   - Custom domain (sakshammjn.dev):  leave as '/' (default)
//   - GitHub Pages project site:       set VITE_BASE="/<repo-name>/" at build
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react(), tailwindcss(), rssFeed(), perRouteHeads()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
