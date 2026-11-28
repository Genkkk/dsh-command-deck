import React from 'react'
import { presenceStore, usePersisted } from './storage.js'
import { useActivity } from './activity.js'

export const STATUSES = ['needs', 'running', 'unread', 'idle']
const RANK = { needs: 0, running: 1, unread: 2, idle: 3 }
export const UNGROUPED_ID = '__ungrouped__'
/** Projects with no update for this long, and nothing waiting, fold into one group. */
export const DORMANT_MS = 5 * 24 * 60 * 60 * 1000

/** Fold the three independent UI facts into one board column. */
export function statusOf(summary, status) {
  if (status?.pendingInteraction) return 'needs'
  const running = status?.running ?? summary?.running
  if (running) return 'running'
  if (status?.completionUnread) return 'unread'
  return 'idle'
}

export function isSubagent(summary) {
  return summary?.origin === 'subagent' || (summary?.parentId !== undefined && summary?.parentId !== null)
}

function childEntries(summary, byId, statusMap, activity) {
  const catalog = summary?.projectionValues?.subagentCatalog
  if (!Array.isArray(catalog)) return { children: [], running: 0 }
  let running = 0
  const children = catalog.map((entry) => {
    const childSummary = byId[entry.id]
    const childStatus = statusMap?.get?.(entry.id)
    let status = statusOf(childSummary, childStatus)
    if (status !== 'needs' && (activity?.runningIds.has(entry.id) || (activity?.descendants.get(entry.id) ?? 0) > 0)) status = 'running'
    if (status === 'running') running += 1
    return {
      id: entry.id,
      label: entry.label || childSummary?.projectionValues?.subagent?.label || childSummary?.displayTitle || entry.id.slice(0, 8),
      mode: entry.mode,
      createdAt: entry.createdAt,
      status,
    }
  })
  return { children, running }
}

function agentOf(id, summary, statusMap, byId, ctx) {
  const st = statusMap?.get?.(id)
  let status = statusOf(summary, st)
  const { children, running } = childEntries(summary, byId, statusMap, ctx.activity)
  // The parent's own turn may have ended while delegated work (e.g. an external
  // Claude Code run) is still going: that is still work in progress.
  const background = ctx.activity?.descendants.get(id) ?? 0
  if (status !== 'needs' && background > 0) status = 'running'
  const goal = summary.projectionValues?.goal
  return {
    id,
    title: summary.displayTitle || summary.title || id.slice(0, 8),
    status,
    pending: st?.pendingInteraction?.kind,
    updatedAt: summary.updatedAt || 0,
    cwd: summary.cwd,
    archived: ctx.archived.has(id),
    pinned: ctx.pinned.has(id),
    changed: ctx.since > 0 && (summary.updatedAt || 0) > ctx.since,
    goal: goal?.goal?.objective ?? goal?.goal?.text ?? undefined,
    children,
    childRunning: Math.max(running, background),
    background,
  }
}

function compareAgents(a, b) {
  return RANK[a.status] - RANK[b.status] || (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.updatedAt - a.updatedAt
}

function emptyCounts() {
  return { needs: 0, running: 0, unread: 0, idle: 0 }
}

function basename(path) {
  if (!path) return ''
  const parts = String(path).split(/[\\/]+/).filter(Boolean)
  return parts[parts.length - 1] || path
}

/** Derive the project → agent table from the Host workspace and session catalogs. */
export function buildModel(workspaces, list, statusMap, since, ungroupedLabel, activity) {
  const byId = list?.byId ?? {}
  const ctx = {
    archived: new Set(workspaces?.archivedSessionIds ?? []),
    pinned: new Set(workspaces?.pinnedSessionIds ?? []),
    since: since ?? 0,
    activity,
  }
  const claimed = new Set()
  const projects = []
  const makeProject = (id, title, path, sessionIds) => {
    const agents = []
    const archived = []
    const counts = emptyCounts()
    let lastActivity = 0
    let changed = 0
    for (const sid of sessionIds) {
      const summary = byId[sid]
      claimed.add(sid)
      if (summary === undefined || isSubagent(summary) || summary.blank) continue
      const agent = agentOf(sid, summary, statusMap, byId, ctx)
      if (agent.archived) {
        archived.push(agent)
        continue
      }
      agents.push(agent)
      counts[agent.status] += 1
      if (agent.changed) changed += 1
      if (agent.updatedAt > lastActivity) lastActivity = agent.updatedAt
    }
    agents.sort(compareAgents)
    archived.sort((a, b) => b.updatedAt - a.updatedAt)
    return { id, title, path, agents, archived, counts, lastActivity, changed }
  }
  for (const ws of workspaces?.items ?? []) {
    projects.push(makeProject(ws.workspaceId, ws.title || basename(ws.path), ws.path, ws.sessionIds ?? []))
  }
  const rest = (list?.ids ?? []).filter((sid) => !claimed.has(sid))
  if (rest.length > 0) {
    const ungrouped = makeProject(UNGROUPED_ID, ungroupedLabel, '', rest)
    if (ungrouped.agents.length + ungrouped.archived.length > 0) projects.push(ungrouped)
  }
  const nowMs = Date.now()
  for (const p of projects) {
    const live = p.counts.needs + p.counts.running + p.counts.unread > 0
    p.dormant = !live && nowMs - p.lastActivity > DORMANT_MS
  }
  const totals = emptyCounts()
  let changed = 0
  for (const p of projects) {
    for (const s of STATUSES) totals[s] += p.counts[s]
    changed += p.changed
  }
  const byAgentId = new Map()
  for (const p of projects) for (const a of p.agents) byAgentId.set(a.id, { agent: a, project: p })
  return { projects, totals, changed, byAgentId, ready: workspaces?.phase === 'ready' || (workspaces?.items?.length ?? 0) > 0 }
}

const identity = (value) => value

/** Subscribe to the live catalogs through the slot's standard selector hooks. */
export function useModel(props, ungroupedLabel) {
  const workspaces = props.useWorkspaces(identity)
  const list = props.useSessions(identity)
  const statusMap = props.useSessionStatus(identity)
  const since = usePersisted(presenceStore, (p) => p.recap?.since ?? 0)
  const activity = useActivity()
  return React.useMemo(
    () => buildModel(workspaces, list, statusMap, since, ungroupedLabel, activity),
    [workspaces, list, statusMap, since, ungroupedLabel, activity],
  )
}

export function matchesQuery(project, agent, query) {
  if (!query) return true
  const q = query.toLowerCase()
  if (project.title.toLowerCase().includes(q) || (project.path || '').toLowerCase().includes(q)) return true
  if (agent === undefined) return project.agents.some((a) => a.title.toLowerCase().includes(q))
  return agent.title.toLowerCase().includes(q) || (agent.goal || '').toLowerCase().includes(q)
}

export function matchesFilter(agent, filter) {
  if (filter === 'all') return true
  if (filter === 'changed') return agent.changed
  return agent.status === filter
}

/** Re-render every `interval` ms so relative times stay honest. */
export function useNow(interval = 30000) {
  const [now, setNow] = React.useState(() => Date.now())
  React.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), interval)
    return () => window.clearInterval(id)
  }, [interval])
  return now
}

export function relativeTime(t, timestamp, now = Date.now()) {
  if (!timestamp) return ''
  const diff = Math.max(0, now - timestamp)
  const m = Math.floor(diff / 60000)
  if (m < 1) return t('time.justNow')
  if (m < 60) return t('time.minutes', { n: m })
  const h = Math.floor(m / 60)
  if (h < 24) return t('time.hours', { n: h })
  const d = Math.floor(h / 24)
  if (d < 14) return t('time.days', { n: d })
  return t('time.weeks', { n: Math.floor(d / 7) })
}

export function duration(t, ms) {
  const m = Math.max(1, Math.round(ms / 60000))
  if (m < 60) return t('dur.minutes', { n: m })
  const h = Math.round(m / 60)
  if (h < 48) return t('dur.hours', { n: h })
  return t('dur.days', { n: Math.round(h / 24) })
}

export function pendingLabel(t, kind) {
  if (kind === 'approval') return t('pending.approval')
  if (kind === 'question') return t('pending.question')
  return t('pending.generic')
}
