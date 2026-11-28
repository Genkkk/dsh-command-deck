import React from 'react'
import { useT } from '../i18n.js'
import { previewStore, uiStore, usePersisted } from '../storage.js'
import { EmptyState, Select } from './common.jsx'
import { Icon } from './icons.jsx'

function normalizeUrl(raw) {
  let value = raw.trim()
  if (!value) return null
  if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(value) || /^[\w.-]+:\d+/.test(value)) value = `http://${value}`
  else if (!/^https?:\/\//i.test(value)) value = `https://${value}`
  try {
    const url = new URL(value)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    return url.toString()
  } catch {
    return null
  }
}

function urlLabel(url) {
  try {
    const u = new URL(url)
    const path = u.pathname === '/' ? '' : u.pathname
    return `${u.host}${path}`
  } catch {
    return url
  }
}

export function PreviewPane({ model, projectId, setProjectId, onClose }) {
  const t = useT()
  const width = usePersisted(uiStore, (u) => u.previewWidth)
  const entry = usePersisted(previewStore, (p) => (projectId ? p[projectId] : undefined))
  const urls = entry?.urls ?? []
  const active = Math.min(entry?.active ?? 0, Math.max(0, urls.length - 1))
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState('')
  const [invalid, setInvalid] = React.useState(false)
  const [nonce, setNonce] = React.useState(0)
  const [dragging, setDragging] = React.useState(false)
  const project = model.projects.find((p) => p.id === projectId)

  React.useEffect(() => {
    setAdding(false)
    setDraft('')
    setInvalid(false)
  }, [projectId])

  const write = (fn) => previewStore.set((all) => ({ ...all, [projectId]: fn(all[projectId] ?? { urls: [], active: 0 }) }))

  const submit = (event) => {
    event.preventDefault()
    const url = normalizeUrl(draft)
    if (!url) {
      setInvalid(true)
      return
    }
    write((e) => {
      const existing = e.urls.indexOf(url)
      if (existing >= 0) return { ...e, active: existing }
      return { urls: [...e.urls, url], active: e.urls.length }
    })
    setDraft('')
    setAdding(false)
  }

  const remove = (index) => write((e) => {
    const next = e.urls.filter((_, i) => i !== index)
    return { urls: next, active: Math.max(0, Math.min(e.active, next.length - 1)) }
  })

  const beginResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startW = width
    const target = event.currentTarget
    target.setPointerCapture?.(event.pointerId)
    setDragging(true)
    const max = Math.max(320, window.innerWidth * 0.7)
    const onMove = (e) => uiStore.patch({ previewWidth: Math.round(Math.max(300, Math.min(max, startW + (startX - e.clientX)))) })
    const onUp = () => {
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerup', onUp)
      target.removeEventListener('pointercancel', onUp)
      setDragging(false)
    }
    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerup', onUp)
    target.addEventListener('pointercancel', onUp)
  }

  const url = urls[active]
  return (
    <aside className="mc-preview" style={{ width }} aria-label={t('preview.title')}>
      <span
        className="mc-preview__resize"
        data-active={dragging ? '' : undefined}
        role="separator"
        aria-orientation="vertical"
        aria-label={t('preview.resize')}
        title={t('preview.resize')}
        onPointerDown={beginResize}
      />
      <div className="mc-preview__head">
        <Icon name="preview" size={16} />
        <Select label={t('preview.title')} value={projectId ?? ''} onChange={(id) => setProjectId(id || null)}>
          {!project ? <option value="">{t('preview.title')}</option> : null}
          {model.projects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
        </Select>
        {url ? (
          <>
            <button type="button" className="mc-icon-btn" title={t('preview.reload')} aria-label={t('preview.reload')} onClick={() => setNonce((n) => n + 1)}>
              <Icon name="reload" size={15} />
            </button>
            <a className="mc-icon-btn" href={url} target="_blank" rel="noreferrer" title={t('preview.openExternal')} aria-label={t('preview.openExternal')}>
              <Icon name="external" size={15} />
            </a>
          </>
        ) : null}
        <button type="button" className="mc-icon-btn" title={t('preview.close')} aria-label={t('preview.close')} onClick={onClose}>
          <Icon name="close" size={15} />
        </button>
      </div>
      {project ? (
        <>
          <div className="mc-preview__tabs" role="tablist">
            {urls.map((u, i) => (
              <button key={u} type="button" role="tab" className="mc-utab" aria-selected={i === active} title={u} onClick={() => write((e) => ({ ...e, active: i }))}>
                {urlLabel(u)}
                <span
                  className="mc-utab__x"
                  role="button"
                  aria-label={t('preview.remove')}
                  title={t('preview.remove')}
                  onClick={(e) => {
                    e.stopPropagation()
                    remove(i)
                  }}
                >
                  <Icon name="close" size={11} />
                </span>
              </button>
            ))}
            {urls.length > 0 && !adding ? (
              <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('preview.add')} aria-label={t('preview.add')} onClick={() => setAdding(true)}>
                <Icon name="plus" size={14} />
              </button>
            ) : null}
          </div>
          {adding || urls.length === 0 ? (
            <form className="mc-urlform" onSubmit={submit}>
              <input
                autoFocus={adding}
                value={draft}
                aria-invalid={invalid}
                aria-label={t('preview.add')}
                placeholder={t('preview.addPlaceholder')}
                title={invalid ? t('preview.invalid') : undefined}
                onChange={(e) => {
                  setDraft(e.target.value)
                  setInvalid(false)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setAdding(false)
                }}
              />
              <button type="submit" className="mc-btn mc-btn--solid">{t('preview.save')}</button>
              {urls.length > 0 ? <button type="button" className="mc-btn" onClick={() => setAdding(false)}>{t('preview.cancel')}</button> : null}
            </form>
          ) : null}
          {url ? (
            <div className="mc-preview__frame" data-dragging={dragging ? '' : undefined}>
              <iframe
                key={`${url}#${nonce}`}
                src={url}
                title={urlLabel(url)}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
                allow="clipboard-read; clipboard-write; fullscreen"
              />
            </div>
          ) : (
            <EmptyState icon="preview" title={t('preview.empty.title')} body={t('preview.empty.body', { project: project.title })} />
          )}
        </>
      ) : (
        <EmptyState icon="preview" body={t('preview.noProject')} />
      )}
    </aside>
  )
}
