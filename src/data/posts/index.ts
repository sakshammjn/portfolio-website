/**
 * Post bodies, one Markdown file per post, named after its slug. Each file
 * becomes its own small chunk in the build, so opening one post downloads
 * that post's text and no other.
 */
const bodies = import.meta.glob<string>('./*.md', {
  query: '?raw',
  import: 'default',
})

/** The Markdown for a post, or null if there is no file for that slug. */
export function loadPostBody(slug: string): Promise<string | null> {
  const load = bodies[`./${slug}.md`]
  return load ? load() : Promise.resolve(null)
}
