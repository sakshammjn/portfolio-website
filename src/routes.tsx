import type { ReactElement } from 'react'
import { blogPosts } from './data/content'
import { loadPostBody } from './data/posts'

// Tiny path-based router: the portfolio at "/", every project at
// "/projects", the writing index at "/blogs", a post at "/blogs/<slug>", the
// release ledger at "/changelog" — anything else is a real 404 instead of
// silently showing the homepage.
// Navigation is a full page load, which keeps the app dependency-free for a
// handful of routes.
//
// Each page is imported only when it's the one being opened, so the home
// page doesn't download the blog reader, and a post downloads its own text
// and no other post's (see data/posts).
//
// Shared by the browser (main.tsx) and the build's pre-render
// (scripts/prerender.mjs), so both always agree on what a path shows.
export function resolveRoute(pathname: string): Promise<ReactElement> {
  const path = pathname.replace(/\/+$/, '')
  if (path === '') {
    return import('./App').then(({ default: App }) => <App />)
  }
  if (path === '/projects') {
    return import('./pages/ProjectsList').then(({ ProjectsList }) => (
      <ProjectsList />
    ))
  }
  if (path === '/blogs') {
    return import('./pages/BlogList').then(({ BlogList }) => <BlogList />)
  }
  if (path === '/changelog') {
    return import('./pages/Changelog').then(({ Changelog }) => <Changelog />)
  }
  if (path.startsWith('/blogs/')) {
    const slug = path.slice('/blogs/'.length)
    const post = blogPosts.find((p) => p.slug === slug && !p.external)
    if (post) {
      // The page and the post's text download side by side.
      return Promise.all([import('./pages/BlogPost'), loadPostBody(slug)]).then(
        ([{ BlogPostPage }, body]) =>
          body === null ? notFound() : <BlogPostPage post={post} body={body} />,
      )
    }
  }
  return notFound()
}

export function notFound(): Promise<ReactElement> {
  return import('./pages/NotFound').then(({ NotFound }) => <NotFound />)
}
