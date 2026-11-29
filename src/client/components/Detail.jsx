import React from 'react'
import { useT } from '../i18n.js'
import { matchesFilter, matchesQuery, pendingLabel, relativeTime } from '../model.js'
import { refreshProjections } from '../runtime.js'
import { useActivity } from '../activity.js'
import { shortPath } from './Board.jsx'
import { EmptyState, StatusDot } from './common.jsx'
import { Icon } from './icons.jsx'

const EMPTY = Object.freeze({})

/** Full projection values for one Session, fetched on first use without opening it. */
function useProjectionValues(useSessions, sessionId, enabled = true) {
  const values = useSessions((list) => list.projectionsBySession?.[sessionId]?.values ?? EMPTY)
  const state = useSessions((list) => list.projectionsBySession?.[sessionId]?.state ?? 'idle')
  const summaryValues = useSessions((list) => list.byId?.[sessionId]?.projectionValues ?? EMPTY)
  React.useEffect(() => {
    if (enabled && sessionId) refreshProjections(sessionId)
  }, [sessionId, enabled])
  const merged = React.useMemo(() => ({ ...values, ...summaryValues }), [values, summaryValues])
  return { values: merged, loading: enabled && (state === 'idle' || state === 'loading') && values === EMPTY }
}

function lastTurn(outline) {
  if (!Array.isArray(outline) || outline.length === 0) return undefined
  return outline[outline.length - 1]
}

function lastPrompt(outline) {
  if (!Array.isArray(outline)) return undefined
  for (let i = outline.length - 1; i >= 0; i -= 1) if (outline[i].prompt) return outline[i].prompt
  return undefined
}

function lastResponse(outline) {
  if (!Array.isArray(outline)) return undefined
  for (let i = outline.length - 1; i >= 0; i -= 1) if (outline[i].response) return outline[i].response
  return undefined
}

function TreeNode({ node, project, useSessions, statusOfChild, actions, depth }) {
  const t = useT()
  const [open, setOpen] = React.useState(false)
  const { values, loading } = useProjectionValues(useSessions, node.id, open)
  const timing = values.subagentTiming
  const children = Array.isArray(values.subagentCatalog) ? values.subagentCatalog : []
  const status = statusOfChild(node.id, node.status)
  let meta = ''
  if (status === 'running') meta = t('tree.running')
  else if (timing?.lastTurnCompleted === false) meta = t('tree.failed')
  else if (timing?.lastTurnCompleted === true) meta = t('tree.done')
  return (
    <li className="mc-tree__node">
      <div className="mc-tree__row">
        <button
          type="button"
          className="mc-tree__toggle"
          aria-expanded={open}
          aria-label={open ? t('tree.collapse') : t('tree.expand')}
          title={open ? t('tree.collapse') : t('tree.expand')}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name="chevronRight" size={12} />
        </button>
        <StatusDot status={status} />
        <button type="button" className="mc-tree__label mc-ellipsis" title={node.label} onClick={() => actions.open({ id: node.id, label: node.label }, project)}>
          {node.label}
        </button>
        {node.mode && node.mode !== 'unknown' ? <span className="mc-tree__mode">{node.mode}</span> : null}
        {meta ? <span className="mc-tree__meta">{meta}</span> : null}
      </div>
      {open ? (
        loading ? (
          <div className="mc-tree__note">{t('tree.loading')}</div>
        ) : children.length === 0 ? (
          <div className="mc-tree__note">{t('tree.none')}</div>
        ) : (
          <ul className="mc-tree">
            {children.map((c) => (
              <TreeNode
                key={c.id}
                node={{ id: c.id, label: c.label || c.id.slice(0, 8), mode: c.mode, status: 'idle' }}
                project={project}
                useSessions={useSessions}
                statusOfChild={statusOfChild}
                actions={actions}
                depth={depth + 1}
              />
            ))}
          </ul>
        )
      ) : null}
    </li>
  )
}

export function SubagentTree({ agent, project, useSessions, useSessionStatus, actions }) {
  const statusMap = useSessionStatus((v) => v)
  const byId = useSessions((l) => l.byId)
  const activity = useActivity()
  const statusOfChild = React.useCallback(
    (id, fallback) => {
      const st = statusMap?.get?.(id)
      if (st?.pendingInteraction) return 'needs'
      if (st?.running ?? byId?.[id]?.running) return 'running'
      if (activity.runningIds.has(id) || (activity.descendants.get(id) ?? 0) > 0) return 'running'
      if (st?.completionUnread) return 'unread'
      return fallback === 'running' ? 'idle' : fallback
    },
    [statusMap, byId, activity],
  )
  return (
    <ul className="mc-tree">
      {agent.children.map((c) => (
        <TreeNode key={c.id} node={c} project={project} useSessions={useSessions} statusOfChild={statusOfChild} actions={actions} depth={0} />
      ))}
    </ul>
  )
}

export function AgentCard({ agent, project, now, props, actions }) {
  const t = useT()
  const { values, loading } = useProjectionValues(props.useSessions, agent.id)
  const todos = Array.isArray(values.todos) ? values.todos : []
  const done = todos.filter((x) => x.status === 'completed').length
  const current = todos.find((x) => x.status === 'in_progress')
  const outline = values.turnOutline
  const prompt = lastPrompt(outline)
  const reply = lastResponse(outline)
  const goal = values.goal?.goal?.objective ?? agent.goal
  const status = agent.status
  const badge =
    status === 'needs' ? pendingLabel(t, agent.pending) : t(`col.${status}`)
  return (
    <article className="mc-acard" data-status={status}>
      <div className="mc-acard__top">
        <span className="mc-badge" data-status={status}><StatusDot status={status} />{badge}</span>
        {agent.changed ? <span className="mc-badge" style={{ color: 'var(--mc-accent)' }}>{t('filter.changed')}</span> : null}
        <span className="mc-acard__time">{relativeTime(t, agent.updatedAt, now)}</span>
      </div>
      <h3 className="mc-acard__title" title={agent.title}>{agent.title}</h3>
      <div className="mc-facts">
        {goal ? (
          <div className="mc-fact"><span className="mc-fact__k">{t('card.goal')}</span><span className="mc-fact__v"><strong>{goal}</strong></span></div>
        ) : null}
        {current ? (
          <div className="mc-fact"><span className="mc-fact__k">{t('card.now')}</span><span className="mc-fact__v"><strong>{current.content}</strong></span></div>
        ) : null}
        {!current && prompt ? (
          <div className="mc-fact"><span className="mc-fact__k">{t('card.lastAsk')}</span><span className="mc-fact__v">{prompt}</span></div>
        ) : null}
        {reply && status !== 'running' ? (
          <div className="mc-fact"><span className="mc-fact__k">{t('card.lastReply')}</span><span className="mc-fact__v">{reply}</span></div>
        ) : null}
        {loading && !goal && !prompt ? (
          <div style={{ display: 'grid', gap: 6 }} aria-label={t('card.loading')}>
            <div className="mc-skeleton" style={{ width: '80%' }} />
            <div className="mc-skeleton" style={{ width: '55%' }} />
          </div>
        ) : null}
      </div>
      {todos.length > 0 ? (
        <div className="mc-progress">
          <div className="mc-progress__bar"><div className="mc-progress__fill" style={{ width: `${(done / todos.length) * 100}%` }} /></div>
          <span className="mc-count">{t('card.progress', { done, total: todos.length })}</span>
        </div>
      ) : null}
      {agent.children.length > 0 ? (
        <div>
          <div className="mc-section__head" style={{ marginBottom: 4 }}>
            {t('card.subagents')}
            <span className="mc-count">{agent.children.length}</span>
          </div>
          <SubagentTree agent={agent} project={project} useSessions={props.useSessions} useSessionStatus={props.useSessionStatus} actions={actions} />
        </div>
      ) : null}
      <div className="mc-acard__foot">
        <button type="button" className="mc-btn" onClick={() => actions.open(agent, project)}>
          <Icon name="cockpit" size={14} />{t('card.cockpit')}
        </button>
        <button type="button" className="mc-btn" onClick={() => actions.preview(agent, project)} title={t('preview.toggle')}>
          <Icon name="preview" size={14} />{t('card.preview')}
        </button>
        <button type="button" className="mc-btn" onClick={() => actions.openFull(agent)}>
          <Icon name="arrowUpRight" size={14} />{t('card.open')}
        </button>
      </div>
    </article>
  )
}

function IdleRow({ agent, project, now, onOpen, archived }) {
  const t = useT()
  return (
    <button type="button" className="mc-idle-row" data-archived={archived ? '' : undefined} onClick={() => onOpen(agent, project)}>
      <StatusDot status={agent.status} />
      <span className="mc-ellipsis">{agent.title}</span>
      {agent.children.length > 0 ? <span className="mc-muted mc-count">↳ {agent.children.length}</span> : <span />}
      <span className="mc-muted">{relativeTime(t, agent.updatedAt, now)}</span>
    </button>
  )
}

export function ProjectDetail({ project, props, now, query, filter, setFilter, actions, showArchived, setShowArchived }) {
  const t = useT()
  const [idleOpen, setIdleOpen] = React.useState(false)
  const visible = project.agents.filter((a) => matchesFilter(a, filter) && matchesQuery(project, a, query))
  const active = visible.filter((a) => a.status !== 'idle')
  const idle = visible.filter((a) => a.status === 'idle')
  return (
    <div className="mc-detail mc-scroll">
      <div className="mc-detail__inner">
        <button type="button" className="mc-back" onClick={() => actions.selectProject(null)}>
          <Icon name="chevronLeft" size={14} />{t('project.back')}
        </button>
        <header className="mc-detail__head">
          <div style={{ minWidth: 0 }}>
            <h2 className="mc-detail__title mc-ellipsis">{project.title}</h2>
            {project.path ? <div className="mc-detail__path mc-ellipsis" title={project.path}>{shortPath(project.path)}</div> : null}
          </div>
          <div className="mc-detail__actions">
            {project.id !== '__ungrouped__' ? (
              <button type="button" className="mc-btn mc-btn--outline" onClick={() => actions.newSession(project)}>
                <Icon name="plus" size={14} />{t('project.newSession')}
              </button>
            ) : null}
            <button type="button" className="mc-btn mc-btn--solid" onClick={() => actions.pop(project)}>
              <Icon name="cockpit" size={14} />{t('project.openCockpit')}
            </button>
          </div>
        </header>
        <div className="mc-stats">
          {['needs', 'running', 'unread', 'idle'].map((s) => (
            <button
              key={s}
              type="button"
              className="mc-stat"
              data-status={s}
              aria-pressed={filter === s}
              title={filter === s ? t('filter.clear') : t('filter.only', { name: t(`col.${s}`) })}
              onClick={() => setFilter(filter === s ? 'all' : s)}
            >
              <StatusDot status={s} />
              <div>
                <div className="mc-stat__n">{project.counts[s]}</div>
                <div className="mc-stat__l">{t(`col.${s}`)}</div>
              </div>
            </button>
          ))}
        </div>
        <section className="mc-section">
          <div className="mc-section__head">{t('project.active')}<span className="mc-count">{active.length}</span></div>
          {active.length === 0 ? (
            <div className="mc-empty-note">{t('project.noActive')}</div>
          ) : (
            <div className="mc-agents">
              {active.map((agent) => (
                <AgentCard key={agent.id} agent={agent} project={project} now={now} props={props} actions={actions} />
              ))}
            </div>
          )}
        </section>
        {idle.length > 0 ? (
          <section className="mc-section">
            <button type="button" className="mc-section__head" aria-expanded={idleOpen} onClick={() => setIdleOpen((v) => !v)}>
              <Icon name="chevronDown" size={13} />{t('project.idle', { count: idle.length })}
            </button>
            {idleOpen ? (
              <div className="mc-idle-list">
                {idle.map((a) => <IdleRow key={a.id} agent={a} project={project} now={now} onOpen={actions.open} />)}
              </div>
            ) : null}
          </section>
        ) : null}
        {project.archived.length > 0 ? (
          <section className="mc-section">
            <button type="button" className="mc-section__head" aria-expanded={showArchived} onClick={() => setShowArchived(!showArchived)}>
              <Icon name="chevronDown" size={13} />{t('project.archived', { count: project.archived.length })}
            </button>
            {showArchived ? (
              <div className="mc-idle-list">
                {project.archived.map((a) => <IdleRow key={a.id} agent={a} project={project} now={now} onOpen={actions.open} archived />)}
              </div>
            ) : null}
          </section>
        ) : null}
        {project.agents.length === 0 && project.archived.length === 0 ? (
          <EmptyState icon="sessions" title={t('cockpit.noSession')}>
            <button type="button" className="mc-btn mc-btn--solid" onClick={() => actions.newSession(project)}>{t('cockpit.startSession')}</button>
          </EmptyState>
        ) : null}
      </div>
    </div>
  )
}
