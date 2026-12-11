// Stop: if code changed (committed since the last handover, or uncommitted
// now) but HANDOVER.md wasn't touched, ask Claude to refresh it before
// finishing. Asks once per stop — stop_hook_active prevents a loop.
import { readStdin, codeCommitsSinceHandover, uncommittedCode, handoverDirty } from './lib.mjs'

const input = await readStdin()
if (input.stop_hook_active) process.exit(0)
if (handoverDirty()) process.exit(0)

const commits = codeCommitsSinceHandover()
const pending = uncommittedCode()
if (!commits.length && !pending.length) process.exit(0)

const what = [
  commits.length ? `${commits.length} code commit(s) since HANDOVER.md was last committed` : '',
  pending.length ? `${pending.length} uncommitted code change(s)` : '',
].filter(Boolean).join(' and ')

console.log(JSON.stringify({
  decision: 'block',
  reason:
    `HANDOVER.md is out of date: ${what}. Rewrite HANDOVER.md now (replace it, don't append; ` +
    'keep it under ~60 lines, following its existing sections) so it reflects what changed, what is in ' +
    'progress, decisions made, and next steps. Do not commit it unless the user asked for a commit — it ' +
    'goes into their next commit. If nothing meaningful changed (e.g. formatting only), add one line ' +
    'under "Recent changes" saying so.',
}))
