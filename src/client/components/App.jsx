import React from 'react'
import css from '../styles.css'
import { fallbackTranslate, I18n } from '../i18n.js'
import { STATUSES, useModel, useNow, UNGROUPED_ID } from '../model.js'
import { openWindow, windowStatuses } from '../cockpit.js'
import { openPreview, openSession, startSession } from '../runtime.js'
import { cockpitStore, presenceStore, uiStore, usePersisted } from '../storage.js'
import { Board } from './Board.jsx'
import { Cockpit } from './Cockpit.jsx'
import { ProjectDetail } from './Detail.jsx'
import { Icon } from './icons.jsx'
import { RecapBanner, Rail } from './Shell.jsx'

function useTranslator(t) {
  return React.useCallback(
    (key, vars) => {
      let out
      try {
        out = typeof t === 'function' ? t(key, vars) : undefined
      } catch {
        out = undefined
      }
      if (typeof out !== 'string' || out === key) out = fallbackTranslate(key)
      if (vars && out.includes('{')) out = out.replace(/\{(\w+)\}/g, (m, name) => (vars[name] !== undefined ? String(vars[name]) : m))
      return out
    },
    [t],
  )
}

function Toolbar({ view, setView, query, setQuery, filter, setFilter }) {
  const t = React.useContext(I18n)
  const searchRef = React.useRef(null)
  React.useEffect(() => {
    const onKey = (event) => {
      const typing = event.target.closest?.('input, textarea, select, [contenteditable]')
      if (event.key === '/' && !typing && searchRef.current?.closest('.mc-app')?.isConnected) {
        event.preventDefault()
        searchRef.current.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="mc-toolbar">
      <h1 className="mc-toolbar__title">{t('title')}</h1>
      <div className="mc-seg" role="tablist" aria-label={t('title')}>
        {['board', 'cockpit'].map((v) => (
          <button key={v} type="button" role="tab" className="mc-seg__btn" aria-selected={view === v} onClick={() => setView(v)}>
            <Icon name={v} size={14} />{t(`view.${v}`)}
          </button>
        ))}
      </div>
      <label className="mc-search">
        <Icon name="search" size={14} />
        <input
          ref={searchRef}
          type="search"
          value={query}
          placeholder={t('search.placeholder')}
          aria-label={t('search.placeholder')}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setQuery('')
              e.currentTarget.blur()
            }
          }}
        />
        {query ? null : <span className="mc-kbd">/</span>}
      </label>
      {view === 'board' && filter !== 'all' ? (
        <button type="button" className="mc-activefilter" data-status={filter} onClick={() => setFilter('all')} title={t('filter.clear')}>
          {STATUSES.includes(filter) ? <span className="mc-dot" data-status={filter} /> : null}
          {t('filter.showing', { name: STATUSES.includes(filter) ? t(`col.${filter}`) : t(`filter.${filter}`) })}
          <Icon name="close" size={12} />
        </button>
      ) : null}
    </div>
  )
}

export function MissionControlPage(props) {
  const t = useTranslator(props.t)
  const ui = usePersisted(uiStore)
  const recap = usePersisted(presenceStore, (p) => p.recap)
  const model = useModel(props, t('rail.ungrouped'))
  const now = useNow()
  const [query, setQuery] = React.useState('')
  const view = ui.view === 'cockpit' ? 'cockpit' : 'board'
  const filter = ui.filter === 'changed' && !recap ? 'all' : ui.filter
  const selectedProject = model.projects.find((p) => p.id === ui.project) ?? null
  const focusedWindowProject = usePersisted(cockpitStore, (s) => {
    let best = null
    for (const [id, w] of Object.entries(s.windows)) if (best === null || w.z > best.z) best = { id, z: w.z }
    return best?.id ?? null
  })
  const windows = usePersisted(cockpitStore, (s) => s.windows)
  const winStatus = React.useMemo(() => windowStatuses(model.projects, windows), [model.projects, windows])
  // Keep the cockpit (and its embedded pages) alive once started, and start it
  // in the background shortly after the page opens so the first visit is warm.
  const [cockpitAlive, setCockpitAlive] = React.useState(view === 'cockpit')
  React.useEffect(() => {
    if (view === 'cockpit') return setCockpitAlive(true)
    if (cockpitAlive || Object.keys(windows).length === 0) return undefined
    const idle = window.requestIdleCallback ?? ((fn) => window.setTimeout(fn, 1))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    let handle
    const timer = window.setTimeout(() => { handle = idle(() => setCockpitAlive(true)) }, 1200)
    return () => { window.clearTimeout(timer); if (handle !== undefined) cancelIdle(handle) }
  }, [view, cockpitAlive, windows])
  const byAgentId = model.byAgentId
  const actions = React.useMemo(
    () => ({
      // Board clicks land in the cockpit: the session opens (or focuses) in its project's window.
      open: (agent, project) => {
        const owner = project ?? byAgentId.get(agent.id)?.project
        if (!owner) {
          openSession(agent.id)
          return
        }
        openWindow(owner.id, agent.id, agent.label ?? agent.title)
        uiStore.patch({ view: 'cockpit' })
      },
      openFull: (agent) => openSession(agent.id),
      // Preview stays in the cockpit: open the window with its preview drawer.
      preview: (agent, project) => {
        const owner = project ?? byAgentId.get(agent.id)?.project
        if (!owner) return openPreview(agent.id)
        openWindow(owner.id, agent.id, agent.title, { drawerOpen: true })
        uiStore.patch({ view: 'cockpit' })
      },
      selectProject: (id) => uiStore.patch({ project: id }),
      pop: (project, agent) => {
        openWindow(project.id, agent?.id)
        uiStore.patch({ view: 'cockpit' })
      },
      newSession: (project) => startSession(project.id === UNGROUPED_ID ? undefined : project.id),
    }),
    [byAgentId],
  )

  const kit = React.useMemo(
    () => ({ SessionProvider: props.SessionProvider, renderSlot: props.renderSlot, renderFactorySlot: props.renderFactorySlot }),
    [props.SessionProvider, props.renderSlot, props.renderFactorySlot],
  )

  const setFilter = (f) => uiStore.patch({ filter: f })

  const onRailSelect = (id) => {
    if (view === 'cockpit' && id !== null) {
      openWindow(id)
      return
    }
    uiStore.patch({ project: id })
  }

  let stage = null
  if (view === 'cockpit') stage = null
  else if (selectedProject)
    stage = (
      <ProjectDetail
        key={selectedProject.id}
        project={selectedProject}
        props={props}
        now={now}
        query={query}
        filter={filter}
        setFilter={setFilter}
        actions={actions}
        showArchived={ui.showArchived}
        setShowArchived={(v) => uiStore.patch({ showArchived: v })}
      />
    )
  else stage = <Board model={model} query={query} filter={filter} now={now} actions={actions} setFilter={setFilter} />

  return (
    <I18n.Provider value={t}>
      <div className="mc-app" data-view={view}>
        <style>{css}</style>
        <Rail
          model={model}
          selected={view === 'cockpit' ? focusedWindowProject : selectedProject?.id ?? null}
          onSelect={onRailSelect}
          collapsed={ui.railCollapsed}
          now={now}
          glow={view === 'cockpit' ? winStatus : undefined}
        />
        <main className="mc-main">
          <Toolbar
            view={view}
            setView={(v) => uiStore.patch({ view: v })}
            query={query}
            setQuery={setQuery}
            filter={filter}
            setFilter={setFilter}
          />
          <RecapBanner model={model} recap={recap} filter={filter} setFilter={(f) => uiStore.patch({ filter: f })} />
          <div className="mc-stage">
            {stage}
            {cockpitAlive ? (
              <div className="mc-cockpit-layer" data-active={view === 'cockpit' ? '' : undefined} aria-hidden={view !== 'cockpit'}>
                <Cockpit model={model} kit={kit} active={view === 'cockpit'} statuses={winStatus} />
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </I18n.Provider>
  )
}
