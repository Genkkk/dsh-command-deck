import React from 'react'
import { useT } from '../i18n.js'
import { matchesFilter, matchesQuery, relativeTime, STATUSES } from '../model.js'
import { uiStore, usePersisted } from '../storage.js'
import { AgentChip, EmptyState, Heat, StatusDot, useElementWidth } from './common.jsx'
import { Icon } from './icons.jsx'

const IDLE_PREVIEW = 2
const CELL_LIMIT = 4
const NARROW = 760

/** Filter the model down to visible projects with their visible agents grouped by column. */
export function useVisibleRows(model, query, filter) {
  return React.useMemo(() => {
    const rows = []
    for (const project of model.projects) {
      const projectHit = query ? matchesQuery(project, undefined, query) : true
      const titleHit = query
        ? project.title.toLowerCase().includes(query.toLowerCase()) || (project.path || '').toLowerCase().includes(query.toLowerCase())
        : true
      const agents = project.agents.filter(
        (a) => matchesFilter(a, filter) && (!query || titleHit || matchesQuery(project, a, query)),
      )
      if (!projectHit) continue
      if (filter !== 'all' && agents.length === 0) continue
      const groups = { needs: [], running: [], unread: [], idle: [] }
      for (const a of agents) groups[a.status].push(a)
      rows.push({ project, groups, agents })
    }
    return rows
  }, [model, query, filter])
}

function Cell({ status, agents, now, actions, project }) {
  const t = useT()
  const [expanded, setExpanded] = React.useState(false)
  const limit = status === 'idle' ? IDLE_PREVIEW : CELL_LIMIT
  const shown = expanded ? agents : agents.slice(0, limit)
  const rest = agents.length - shown.length
  return (
    <div className="mc-cell" data-status={status} data-filled={agents.length > 0 ? '' : undefined}>
      {agents.length === 0 ? <span className="mc-cell__empty">{t('cell.empty')}</span> : null}
      {shown.map((agent) => (
        <AgentChip
          key={agent.id}
          agent={agent}
          now={now}
          compact={status === 'idle'}
          onOpen={(a) => actions.open(a, project)}
          onFull={actions.openFull}
        />
      ))}
      {rest > 0 ? (
        <button
          type="button"
          className="mc-more"
          onClick={() => (status === 'idle' ? actions.selectProject(project.id) : setExpanded(true))}
        >
          {t('cell.more', { count: rest })}
        </button>
      ) : null}
    </div>
  )
}

function ProjectHead({ project, now, onSelect }) {
  const t = useT()
  return (
    <button type="button" className="mc-proj" onClick={() => onSelect(project.id)} title={project.path || project.title}>
      <span className="mc-proj__name">
        <span className="mc-ellipsis">{project.title}</span>
        <Icon name="chevronRight" size={13} />
      </span>
      {project.path ? <span className="mc-proj__path mc-ellipsis">{shortPath(project.path)}</span> : null}
      <span className="mc-proj__meta mc-ellipsis">
        {project.lastActivity ? relativeTime(t, project.lastActivity, now) : ''}
      </span>
      <Heat counts={project.counts} />
    </button>
  )
}

export function shortPath(path) {
  if (!path) return ''
  const home = path.match(/^\/(Users|home)\/[^/]+/)
  return home ? `~${path.slice(home[0].length)}` : path
}

function Matrix({ rows, totals, now, actions, head = true, filter, setFilter }) {
  const t = useT()
  return (
    <div className="mc-matrix" role="table">
      {head ? <div className="mc-matrix__head" role="columnheader">{t('col.project')}</div> : null}
      {head && STATUSES.map((s) => (
        <div key={s} className="mc-matrix__head" role="columnheader" data-status={s} data-hot={s === 'needs' && totals.needs > 0 ? '' : undefined}>
          <StatusFilter status={s} count={totals[s]} filter={filter} setFilter={setFilter} />
        </div>
      ))}
      {rows.map(({ project, groups }) => (
        <div key={project.id} className="mc-row" role="row">
          <ProjectHead project={project} now={now} onSelect={actions.selectProject} />
          {STATUSES.map((s) => (
            <Cell key={s} status={s} agents={groups[s]} now={now} actions={actions} project={project} />
          ))}
        </div>
      ))}
    </div>
  )
}

/** A status label that doubles as the board's filter: click to show only that column, again to clear. */
export function StatusFilter({ status, count, filter, setFilter }) {
  const t = useT()
  const on = filter === status
  return (
    <button
      type="button"
      className="mc-colfilter"
      data-status={status}
      aria-pressed={on}
      title={on ? t('filter.clear') : t('filter.only', { name: t(`col.${status}`) })}
      onClick={() => setFilter?.(on ? 'all' : status)}
    >
      <StatusDot status={status} />
      <span>{t(`col.${status}`)}</span>
      <span className="mc-count">{count}</span>
      {on ? <Icon name="close" size={11} /> : null}
    </button>
  )
}

function Cards({ rows, now, actions }) {
  const t = useT()
  return (
    <div className="mc-cards">
      {rows.map(({ project, groups }) => (
        <div key={project.id} className="mc-pcard">
          <ProjectHead project={project} now={now} onSelect={actions.selectProject} />
          {STATUSES.map((s) => {
            const list = groups[s]
            if (list.length === 0) return null
            const shown = s === 'idle' ? [] : list.slice(0, CELL_LIMIT)
            return (
              <div key={s} className="mc-pcard__group">
                <div className="mc-pcard__label">
                  <StatusDot status={s} />
                  {t(`col.${s}`)}
                  <span className="mc-count">{list.length}</span>
                </div>
                {shown.map((agent) => (
                  <AgentChip key={agent.id} agent={agent} now={now} onOpen={(a) => actions.open(a, project)} onFull={actions.openFull} />
                ))}
                {list.length > shown.length && s !== 'idle' ? (
                  <button type="button" className="mc-more" onClick={() => actions.selectProject(project.id)}>
                    {t('cell.more', { count: list.length - shown.length })}
                  </button>
                ) : null}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export function Board({ model, query, filter, now, actions, setFilter }) {
  const t = useT()
  const ref = React.useRef(null)
  const width = useElementWidth(ref)
  const rows = useVisibleRows(model, query, filter)
  const totals = model.totals

  const fold = !query && filter === 'all'
  const activeRows = fold ? rows.filter((r) => !r.project.dormant) : rows
  const dormantRows = fold ? rows.filter((r) => r.project.dormant) : []
  const dormantOpen = usePersisted(uiStore, (u) => u.dormantOpen)
  const narrow = width > 0 && width < NARROW
  const renderRows = (list, head) =>
    narrow ? <Cards rows={list} now={now} actions={actions} /> : <Matrix rows={list} totals={totals} now={now} actions={actions} head={head} filter={filter} setFilter={setFilter} />

  const filterBar = (narrow || rows.length === 0 || activeRows.length === 0) && model.projects.length > 0 ? (
    <div className="mc-filterbar" role="group">
      {STATUSES.map((s) => (
        <StatusFilter key={s} status={s} count={model.totals[s]} filter={filter} setFilter={setFilter} />
      ))}
    </div>
  ) : null

  let content
  if (model.projects.length === 0) {
    content = <EmptyState icon="folder" title={t('empty.noProjects.title')} body={t('empty.noProjects.body')} />
  } else if (rows.length === 0) {
    content = <EmptyState icon="search" title={query ? t('empty.noMatch', { query }) : t('empty.filter')} />
  } else {
    content = (
      <>
        {activeRows.length > 0 ? renderRows(activeRows, true) : null}
        {dormantRows.length > 0 ? (
          <section className="mc-dormant" data-open={dormantOpen ? '' : undefined}>
            <button type="button" className="mc-dormant__bar" aria-expanded={dormantOpen} onClick={() => uiStore.patch({ dormantOpen: !dormantOpen })}>
              <Icon name="chevronDown" size={14} />
              <span className="mc-dormant__title">{t('dormant.title', { count: dormantRows.length })}</span>
              {!dormantOpen ? (
                <span className="mc-dormant__names mc-ellipsis">{dormantRows.map((r) => r.project.title).join(' · ')}</span>
              ) : null}
              <span className="mc-dormant__hint">{dormantOpen ? t('dormant.collapse') : t('dormant.expand')}</span>
            </button>
            {dormantOpen ? <div className="mc-dormant__body">{renderRows(dormantRows, activeRows.length === 0)}</div> : null}
          </section>
        ) : null}
      </>
    )
  }
  return (
    <div ref={ref} className="mc-board mc-scroll">
      {filterBar}
      {content}
    </div>
  )
}
