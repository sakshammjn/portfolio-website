/**
 * Pre-render: after `vite build`, render each page to static HTML and put it
 * inside <div id="root"> of that page's built file (index.html, projects.html,
 * blogs.html, blogs/<slug>.html, changelog.html).
 *
 * Why: the site is rendered in the browser, so without this every page ships
 * an empty <div id="root"></div>. Google runs JavaScript, but link previews,
 * other search engines and AI crawlers mostly don't, and see no text at all.
 * With it, the words are in the HTML and show before any JavaScript runs.
 *
 * The browser still renders the page itself on load (createRoot in main.tsx
 * replaces this markup), so effects that only make sense in a browser —
 * the splash, the clock, the theme — behave exactly as before.
 *
 * A page that throws while rendering is skipped with a warning and ships
 * empty, as before; it never fails the build.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const server = await createServer({
  root,
  configFile: path.join(root, 'vite.config.ts'),
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
})

try {
  const { renderPage } = await server.ssrLoadModule('/src/entry-server.tsx')
  const { blogPosts } = await server.ssrLoadModule('/src/data/content.ts')

  const pages = [
    ['/', 'index.html'],
    ['/projects', 'projects.html'],
    ['/blogs', 'blogs.html'],
    ['/changelog', 'changelog.html'],
    ...blogPosts
      .filter((p) => !p.external)
      .map((p) => [`/blogs/${p.slug}`, `blogs/${p.slug}.html`]),
  ]

  for (const [route, file] of pages) {
    const target = path.join(dist, file)
    if (!fs.existsSync(target)) {
      console.warn(`[prerender] ${file} missing, skipped`)
      continue
    }
    let markup
    try {
      markup = await renderPage(route)
    } catch (err) {
      console.warn(`[prerender] ${route} failed to render, shipped empty:`, err.message)
      continue
    }
    const html = fs.readFileSync(target, 'utf8')
    const empty = '<div id="root"></div>'
    if (!html.includes(empty)) {
      console.warn(`[prerender] ${file} has no empty #root, skipped`)
      continue
    }
    fs.writeFileSync(target, html.replace(empty, `<div id="root">${markup}</div>`))
    console.log(`[prerender] ${route} → ${file} (${(markup.length / 1024).toFixed(1)} kB)`)
  }
} finally {
  await server.close()
}
