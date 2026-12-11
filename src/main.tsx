import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { resolveRoute } from './routes'
import { printConsoleGreeting } from './lib/consoleGreeting'
import './styles/index.css'

// A small wink for anyone who opens DevTools.
printConsoleGreeting()

// A chunk that fails to load (a flaky connection, or a tab opened just before
// a deploy replaced the files) would otherwise leave a blank page. Reload once
// to fetch the current files; the flag stops a reload loop if it still fails.
const RELOAD_FLAG = 'chunkReload'
function recover(err: unknown) {
  let reloaded = false
  try {
    reloaded = sessionStorage.getItem(RELOAD_FLAG) === '1'
    sessionStorage.setItem(RELOAD_FLAG, '1')
  } catch {
    reloaded = true // no storage — can't guard a loop, so don't reload
  }
  if (!reloaded) {
    window.location.reload()
    return
  }
  console.error(err)
  document.getElementById('root')!.innerHTML =
    '<p style="padding:6rem 1.5rem;text-align:center;font-family:sans-serif">' +
    'This page failed to load. Check your connection and ' +
    '<a href="" style="text-decoration:underline">try again</a>.</p>'
}

resolveRoute(window.location.pathname)
  .then((element) => {
    try {
      sessionStorage.removeItem(RELOAD_FLAG)
    } catch {
      /* ignore */
    }
    createRoot(document.getElementById('root')!).render(
      <StrictMode>{element}</StrictMode>,
    )
  })
  .catch(recover)
