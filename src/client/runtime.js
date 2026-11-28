import React from 'react'

/** Root Client context captured at apply time; UI reads services through it. */
export const runtime = { ctx: undefined, panelId: 'mission-control' }

export const RETAIN_SOURCE = 'missionControl'

export function service(name) {
  const ctx = runtime.ctx
  if (ctx === undefined) return undefined
  try {
    return ctx.get?.(name) ?? ctx[name]
  } catch {
    return undefined
  }
}

/** Jump the main view to one Session (or subagent) conversation. */
export function openSession(sessionId) {
  const sessions = service('sessions')
  const ui = service('uiWorkspace')
  if (ui === undefined) return
  const target = sessions?.subagentAddress?.(sessionId) ?? sessionId
  try {
    ui.openSession(target)
  } catch (error) {
    console.error('[mission-control] openSession failed', error)
  }
}

/**
 * Show a session in the normal view with Harness's own right sidebar expanded
 * (web pages, files, documents, terminal). The sidebar only renders beside the
 * conversation view, so this hands off to it; 指挥台 keeps its layout.
 */
export function openPreview(sessionId, resourceAddress) {
  const sidebar = service('sidebarRight')
  openSession(sessionId)
  if (sidebar === undefined) return
  const expand = () => {
    try {
      if (resourceAddress) sidebar.openResource(resourceAddress)
      else if (!sidebar.isExpanded()) sidebar.toggleExpanded()
    } catch (error) {
      console.error('[mission-control] expand right sidebar failed', error)
    }
  }
  const mounted = sidebar.mounted
  if (mounted?.getSnapshot?.() === sessionId) {
    window.requestAnimationFrame(expand)
    return
  }
  let done = false
  let unsubscribe = () => {}
  const finish = () => {
    if (done) return
    done = true
    unsubscribe()
    window.clearTimeout(timer)
  }
  const timer = window.setTimeout(finish, 5000)
  unsubscribe = mounted?.subscribe?.(() => {
    if (mounted.getSnapshot() !== sessionId) return
    finish()
    window.requestAnimationFrame(expand)
  }) ?? (() => {})
}

/** Start or resume the blank session of a workspace in the main view. */
export function startSession(workspaceId) {
  const ui = service('uiWorkspace')
  try {
    ui?.startSession(workspaceId)
  } catch (error) {
    console.error('[mission-control] startSession failed', error)
  }
}

/** Resolve (create or reuse) a blank session id in a workspace without navigating. */
export async function connectWorkspace(workspaceId) {
  const ui = service('uiWorkspace')
  if (ui === undefined) return undefined
  return ui.connectWorkspace(workspaceId)
}

/** Ask the Host for a Session's full projection set without opening its conversation. */
export function refreshProjections(sessionId) {
  const sessions = service('sessions')
  if (sessions === undefined) return Promise.resolve()
  return sessions.refreshProjections(sessionId).catch(() => {})
}

/**
 * Retain one Session generation for the lifetime of the calling component.
 * @returns the live reference, or undefined until retained / when unavailable.
 */
export function useRetainedSession(sessionId) {
  const [reference, setReference] = React.useState(undefined)
  React.useEffect(() => {
    if (sessionId === undefined) {
      setReference(undefined)
      return undefined
    }
    const sessions = service('sessions')
    if (sessions === undefined) return undefined
    let ref
    try {
      const target = sessions.subagentAddress?.(sessionId) ?? sessionId
      ref = sessions.retain(target, { source: RETAIN_SOURCE })
    } catch (error) {
      console.error('[mission-control] retain failed', error)
      setReference(undefined)
      return undefined
    }
    setReference(ref)
    return () => {
      setReference(undefined)
      ref.release()
    }
  }, [sessionId])
  return reference
}
