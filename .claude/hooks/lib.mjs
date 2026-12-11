// Shared helpers for this project's Claude Code hooks. Node built-ins only.
import { execFileSync } from 'node:child_process'

export const root = process.env.CLAUDE_PROJECT_DIR || process.cwd()

export function git(...args) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}

export async function readStdin() {
  let data = ''
  for await (const chunk of process.stdin) data += chunk
  try {
    return JSON.parse(data || '{}')
  } catch {
    return {}
  }
}

// Paths whose changes mean "the code changed" — docs and the handover itself don't count.
export const CODE_PATHS = [
  'src', 'scripts', 'public', 'index.html', 'vite.config.ts', 'package.json',
  'tsconfig.json', 'tsconfig.app.json', 'tsconfig.node.json', 'eslint.config.js',
  '.githooks', '.claude/hooks', '.claude/settings.json', '.github',
]

/** Commit hash that last touched HANDOVER.md ('' if never). */
export const handoverCommit = () => git('log', '-1', '--format=%H', '--', 'HANDOVER.md')

/** One-line summaries of commits that changed code since HANDOVER.md was last committed. */
export function codeCommitsSinceHandover() {
  const base = handoverCommit()
  const range = base ? `${base}..HEAD` : 'HEAD'
  const out = git('log', '--format=%h %s', range, '--', ...CODE_PATHS)
  return out ? out.split('\n') : []
}

/** Uncommitted changes (staged or not, plus untracked) under code paths. */
export function uncommittedCode() {
  const out = git('status', '--porcelain', '--', ...CODE_PATHS)
  return out ? out.split('\n') : []
}

export const handoverDirty = () => git('status', '--porcelain', '--', 'HANDOVER.md') !== ''
