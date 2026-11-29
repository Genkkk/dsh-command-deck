import { cockpitStore } from './storage.js'

export const MIN_W = 340
export const MIN_H = 260
export const GAP = 12

/** Last measured canvas size; used to place windows opened from the board. */
export const canvasSize = { width: 1100, height: 680 }

export function clampGeom(g, size = canvasSize) {
  const w = Math.max(MIN_W, Math.min(g.w, size.width))
  const h = Math.max(MIN_H, Math.min(g.h, size.height))
  const x = Math.max(0, Math.min(g.x, size.width - Math.min(w, size.width)))
  const y = Math.max(0, Math.min(g.y, size.height - Math.min(h, size.height)))
  return { x, y, w, h }
}

function nextPlacement(state) {
  const count = Object.keys(state.windows).length
  const w = Math.min(560, Math.max(MIN_W, Math.round(canvasSize.width * 0.46)))
  const h = Math.min(640, Math.max(MIN_H, canvasSize.height - 40))
  const step = 28
  const x = (GAP + count * step) % Math.max(1, canvasSize.width - w)
  const y = (GAP + count * step) % Math.max(1, canvasSize.height - h)
  return { x, y, w, h }
}

/** Open (or focus) the window of one project, optionally switching its session. */
export function openWindow(projectId, sessionId, sessionLabel, options = {}) {
  cockpitStore.set((state) => {
    const z = state.z + 1
    const existing = state.windows[projectId]
    const win = existing
      ? { ...existing, z, sessionId: sessionId ?? existing.sessionId, sessionLabel: sessionId ? sessionLabel : existing.sessionLabel }
      : { ...nextPlacement(state), z, max: false, sessionId, sessionLabel }
    if (options.drawerOpen) win.drawer = { tab: 'web', ratio: 0.45, ...(win.drawer ?? {}), open: true }
    return { ...state, z, windows: { ...state.windows, [projectId]: win } }
  })
}

export function focusWindow(projectId) {
  cockpitStore.set((state) => {
    const win = state.windows[projectId]
    if (!win) return state
    const top = Math.max(0, ...Object.values(state.windows).map((w) => w.z))
    if (win.z === top) return state
    const z = state.z + 1
    return { ...state, z, windows: { ...state.windows, [projectId]: { ...win, z } } }
  })
}

export function updateWindow(projectId, patch) {
  cockpitStore.set((state) => {
    const win = state.windows[projectId]
    if (!win) return state
    return { ...state, windows: { ...state.windows, [projectId]: { ...win, ...patch } } }
  })
}

export function closeWindow(projectId) {
  const win = cockpitStore.get().windows[projectId]
  cockpitStore.set((state) => {
    const { [projectId]: _removed, ...rest } = state.windows
    return { ...state, windows: rest }
  })
  return win
}

export function restoreWindow(projectId, win) {
  cockpitStore.set((state) => ({ ...state, z: state.z + 1, windows: { ...state.windows, [projectId]: { ...win, z: state.z + 1 } } }))
}

/** Arrange every open window in an even grid that follows the canvas aspect. */
export function tileWindows(order) {
  const ids = order.filter((id) => cockpitStore.get().windows[id])
  const n = ids.length
  if (n === 0) return
  const { width, height } = canvasSize
  let cols = Math.max(1, Math.round(Math.sqrt((n * width) / Math.max(1, height) / 1.2)))
  cols = Math.min(cols, n)
  while (cols > 1 && (width - GAP * (cols + 1)) / cols < MIN_W) cols -= 1
  const rows = Math.ceil(n / cols)
  const w = Math.floor((width - GAP * (cols + 1)) / cols)
  const h = Math.max(MIN_H, Math.floor((height - GAP * (rows + 1)) / rows))
  cockpitStore.set((state) => {
    const windows = { ...state.windows }
    ids.forEach((id, i) => {
      const c = i % cols
      const r = Math.floor(i / cols)
      windows[id] = { ...windows[id], max: false, x: GAP + c * (w + GAP), y: GAP + r * (h + GAP), w, h }
    })
    return { ...state, windows }
  })
}

/** Status a window shows: its session's column, else the project's most urgent. */
export function windowStatuses(projects, windows) {
  const out = new Map()
  for (const project of projects) {
    const win = windows[project.id]
    if (!win) continue
    const agent = project.agents.find((a) => a.id === win.sessionId) ?? project.agents[0]
    let status = agent?.status
    if (!status) for (const s of ['needs', 'running', 'unread']) if (project.counts[s] > 0) { status = s; break }
    out.set(project.id, status ?? 'idle')
  }
  return out
}
