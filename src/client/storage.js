import React from 'react'

const PREFIX = 'dsh-mission-control:v1:'

function read(key, initial) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw === null) return initial
    const value = JSON.parse(raw)
    if (initial !== null && typeof initial === 'object' && !Array.isArray(initial)) {
      return { ...initial, ...value }
    }
    return value
  } catch {
    return initial
  }
}

/** A tiny localStorage-backed store shared across components and tabs. */
export function createPersisted(key, initial) {
  let value = read(key, initial)
  const listeners = new Set()
  const notify = () => listeners.forEach((fn) => fn())
  const store = {
    get: () => value,
    set(next) {
      const resolved = typeof next === 'function' ? next(value) : next
      if (Object.is(resolved, value)) return
      value = resolved
      try {
        window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
      } catch {
        /* quota or privacy mode: keep in memory */
      }
      notify()
    },
    patch(partial) {
      store.set((current) => ({ ...current, ...(typeof partial === 'function' ? partial(current) : partial) }))
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    /** Pick up writes made by another tab. */
    syncFromStorage(event) {
      if (event.key !== PREFIX + key) return
      value = read(key, initial)
      notify()
    },
  }
  return store
}

export function usePersisted(store, selector = (v) => v) {
  return React.useSyncExternalStore(store.subscribe, () => selector(store.get()), () => selector(store.get()))
}

export const uiStore = createPersisted('ui', {
  view: 'board',
  railCollapsed: false,
  preview: { board: true, cockpit: false },
  previewWidth: 420,
  filter: 'all',
  project: null,
  showArchived: false,
})

/** windows: { [projectId]: { x, y, w, h, z, max, sessionId } } ; order of closed ones is not kept. */
export const cockpitStore = createPersisted('cockpit', { windows: {}, z: 1 })

/** previews: { [projectId]: { urls: string[], active: number } } */
export const previewStore = createPersisted('previews', {})

/** presence.lastSeen: last instant the page was visible; recap: { since, at } | null */
export const presenceStore = createPersisted('presence', { lastSeen: 0, recap: null })

export const allStores = [uiStore, cockpitStore, previewStore, presenceStore]
