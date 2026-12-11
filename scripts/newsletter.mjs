/**
 * Emails newsletter subscribers (via Buttondown) when a new blog post ships.
 *
 * Run by .github/workflows/newsletter.yml. Modes:
 *   new    (on push)   find posts added since BEFORE_SHA, wait until each is
 *                      live on the site, then send one email per post
 *   draft  (manual)    create a Buttondown draft for SLUG — nothing is sent
 *   send   (manual)    send SLUG now (e.g. to announce an older post)
 *   test   (manual)    draft SLUG exactly as subscribers would get it and send
 *                      that draft ONLY to TO; subscribers get nothing
 *   check  (manual)    verify the API key and print subscriber counts by
 *                      type — counts only, never addresses
 *
 * Never sends the same post twice: before sending it looks for an existing
 * Buttondown email with the same subject. Node ≥ 22.18, no dependencies.
 * Env: BUTTONDOWN_API_KEY, MODE, SLUG, TO, BEFORE_SHA.
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SITE = 'https://sakshammjn.dev'
const API = 'https://api.buttondown.com/v1'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const key = process.env.BUTTONDOWN_API_KEY
const mode = process.env.MODE || 'new'
if (!key) throw new Error('BUTTONDOWN_API_KEY is not set (repo secret)')

async function api(method, url, body) {
  const res = await fetch(url.startsWith('http') ? url : API + url, {
    method,
    headers: {
      Authorization: `Token ${key}`,
      'Content-Type': 'application/json',
      // Buttondown makes each new key confirm, once, that it really sends to
      // subscribers. Only real sends carry it — never drafts or previews.
      ...(body?.status === 'about_to_send' ? { 'X-Buttondown-Live-Dangerously': 'true' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`${method} ${url} → ${res.status}: ${text.slice(0, 400)}`)
  return text ? JSON.parse(text) : {}
}

/** blogPosts from content.ts at a given commit (or the working tree). */
async function postsAt(sha) {
  let file = path.join(root, 'src/data/content.ts')
  if (sha) {
    const src = execFileSync('git', ['show', `${sha}:src/data/content.ts`], { cwd: root, encoding: 'utf8' })
    file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'posts-')), 'content.ts')
    fs.writeFileSync(file, src)
  }
  const mod = await import(pathToFileURL(file).href)
  return (mod.blogPosts ?? []).filter((p) => !p.external && p.href && p.href !== '#')
}

const subjectFor = (p) => `New post: ${p.title}`
const urlFor = (p) => `${SITE}/blogs/${p.slug}`

function bodyFor(p) {
  return [
    `**${p.title}**`,
    '',
    p.blurb,
    '',
    `[Read it on sakshammjn.dev →](${urlFor(p)})`,
    '',
    `<sub>${p.category} · ${p.readMins} min read</sub>`,
  ].join('\n')
}

async function alreadyEmailed(subject) {
  // Walk every page of emails; the list is small.
  let next = '/emails'
  while (next) {
    const page = await api('GET', next)
    // Drafts and previews don't count — only emails that went (or are going) out.
    if ((page.results ?? []).some((e) => e.subject === subject && e.status !== 'draft')) return true
    next = page.next || null
  }
  return false
}

async function waitUntilLive(url, minutes = 15) {
  for (let i = 0; i < minutes * 2; i++) {
    const res = await fetch(url, { method: 'HEAD' }).catch(() => null)
    if (res?.status === 200) return true
    console.log(`waiting for ${url} to go live (${res?.status ?? 'no response'})…`)
    await new Promise((r) => setTimeout(r, 30_000))
  }
  return false
}

async function email(p, status) {
  const subject = subjectFor(p)
  if (status !== 'draft' && (await alreadyEmailed(subject))) {
    console.log(`skip "${p.title}" — already emailed`)
    return
  }
  const created = await api('POST', '/emails', { subject, body: bodyFor(p), status })
  console.log(`${status === 'draft' ? 'drafted' : 'sending'} "${subject}" (id ${created.id ?? '?'}, status ${created.status ?? '?'})`)
}

if (mode === 'check') {
  const types = ['regular', 'unactivated', 'unpaid', 'removed', 'unsubscribed', 'spammy']
  console.log('API key works. Subscribers by type:')
  for (const type of types) {
    const page = await api('GET', `/subscribers?type=${type}`).catch((e) => ({ error: e.message }))
    console.log(`  ${type.padEnd(13)} ${page.error ? 'n/a' : page.count ?? (page.results ?? []).length}`)
  }
} else if (mode === 'test') {
  const slug = process.env.SLUG
  const to = process.env.TO
  if (!to) throw new Error('test mode needs TO (the one address to send the preview to)')
  const post = (await postsAt()).find((p) => p.slug === slug)
  if (!post) throw new Error(`no post with slug "${slug}"`)
  const draft = await api('POST', '/emails', { subject: subjectFor(post), body: bodyFor(post), status: 'draft' })
  console.log(`drafted test email (id ${draft.id})`)
  await api('POST', `/emails/${draft.id}/send-draft`, { recipients: [to] })
  console.log('preview sent to the given address only')
} else if (mode === 'draft' || mode === 'send') {
  const slug = process.env.SLUG
  const post = (await postsAt()).find((p) => p.slug === slug)
  if (!post) throw new Error(`no post with slug "${slug}"`)
  await email(post, mode === 'draft' ? 'draft' : 'about_to_send')
} else {
  const before = process.env.BEFORE_SHA
  if (!before || /^0+$/.test(before)) {
    console.log('no previous commit to compare against — nothing to send')
    process.exit(0)
  }
  const old = new Set((await postsAt(before)).map((p) => p.slug))
  const fresh = (await postsAt()).filter((p) => !old.has(p.slug))
  if (!fresh.length) {
    console.log('no new posts in this push')
    process.exit(0)
  }
  for (const p of fresh) {
    if (!(await waitUntilLive(urlFor(p)))) throw new Error(`${urlFor(p)} never went live — not emailing`)
    await email(p, 'about_to_send')
  }
}
