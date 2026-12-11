// PreToolUse(Bash): refuse git commits that carry a Co-Authored-By trailer —
// the owner commits as themselves only (see AGENTS.md).
import { readStdin } from './lib.mjs'

const input = await readStdin()
const cmd = input?.tool_input?.command ?? ''
if (/\bgit\b[\s\S]*\bcommit\b/.test(cmd) && /co-authored-by/i.test(cmd)) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason:
        'This repo forbids Co-Authored-By trailers (AGENTS.md). Re-run the commit without it.',
    },
  }))
}
