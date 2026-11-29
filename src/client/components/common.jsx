import React from 'react'
import { useT } from '../i18n.js'
import { pendingLabel, relativeTime } from '../model.js'
import { Icon } from './icons.jsx'
import { useDigest } from '../digest.js'

export function useElementWidth(ref) {
  const [width, setWidth] = React.useState(0)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    setWidth(el.getBoundingClientRect().width)
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) setWidth(entry.contentRect.width)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return width
}

export function StatusDot({ status }) {
  return <span className="mc-dot" data-status={status} />
}

export function agentMeta(t, agent, now) {
  if (agent.status === 'needs') return pendingLabel(t, agent.pending)
  if (agent.status === 'running') {
    if (agent.childRunning > 0) {
      return t('meta.subagentsRunning', { running: agent.childRunning, count: Math.max(agent.children.length, agent.childRunning) })
    }
    return t('meta.running')
  }
  if (agent.status === 'unread') return t('meta.replied', { time: relativeTime(t, agent.updatedAt, now) })
  return relativeTime(t, agent.updatedAt, now)
}

/** The board's atom: one agent, one click to its conversation. */
export function AgentChip({ agent, now, onOpen, onFull, compact }) {
  const t = useT()
  const meta = agentMeta(t, agent, now)
  // New replies carry their content right on the board; running work shows what it was asked.
  const wantsDigest = !compact && (agent.status === 'unread' || agent.status === 'running')
  const digest = useDigest(agent.id, agent.updatedAt, wantsDigest)
  const excerpt = agent.status === 'unread' ? digest?.response : agent.status === 'running' ? digest?.prompt : undefined
  return (
    <div
      className="mc-chip"
      role="button"
      tabIndex={0}
      data-status={agent.status}
      data-compact={compact ? '' : undefined}
      title={`${agent.title}\n${meta}${agent.changed ? `\n${t('meta.changed')}` : ''}${excerpt ? `\n\n${excerpt}` : ''}`}
      onClick={() => onOpen(agent)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(agent)
        }
      }}
    >
      <StatusDot status={agent.status} />
      <span className="mc-chip__body">
        <span className="mc-chip__title mc-ellipsis">{agent.title}</span>
        <span className="mc-chip__meta mc-ellipsis">{meta}</span>
        {excerpt ? <span className="mc-chip__excerpt" data-kind={agent.status}>{excerpt}</span> : null}
      </span>
      {onFull ? (
        <button
          type="button"
          className="mc-icon-btn mc-icon-btn--sm mc-chip__pop"
          aria-label={t('chip.open')}
          title={t('chip.open')}
          onClick={(event) => {
            event.stopPropagation()
            onFull(agent)
          }}
        >
          <Icon name="arrowUpRight" size={14} />
        </button>
      ) : <span />}
      {agent.changed ? <span className="mc-changed" aria-label={t('meta.changed')} /> : null}
    </div>
  )
}

export function EmptyState({ icon = 'board', title, body, children }) {
  return (
    <div className="mc-empty">
      <div className="mc-empty__box">
        <div className="mc-empty__art"><Icon name={icon} size={26} strokeWidth={1.3} /></div>
        {title ? <div className="mc-empty__title">{title}</div> : null}
        {body ? <div className="mc-empty__body">{body}</div> : null}
        {children}
      </div>
    </div>
  )
}

export function Heat({ counts }) {
  const total = counts.needs + counts.running + counts.unread + counts.idle
  if (total === 0) return null
  return (
    <div className="mc-heat" aria-hidden="true">
      {['needs', 'running', 'unread', 'idle'].map((s) =>
        counts[s] > 0 ? <span key={s} data-status={s} style={{ flex: counts[s] }} /> : null,
      )}
    </div>
  )
}

export function Select({ value, onChange, children, label, className }) {
  return (
    <span className={`mc-select-wrap ${className ?? ''}`}>
      <select className="mc-select" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
      <Icon name="chevronDown" size={12} />
    </span>
  )
}
