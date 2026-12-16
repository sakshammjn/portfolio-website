/**
 * Security headers: after pre-render, write dist/_headers, the file
 * Cloudflare Pages reads to add HTTP headers to every response.
 *
 * Why generated, not a fixed public/_headers: the Content-Security-Policy
 * allows the inline theme script in index.html by its SHA-256 hash. A fixed
 * file would go stale the first time that script is edited, and the browser
 * would silently block it (wrong theme, splash never hidden). Hashing the
 * built pages keeps the policy and the script in step on every build.
 *
 * The CSP lists every outside host the site talks to. Adding a new one
 * (a font, an API, an embed) means adding it here, or the browser blocks it:
 *   fonts.googleapis.com / fonts.gstatic.com   Inter + JetBrains Mono
 *   api.github.com                             "last shipped" (useLastShipped)
 *   github-contributions-api.jogruber.de       contribution grid (ContribGraph)
 *   api.dictionaryapi.dev                      "define" in SelectionTools
 *   buttondown.com                             newsletter form (Subscribe)
 *   static.cloudflareinsights.com / cloudflareinsights.com
 *                                              Cloudflare Web Analytics, which
 *                                              Cloudflare injects into the page
 *                                              for real browsers only (curl
 *                                              never sees it)
 * Cloudflare's email-protection script loads from /cdn-cgi on this origin,
 * so 'self' already covers it.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return htmlFiles(full)
    return entry.name.endsWith('.html') ? [full] : []
  })
}

// Hash every inline script the browser would run. Scripts with src= are
// covered by 'self'; JSON-LD and other data blocks never run, so CSP
// ignores them.
const hashes = new Set()
for (const file of htmlFiles(dist)) {
  const html = fs.readFileSync(file, 'utf8')
  for (const [, attrs, body] of html.matchAll(
    /<script([^>]*)>([\s\S]*?)<\/script>/g,
  )) {
    if (/\ssrc=/.test(attrs)) continue
    const type = attrs.match(/\stype="([^"]*)"/)?.[1]
    if (type && type !== 'module' && type !== 'text/javascript') continue
    const digest = crypto.createHash('sha256').update(body).digest('base64')
    hashes.add(`'sha256-${digest}'`)
  }
}

const csp = [
  "default-src 'self'",
  `script-src 'self' https://static.cloudflareinsights.com ${[...hashes].join(' ')}`.trim(),
  // 'unsafe-inline' for styles only: the pre-rendered HTML carries
  // style="" attributes (React inline styles, Framer Motion's first frame).
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://api.github.com https://github-contributions-api.jogruber.de https://api.dictionaryapi.dev https://cloudflareinsights.com",
  "form-action 'self' https://buttondown.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')

// Cloudflare already sends X-Content-Type-Options and Referrer-Policy.
const headers = [
  '/*',
  `  Content-Security-Policy: ${csp}`,
  '  Strict-Transport-Security: max-age=31536000; includeSubDomains',
  '  X-Frame-Options: DENY',
  '  Cross-Origin-Opener-Policy: same-origin',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()',
  '',
].join('\n')

fs.writeFileSync(path.join(dist, '_headers'), headers)
console.log(
  `[headers] dist/_headers written (${hashes.size} inline script hash${hashes.size === 1 ? '' : 'es'})`,
)
