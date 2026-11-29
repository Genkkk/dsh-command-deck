// Latest request / reply previews for board chips, read fresh from the Host's
// projection endpoint (the client's own projection cache loads only once).
import React from 'react'
import { service } from './runtime.js'

const cache = new Map() // sessionId -> { updatedAt, value }
const listeners = new Map() // sessionId -> Set<fn>
const queue = []
let active = 0
const CONCURRENCY = 3

function notify(id) {
  listeners.get(id)?.forEach((fn) => fn())
}

function pump() {
  while (active < CONCURRENCY && queue.length > 0) {
    const { id, updatedAt } = queue.shift()
    const entry = cache.get(id)
    if (entry && entry.updatedAt >= updatedAt && entry.value !== undefined) continue
    active += 1
    load(id, updatedAt).finally(() => {
      active -= 1
      pump()
    })
  }
}

async function load(id, updatedAt) {
  const remote = service('remote')?.session
  if (!remote?.projections) return
  try {
    const result = await remote.projections({ sessionId: id })
    const outline = result?.ok ? result.value?.values?.turnOutline : undefined
    let prompt = ''
    let response = ''
    if (Array.isArray(outline)) {
      for (let i = outline.length - 1; i >= 0 && (!prompt || !response); i -= 1) {
        if (!response && outline[i].response) response = outline[i].response
        if (!prompt && outline[i].prompt) prompt = outline[i].prompt
      }
    }
    cache.set(id, { updatedAt, value: { prompt, response } })
  } catch {
    cache.set(id, { updatedAt, value: null })
  }
  notify(id)
}

function request(id, updatedAt) {
  const entry = cache.get(id)
  if (entry && entry.updatedAt >= updatedAt) return
  if (entry) entry.updatedAt = updatedAt // mark in-flight for this version
  else cache.set(id, { updatedAt, value: undefined })
  queue.push({ id, updatedAt })
  pump()
}

/** Preview of a session's latest request and reply, refreshed when it updates. */
export function useDigest(sessionId, updatedAt, enabled) {
  const [, force] = React.useReducer((n) => n + 1, 0)
  React.useEffect(() => {
    if (!enabled || !sessionId) return undefined
    let set = listeners.get(sessionId)
    if (!set) listeners.set(sessionId, (set = new Set()))
    set.add(force)
    request(sessionId, updatedAt || 0)
    return () => set.delete(force)
  }, [sessionId, updatedAt, enabled])
  return enabled ? cache.get(sessionId)?.value ?? undefined : undefined
}
