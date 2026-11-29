import React from 'react'
import { useT } from '../i18n.js'
import { duration, relativeTime } from '../model.js'
import { presenceStore, uiStore, usePersisted } from '../storage.js'
import { projectStatus } from './Cockpit.jsx'
import { StatusDot } from './common.jsx'
import { Icon } from './icons.jsx'

export function Rail({ model, selected, onSelect, collapsed, now, glow }) {
  const t = useT()
  const dormantOpen = usePersisted(uiStore, (u) => u.dormantOpen)
  const awake = model.projects.filter((p) => !p.dormant || p.id === selected)
  const dormant = model.projects.filter((p) => p.dormant && p.id !== selected)
  const toggle = () => uiStore.patch((u) => ({ railCollapsed: !u.railCollapsed }))
  if (collapsed) {
    return (
      <nav className="mc-rail" data-collapsed="" aria-label={t('rail.title')}>
        <div className="mc-rail__head">
          <button type="button" className="mc-icon-btn" onClick={toggle} title={t('rail.expand')} aria-label={t('rail.expand')}>
            <Icon name="sidebar" size={16} />
          </button>
        </div>
        <div className="mc-rail__mini mc-scroll">
          {(dormantOpen ? model.projects : awake).map((p) => (
            <button
              key={p.id}
              type="button"
              className="mc-rail__mini-item"
              data-glow={glow?.get(p.id) ?? undefined}
              aria-current={selected === p.id}
              title={p.title}
              onClick={() => onSelect(selected === p.id ? null : p.id)}
            >
              {(p.title.trim()[0] || '?').toUpperCase()}
              {projectStatus(p) !== 'idle' ? <StatusDot status={projectStatus(p)} /> : null}
            </button>
          ))}
        </div>
      </nav>
    )
  }
  const renderItems = (list) => (
    <>
        {list.map((p) => (
            <button key={p.id} type="button" className="mc-rail__item" data-glow={glow?.get(p.id) ?? undefined} data-open={glow?.has(p.id) ? '' : undefined} aria-current={selected === p.id} onClick={() => onSelect(p.id)} title={p.path || p.title}>
              {p.changed > 0 ? <span className="mc-rail__changed" /> : null}
              <span className="mc-rail__name mc-ellipsis">{p.title}</span>
              <Pips counts={p.counts} />
              <span className="mc-rail__sub">
                <span className="mc-ellipsis">
                  {p.agents.length > 0 ? relativeTime(t, p.lastActivity, now) : '—'}
                </span>
              </span>
            </button>
          ))}
      </>
  )
  return (
    <nav className="mc-rail" aria-label={t('rail.title')}>
      <div className="mc-rail__head">
        <span className="mc-rail__title">{t('rail.title')}</span>
        <button type="button" className="mc-icon-btn" onClick={toggle} title={t('rail.collapse')} aria-label={t('rail.collapse')}>
          <Icon name="sidebar" size={16} />
        </button>
      </div>
      <div className="mc-rail__list mc-scroll">
        <button type="button" className="mc-rail__item" aria-current={selected === null} onClick={() => onSelect(null)}>
          <span className="mc-rail__name">{t('rail.all')}</span>
          <Pips counts={model.totals} />
        </button>
        {renderItems(awake)}
        {dormant.length > 0 ? (
          <>
            <button type="button" className="mc-rail__group" aria-expanded={dormantOpen} onClick={() => uiStore.patch({ dormantOpen: !dormantOpen })}>
              <Icon name="chevronDown" size={12} />
              {t('dormant.rail', { count: dormant.length })}
            </button>
            {dormantOpen ? renderItems(dormant) : null}
          </>
        ) : null}
      </div>
    </nav>
  )
}

function Pips({ counts }) {
  return (
    <span className="mc-rail__pips">
      {['needs', 'running', 'unread'].map((s) =>
        counts[s] > 0 ? <span key={s} className="mc-pip" data-status={s}>{counts[s]}</span> : null,
      )}
    </span>
  )
}

export function RecapBanner({ model, recap, filter, setFilter }) {
  const t = useT()
  if (!recap) return null
  const changed = []
  for (const p of model.projects) for (const a of p.agents) if (a.changed) changed.push(a)
  const by = { needs: 0, running: 0, unread: 0 }
  for (const a of changed) if (by[a.status] !== undefined) by[a.status] += 1
  const away = duration(t, (recap.at ?? Date.now()) - recap.since)
  const ack = () => {
    presenceStore.patch({ recap: null })
    if (filter === 'changed') setFilter('all')
  }
  return (
    <div className="mc-recap" role="status">
      <span className="mc-recap__icon"><Icon name="spark" size={15} /></span>
      <div className="mc-recap__text">
        <span className="mc-recap__title">{t('recap.welcome')}</span>
        <span className="mc-recap__body">
          <span>{changed.length > 0 ? t('recap.away', { duration: away, count: changed.length }) : t('recap.none', { duration: away })}</span>
          {['needs', 'unread', 'running'].map((s) =>
            by[s] > 0 ? (
              <span key={s} className="mc-recap__stat"><StatusDot status={s} />{t(`recap.${s}`, { count: by[s] })}</span>
            ) : null,
          )}
        </span>
      </div>
      <div className="mc-recap__actions">
        {changed.length > 0 ? (
          <button type="button" className="mc-btn mc-btn--outline" aria-pressed={filter === 'changed'} onClick={() => setFilter(filter === 'changed' ? 'all' : 'changed')}>
            {filter === 'changed' ? t('recap.showAll') : t('recap.showChanged')}
          </button>
        ) : null}
        <button type="button" className="mc-btn mc-btn--solid" onClick={ack}>
          <Icon name="check" size={14} />{t('recap.ack')}
        </button>
      </div>
    </div>
  )
}
