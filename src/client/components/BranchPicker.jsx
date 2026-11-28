import React from 'react'
import { useT } from '../i18n.js'
import { gitStatus, gitSwitch } from '../git.js'
import { relativeTime } from '../model.js'
import { Icon } from './icons.jsx'

const POLL_MS = 20000

/** Current Git branch of a working directory, with a searchable switcher. */
export function BranchPicker({ cwd, busy }) {
  const t = useT()
  const [state, setState] = React.useState(null)
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [pending, setPending] = React.useState(null)
  const [error, setError] = React.useState(null)
  const [active, setActive] = React.useState(0)
  const rootRef = React.useRef(null)
  const inputRef = React.useRef(null)

  const refresh = React.useCallback(async (signal) => {
    if (!cwd) return
    try {
      const result = await gitStatus(cwd, signal)
      if (!signal?.aborted) setState(result)
    } catch {
      /* aborted */
    }
  }, [cwd])

  React.useEffect(() => {
    setState(null)
    const controller = new AbortController()
    refresh(controller.signal)
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') refresh(controller.signal)
    }, POLL_MS)
    return () => {
      controller.abort()
      window.clearInterval(id)
    }
  }, [refresh])

  React.useEffect(() => {
    if (!open) return undefined
    refresh()
    setQuery('')
    setError(null)
    setActive(0)
    window.requestAnimationFrame(() => inputRef.current?.focus())
    const onDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [open, refresh])

  if (!cwd || state === null || !state.ok || !state.repo) return null

  const label = state.branch ?? (state.head ? `@${state.head}` : '?')
  const q = query.trim()
  const branches = (state.branches ?? []).filter((b) => !q || b.name.toLowerCase().includes(q.toLowerCase()))
  const exact = (state.branches ?? []).some((b) => b.name === q)
  const items = branches.map((b) => ({ kind: 'switch', name: b.name, committedAt: b.committedAt }))
  if (q && !exact) items.push({ kind: 'create', name: q })

  const choose = async (item) => {
    if (!item || pending) return
    if (item.kind === 'switch' && item.name === state.branch) {
      setOpen(false)
      return
    }
    setPending(item.name)
    setError(null)
    const result = await gitSwitch(cwd, item.name, item.kind === 'create')
    setPending(null)
    if (result.repo) setState({ ...result, ok: true })
    if (result.ok) setOpen(false)
    else setError(result.message || t(`git.error.${result.error}`) || result.error)
  }

  const onKey = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => Math.min(items.length - 1, i + 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => Math.max(0, i - 1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      choose(items[active])
    }
  }

  return (
    <span className="mc-branch" ref={rootRef}>
      <button
        type="button"
        className="mc-branch__btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        title={`${t('git.branch')}: ${label}${state.dirty ? ` · ${t('git.dirty', { count: state.dirty })}` : ''}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Icon name="branch" size={13} />
        <span className="mc-ellipsis">{label}</span>
        {state.dirty ? <span className="mc-branch__dirty" aria-label={t('git.dirty', { count: state.dirty })} /> : null}
      </button>
      {open ? (
        <div className="mc-branch__pop" role="dialog" aria-label={t('git.switch')}>
          <input
            ref={inputRef}
            className="mc-branch__search"
            value={query}
            placeholder={t('git.search')}
            aria-label={t('git.search')}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
              setError(null)
            }}
            onKeyDown={onKey}
          />
          {busy ? <div className="mc-branch__note" data-tone="warn">{t('git.busy')}</div> : null}
          {state.dirty ? <div className="mc-branch__note">{t('git.dirtyNote', { count: state.dirty })}</div> : null}
          <ul className="mc-branch__list" role="listbox">
            {items.length === 0 ? <li className="mc-branch__empty">{t('git.none')}</li> : null}
            {items.map((item, i) => (
              <li
                key={`${item.kind}:${item.name}`}
                role="option"
                aria-selected={i === active}
                className="mc-branch__item"
                data-current={item.kind === 'switch' && item.name === state.branch ? '' : undefined}
                onPointerEnter={() => setActive(i)}
                onClick={() => choose(item)}
              >
                <span className="mc-branch__mark">
                  {item.kind === 'create' ? <Icon name="plus" size={12} /> : item.name === state.branch ? <Icon name="check" size={12} /> : null}
                </span>
                <span className="mc-ellipsis">
                  {item.kind === 'create' ? t('git.create', { name: item.name }) : item.name}
                </span>
                <span className="mc-branch__time">
                  {pending === item.name ? t('git.switching') : item.committedAt ? relativeTime(t, item.committedAt) : ''}
                </span>
              </li>
            ))}
          </ul>
          {error ? <div className="mc-branch__error" role="alert">{error}</div> : null}
        </div>
      ) : null}
    </span>
  )
}
