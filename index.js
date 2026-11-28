// Host half of dsh-mission-control.
// Registers one authenticated route inside Connection's /api fence so cockpit
// windows can read and switch the Git branch of a session's working directory.
// Only owner Peers reach exact routes; Host/Origin checks and the browser
// cookie are enforced by Connection before this handler runs.
import { execFile } from 'node:child_process'
import { stat } from 'node:fs/promises'
import { isAbsolute } from 'node:path'

export const inject = ['connection']

const GIT_ROUTE = '/api/mission-control.git'
const ACTIVITY_ROUTE = '/api/mission-control.activity'
const TIMEOUT_MS = 15000
const MAX_BRANCHES = 200

function git(cwd, args, signal) {
  return new Promise((resolve) => {
    execFile(
      'git',
      args,
      {
        cwd,
        signal,
        timeout: TIMEOUT_MS,
        maxBuffer: 4 * 1024 * 1024,
        env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0' },
        windowsHide: true,
      },
      (error, stdout, stderr) => {
        resolve({ ok: !error, code: error?.code ?? 0, stdout: String(stdout), stderr: String(stderr || error?.message || '') })
      },
    )
  })
}

async function validDirectory(cwd) {
  if (typeof cwd !== 'string' || !isAbsolute(cwd)) return false
  try {
    return (await stat(cwd)).isDirectory()
  } catch {
    return false
  }
}

async function readStatus(cwd, signal) {
  const top = await git(cwd, ['rev-parse', '--show-toplevel'], signal)
  if (!top.ok) return { repo: false }
  const root = top.stdout.trim()
  const [current, refs, status, head] = await Promise.all([
    git(cwd, ['branch', '--show-current'], signal),
    git(cwd, ['for-each-ref', '--sort=-committerdate', `--count=${MAX_BRANCHES}`, '--format=%(refname:short)%09%(committerdate:unix)', 'refs/heads'], signal),
    git(cwd, ['status', '--porcelain', '--untracked-files=normal'], signal),
    git(cwd, ['rev-parse', '--short', 'HEAD'], signal),
  ])
  const branches = refs.stdout
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [branch, ts] = line.split('\t')
      return { name: branch, committedAt: Number(ts) * 1000 || 0 }
    })
  return {
    repo: true,
    root,
    branch: current.stdout.trim() || null,
    head: head.ok ? head.stdout.trim() : null,
    dirty: status.ok ? status.stdout.split('\n').filter(Boolean).length : 0,
    branches,
  }
}

async function validBranchName(cwd, branch, signal) {
  if (typeof branch !== 'string' || branch.length === 0 || branch.length > 250 || branch.startsWith('-')) return false
  return (await git(cwd, ['check-ref-format', '--branch', branch], signal)).ok
}

function json(value, status = 200) {
  return Response.json(value, { status, headers: { 'cache-control': 'no-store' } })
}

async function handle(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return json({ ok: false, error: 'invalid-json' }, 400)
  }
  const { op, cwd, branch, create } = body ?? {}
  if (!(await validDirectory(cwd))) return json({ ok: false, error: 'invalid-cwd' }, 400)
  const signal = request.signal
  if (op === 'status') return json({ ok: true, ...(await readStatus(cwd, signal)) })
  if (op === 'switch') {
    if (!(await validBranchName(cwd, branch, signal))) return json({ ok: false, error: 'invalid-branch' }, 400)
    const args = create ? ['switch', '-c', branch] : ['switch', branch]
    const result = await git(cwd, args, signal)
    if (!result.ok) {
      const message = result.stderr.trim().split('\n').filter((l) => !l.startsWith('hint:')).slice(0, 6).join('\n')
      return json({ ok: false, error: 'git-failed', message, ...(await readStatus(cwd, signal)) })
    }
    return json({ ok: true, ...(await readStatus(cwd, signal)) })
  }
  return json({ ok: false, error: 'unknown-op' }, 400)
}

/**
 * Live delegated work the browser cannot see on its own: external subagent runs
 * (e.g. Claude Code) have no local child Session, so no session status says they
 * run. Track subagent start/end edges and resolve each run's ancestor chain.
 */
function createActivityTracker(ctx) {
  const live = new Map() // runId -> { id, provider, local, startedAt }
  const externalParent = new Map() // external child id -> parent session id

  const onStart = (info) => {
    if (info?.runId === undefined) return
    live.set(info.runId, { id: info.id, provider: info.provider, local: Boolean(info.local), startedAt: Date.now() })
  }
  const onEnd = (info) => {
    if (info?.runId === undefined) return
    const run = live.get(info.runId)
    live.delete(info.runId)
    if (run && !run.local) externalParent.delete(run.id)
  }

  const header = (id) => {
    try {
      return ctx.get('agents')?.get(id)?.session?.header ?? ctx.get('sessions')?.get?.(id)?.header
    } catch {
      return undefined
    }
  }

  async function resolveExternalParents(ids, signal) {
    const subagents = ctx.get('subagents')
    const agents = ctx.get('agents')
    if (!subagents || !agents) return
    const pending = new Set(ids.filter((id) => !externalParent.has(id)))
    if (pending.size === 0) return
    for (const agent of agents.list()) {
      if (pending.size === 0 || signal?.aborted) break
      let children
      try {
        children = await subagents.listChildren(agent.id, signal)
      } catch {
        continue
      }
      for (const child of children) {
        if (pending.has(child.id)) {
          externalParent.set(child.id, agent.id)
          pending.delete(child.id)
        }
      }
    }
  }

  function chainOf(id) {
    const chain = []
    const seen = new Set([id])
    let cursor = externalParent.get(id) ?? header(id)?.parentSession
    while (cursor !== undefined && !seen.has(cursor) && chain.length < 32) {
      chain.push(cursor)
      seen.add(cursor)
      cursor = externalParent.get(cursor) ?? header(cursor)?.parentSession
    }
    return chain
  }

  async function snapshot(signal) {
    const runs = new Map()
    for (const run of live.values()) runs.set(run.id, { ...run })
    // Local children that started before this plugin loaded still show up as running agents.
    for (const agent of ctx.get('agents')?.list() ?? []) {
      const h = agent.session?.header
      if (agent.status === 'running' && h?.origin === 'subagent' && !runs.has(agent.id)) {
        runs.set(agent.id, { id: agent.id, provider: 'local', local: true, startedAt: undefined })
      }
    }
    await resolveExternalParents([...runs.values()].filter((r) => !r.local).map((r) => r.id), signal)
    return [...runs.values()].map((run) => ({ ...run, chain: chainOf(run.id) }))
  }

  return { onStart, onEnd, snapshot }
}

export function apply(ctx) {
  const tracker = createActivityTracker(ctx)
  ctx.on('subagent/start', tracker.onStart)
  ctx.on('subagent/end', tracker.onEnd)
  ctx.effect(
    () =>
      ctx.connection.fetch.register({
        path: ACTIVITY_ROUTE,
        methods: ['GET'],
        requestBody: 'buffered',
        fetch: (request) =>
          tracker
            .snapshot(request.signal)
            .then((runs) => json({ ok: true, at: Date.now(), runs }))
            .catch((error) => json({ ok: false, error: 'internal', message: String(error?.message ?? error) }, 500)),
      }),
    'mission-control: activity route',
  )
  ctx.effect(
    () =>
      ctx.connection.fetch.register({
        path: GIT_ROUTE,
        methods: ['POST'],
        requestBody: 'buffered',
        fetch: (request) => handle(request).catch((error) => json({ ok: false, error: 'internal', message: String(error?.message ?? error) }, 500)),
      }),
    'mission-control: git route',
  )
}
