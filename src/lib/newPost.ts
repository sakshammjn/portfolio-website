import { blogPosts, type BlogPost } from '@/data/content'

/**
 * The post the footer critter delivers: the newest one, for its first 30 days
 * out. Null once it's old news, and the critter goes back to empty hands.
 *
 * `?new-post` previews it after that (special days still take priority).
 */

const FRESH_FOR = 30 // days after `published`

export function getNewPost(now: Date = new Date()): BlogPost | null {
  const newest = blogPosts.find((p) => p.published)
  if (!newest) return null
  try {
    if (new URLSearchParams(window.location.search).has('new-post')) {
      return newest
    }
  } catch {
    /* no window (pre-render) — fall through to the date */
  }
  const until = new Date(`${newest.published}T00:00:00`)
  until.setDate(until.getDate() + FRESH_FOR)
  return now < until ? newest : null
}
