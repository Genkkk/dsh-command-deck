// A cockpit window is a same-origin instance of this Harness app opened on one
// Session. The outer page names the Session in the URL hash and later switches
// it by updating that hash; the inner instance (this same plugin) opens it.
const HASH_KEY = 'mc-embed'
/** Posted by an embedded page once its conversation is on screen. */
export const EMBED_READY = 'dsh-mission-control:embed-ready'

export function embedHash(sessionId) {
  return `#${HASH_KEY}=${encodeURIComponent(sessionId ?? '')}`
}

export function embedUrl(sessionId) {
  return `${window.location.pathname}${window.location.search}${embedHash(sessionId)}`
}

function hashSession() {
  const match = window.location.hash.match(new RegExp(`${HASH_KEY}=([^&]*)`))
  return match ? decodeURIComponent(match[1]) : undefined
}

export function isEmbedded() {
  try {
    return window.self !== window.top && hashSession() !== undefined && window.top.location.origin === window.location.origin
  } catch {
    return false
  }
}

function get(ctx, name) {
  try {
    return ctx.get?.(name) ?? ctx[name]
  } catch {
    return undefined
  }
}

/** Runs inside the embedded instance; returns its cleanup. */
export function installEmbedded(ctx) {
  let current
  let disposed = false
  const timers = new Set()

  const open = (sessionId, attempt = 0) => {
    if (disposed || !sessionId) return
    const sessions = get(ctx, 'sessions')
    const ui = get(ctx, 'uiWorkspace')
    const ready = sessions?.list?.getSnapshot?.()?.phase === 'ready'
    if ((!ui || !ready) && attempt < 60) {
      const id = window.setTimeout(() => { timers.delete(id); open(sessionId, attempt + 1) }, 150)
      timers.add(id)
      return
    }
    current = sessionId
    try {
      const target = sessions?.subagentAddress?.(sessionId) ?? sessionId
      ui?.openSession(target)
      get(ctx, 'layout')?.selectPanel(null)
    } catch (error) {
      console.error('[mission-control] embedded open failed', error)
    }
    announceWhenShown(sessionId)
  }

  // Tell the cockpit when this session's conversation is actually painted, so it
  // can keep its skeleton until then instead of revealing a booting shell.
  const announceWhenShown = (sessionId) => {
    const started = Date.now()
    const tick = () => {
      if (disposed || current !== sessionId) return
      const shown = document.querySelector(`[data-conversation-session="${CSS.escape(sessionId)}"]`)
      if (shown || Date.now() - started > 12000) {
        window.requestAnimationFrame(() => window.parent.postMessage({ type: EMBED_READY, sessionId }, window.location.origin))
        return
      }
      const id = window.setTimeout(() => { timers.delete(id); tick() }, 80)
      timers.add(id)
    }
    tick()
  }

  // Wide windows would show the full left column; start it collapsed.
  const layout = get(ctx, 'layout')
  if (window.innerWidth >= 1024) {
    try { layout?.toggleSidebar() } catch { /* layout not ready */ }
  }
  document.documentElement.setAttribute('data-mission-control-embed', '')

  open(hashSession())
  const onHash = () => {
    const id = hashSession()
    if (id && id !== current) open(id)
  }
  window.addEventListener('hashchange', onHash)
  return () => {
    disposed = true
    timers.forEach((id) => window.clearTimeout(id))
    window.removeEventListener('hashchange', onHash)
    document.documentElement.removeAttribute('data-mission-control-embed')
  }
}
