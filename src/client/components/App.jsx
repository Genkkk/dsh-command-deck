import React from 'react'
import css from '../styles.css'
import { fallbackTranslate, I18n } from '../i18n.js'
import { STATUSES, useModel, useNow, UNGROUPED_ID } from '../model.js'
import { openWindow } from '../cockpit.js'
import { openSession, startSession } from '../runtime.js'
import { cockpitStore, presenceStore, uiStore, usePersisted } from '../storage.js'
import { Board } from './Board.jsx'
import { Cockpit } from './Cockpit.jsx'
import { ProjectDetail } from './Detail.jsx'
import { Icon } from './icons.jsx'
import { PreviewPane } from './Preview.jsx'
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

function Toolbar({ view, setView, query, setQuery, filter, setFilter, model, previewOpen, togglePreview, recap }) {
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
  const filters = ['all', 'needs', 'running', 'unread']
  if (recap) filters.push('changed')
  const count = (f) => (f === 'all' ? null : f === 'changed' ? model.changed : model.totals[f])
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
      <div className="mc-filters" role="group">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="mc-filter"
            data-status={f}
            data-hot={f === 'needs' && model.totals.needs > 0 ? '' : undefined}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {STATUSES.includes(f) ? <span className="mc-dot" data-status={f} /> : null}
            {t(`filter.${f}`)}
            {count(f) !== null ? <span className="mc-count">{count(f)}</span> : null}
          </button>
        ))}
      </div>
      <span className="mc-toolbar__spacer" />
      <button type="button" className="mc-icon-btn" aria-pressed={previewOpen} title={t('preview.toggle')} aria-label={t('preview.toggle')} onClick={togglePreview}>
        <Icon name="preview" size={16} />
      </button>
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
  const previewOpen = ui.preview?.[view] ?? view === 'board'
  const focusedWindowProject = usePersisted(cockpitStore, (s) => {
    let best = null
    for (const [id, w] of Object.entries(s.windows)) if (best === null || w.z > best.z) best = { id, z: w.z }
    return best?.id ?? null
  })
  const [previewProject, setPreviewProject] = React.useState(null)
  const autoPreviewProject = view === 'cockpit' ? focusedWindowProject : selectedProject?.id
  React.useEffect(() => {
    if (autoPreviewProject) setPreviewProject(autoPreviewProject)
  }, [autoPreviewProject])
  const effectivePreviewProject =
    previewProject && model.projects.some((p) => p.id === previewProject)
      ? previewProject
      : autoPreviewProject ?? model.projects.find((p) => p.id !== UNGROUPED_ID)?.id ?? null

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
    () => ({ SessionProvider: props.SessionProvider, renderSlot: props.renderSlot }),
    [props.SessionProvider, props.renderSlot],
  )

  const onRailSelect = (id) => {
    if (view === 'cockpit' && id !== null) {
      openWindow(id)
      setPreviewProject(id)
      return
    }
    uiStore.patch({ project: id })
  }

  let stage
  if (view === 'cockpit') stage = <Cockpit model={model} kit={kit} />
  else if (selectedProject)
    stage = (
      <ProjectDetail
        key={selectedProject.id}
        project={selectedProject}
        props={props}
        now={now}
        query={query}
        filter={filter}
        actions={actions}
        showArchived={ui.showArchived}
        setShowArchived={(v) => uiStore.patch({ showArchived: v })}
      />
    )
  else stage = <Board model={model} query={query} filter={filter} now={now} actions={actions} />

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
        />
        <main className="mc-main">
          <Toolbar
            view={view}
            setView={(v) => uiStore.patch({ view: v })}
            query={query}
            setQuery={setQuery}
            filter={filter}
            setFilter={(f) => uiStore.patch({ filter: f })}
            model={model}
            previewOpen={previewOpen}
            togglePreview={() => uiStore.patch((u) => ({ preview: { ...u.preview, [view]: !previewOpen } }))}
            recap={recap}
          />
          <RecapBanner model={model} recap={recap} filter={filter} setFilter={(f) => uiStore.patch({ filter: f })} />
          <div className="mc-stage">{stage}</div>
        </main>
        {previewOpen ? (
          <PreviewPane
            model={model}
            projectId={effectivePreviewProject}
            setProjectId={setPreviewProject}
            onClose={() => uiStore.patch((u) => ({ preview: { ...u.preview, [view]: false } }))}
          />
        ) : null}
      </div>
    </I18n.Provider>
  )
}
