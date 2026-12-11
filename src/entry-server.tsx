import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { resolveRoute } from './routes'

/**
 * Build-time only: render a route to an HTML string for scripts/prerender.mjs.
 * Never bundled into the site.
 */
export async function renderPage(path: string): Promise<string> {
  const element = await resolveRoute(path)
  return renderToString(<StrictMode>{element}</StrictMode>)
}
