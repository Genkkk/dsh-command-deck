import React from 'react'
import { dictionaries, NS } from './i18n.js'
import { runtime } from './runtime.js'
import { allStores, presenceStore, uiStore } from './storage.js'
import { MissionControlPage } from './components/App.jsx'
import { installEmbedded, isEmbedded } from './embed.js'
import { PanelGlyph } from './components/icons.jsx'

const PANEL_ID = 'mission-control'
const AWAY_MS = 30 * 60 * 1000
const TICK_MS = 60 * 1000

function SidebarIcon({ size = 16, active }) {
  return <PanelGlyph size={size} active={active} />
}

/** Track presence: a gap of more than 30 minutes of not looking opens a recap. */
function presenceTick() {
  if (typeof document !== 'undefined' && document.visibilityState !== 'visible') return
  const now = Date.now()
  const { lastSeen, recap } = presenceStore.get()
  if (lastSeen > 0 && now - lastSeen > AWAY_MS) {
    presenceStore.patch({ lastSeen: now, recap: { since: recap?.since ?? lastSeen, at: now } })
  } else {
    presenceStore.patch({ lastSeen: now })
  }
}

export const inject = ['slots', 'locale', 'sessions', 'uiWorkspace']

export function apply(ctx) {
  runtime.ctx = ctx
  ctx.effect(() => () => {
    if (runtime.ctx === ctx) runtime.ctx = undefined
  }, 'mission-control: runtime')

  ctx.effect(() => ctx.locale.register(NS, dictionaries), 'mission-control: locale')

  if (isEmbedded()) {
    // Inside a cockpit window: drive this app instance to the requested Session
    // and leave presence tracking to the outer page.
    ctx.effect(() => installEmbedded(ctx), 'mission-control: embedded window')
    return
  }

  // Filters are a momentary lens, not a saved setting: a stale one silently hid projects.
  uiStore.patch({ filter: 'all' })

  ctx.effect(() => {
    presenceTick()
    const onVisibility = () => presenceTick()
    const onStorage = (event) => allStores.forEach((store) => store.syncFromStorage(event))
    const id = window.setInterval(presenceTick, TICK_MS)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('storage', onStorage)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('storage', onStorage)
    }
  }, 'mission-control: presence')

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        locale: NS,
      },
      MissionControlPage,
    ),
  )


  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 4,
        locale: NS,
        label: () => ctx.locale.bind(NS)('panel'),
      },
      SidebarIcon,
    ),
  )
}
