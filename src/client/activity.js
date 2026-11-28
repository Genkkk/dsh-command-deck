// Delegated work the session catalog cannot show (external subagent runs such as
// Claude Code, and local children started elsewhere), read from the Host route.
import React from 'react'

const ROUTE = 'api/mission-control.activity'
const POLL_MS = 4000
const EMPTY = Object.freeze({ runs: [], runningIds: new Set(), descendants: new Map() })

let snapshot = EMPTY
const listeners = new Set()
let timer
let inflight

function derive(runs) {
  const runningIds = new Set()
  const descendants = new Map()
  for (const run of runs) {
    runningIds.add(run.id)
    for (const ancestor of run.chain ?? []) descendants.set(ancestor, (descendants.get(ancestor) ?? 0) + 1)
  }
  return { runs, runningIds, descendants }
}

async function poll() {
  if (inflight || document.visibilityState !== 'visible') return
  inflight = true
  try {
    const response = await fetch(ROUTE, { credentials: 'same-origin', cache: 'no-store' })
    if (!response.ok) return
    const body = await response.json()
    if (!body?.ok || !Array.isArray(body.runs)) return
    const key = JSON.stringify(body.runs.map((r) => [r.id, r.chain]))
    if (key === snapshot.key) return
    snapshot = { ...derive(body.runs), key }
    listeners.forEach((fn) => fn())
  } catch {
    /* Host half not loaded yet or offline: keep the last answer */
  } finally {
    inflight = false
  }
}

function subscribe(fn) {
  listeners.add(fn)
  if (listeners.size === 1) {
    poll()
    timer = window.setInterval(poll, POLL_MS)
    document.addEventListener('visibilitychange', poll)
  }
  return () => {
    listeners.delete(fn)
    if (listeners.size === 0) {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', poll)
    }
  }
}

export function useActivity() {
  return React.useSyncExternalStore(subscribe, () => snapshot, () => snapshot)
}
