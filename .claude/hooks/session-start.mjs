// SessionStart: hand a new session HANDOVER.md plus the live state the
// static docs can't know: branch, uncommitted work, and commits made since
// HANDOVER.md was written. (Claude Code loads AGENTS.md by itself.)
import fs from 'node:fs'
import path from 'node:path'
import { root, git, codeCommitsSinceHandover, uncommittedCode } from './lib.mjs'

const lines = []
const handover = path.join(root, 'HANDOVER.md')
if (fs.existsSync(handover)) lines.push(fs.readFileSync(handover, 'utf8').trim(), '')
lines.push('## Live repo state (from .claude/hooks/session-start.mjs)')
lines.push(`Branch: ${git('rev-parse', '--abbrev-ref', 'HEAD') || 'unknown'} · HEAD: ${git('log', '-1', '--format=%h %s') || 'none'}`)

const behind = codeCommitsSinceHandover()
if (behind.length) {
  lines.push(`HANDOVER.md is behind by ${behind.length} code commit(s) — read these before trusting it, and refresh it this session:`)
  for (const c of behind.slice(0, 15)) lines.push(`- ${c}`)
  if (behind.length > 15) lines.push(`- …and ${behind.length - 15} more`)
} else {
  lines.push('HANDOVER.md is current with the committed code.')
}

const dirty = git('status', '--porcelain')
if (dirty) {
  lines.push('Uncommitted changes (may be another session\'s work in progress — do not revert or commit them unasked):')
  for (const l of dirty.split('\n').slice(0, 20)) lines.push(`    ${l}`)
}
if (uncommittedCode().length === 0 && !dirty) lines.push('Working tree clean.')

lines.push('Facts about routes, sections, posts and files: docs/CONTEXT.md (generated; read it instead of scanning src/).')
console.log(lines.join('\n'))
