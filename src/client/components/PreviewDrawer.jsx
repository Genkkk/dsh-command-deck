import React from 'react'
import { useT } from '../i18n.js'
import { openPreview, service } from '../runtime.js'
import { previewStore, usePersisted } from '../storage.js'
import { EmptyState } from './common.jsx'
import { Icon } from './icons.jsx'

// Stable module-level options for Harness's own file-tree Factory.
const TREE_OPTIONS = { fallback: null }
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico)$/i
const RICH_EXT = /\.(md|markdown|pdf|docx?|xlsx?|pptx?|ipynb|html?|csv)$/i
const TEXT_LIMIT = 2000

function normalizeUrl(raw) {
  let value = raw.trim()
  if (!value) return null
  if (/^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(value) || /^[\w.-]+:\d+/.test(value)) value = `http://${value}`
  else if (!/^https?:\/\//i.test(value)) value = `https://${value}`
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null
  } catch {
    return null
  }
}

function urlLabel(url) {
  try {
    const u = new URL(url)
    return `${u.host}${u.pathname === '/' ? '' : u.pathname}`
  } catch {
    return url
  }
}

function workspaceFiles() {
  return service('remote')?.workspaceFiles
}

/* ───────────── web ───────────── */

function WebPane({ projectId, dragging }) {
  const t = useT()
  const entry = usePersisted(previewStore, (p) => p[projectId])
  const urls = entry?.urls ?? []
  const active = Math.min(entry?.active ?? 0, Math.max(0, urls.length - 1))
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState('')
  const [invalid, setInvalid] = React.useState(false)
  const [nonce, setNonce] = React.useState(0)
  const write = (fn) => previewStore.set((all) => ({ ...all, [projectId]: fn(all[projectId] ?? { urls: [], active: 0 }) }))
  const submit = (event) => {
    event.preventDefault()
    const url = normalizeUrl(draft)
    if (!url) return setInvalid(true)
    write((e) => {
      const i = e.urls.indexOf(url)
      return i >= 0 ? { ...e, active: i } : { urls: [...e.urls, url], active: e.urls.length }
    })
    setDraft('')
    setAdding(false)
  }
  const remove = (index) =>
    write((e) => {
      const next = e.urls.filter((_, i) => i !== index)
      return { urls: next, active: Math.max(0, Math.min(e.active, next.length - 1)) }
    })
  const url = urls[active]
  return (
    <>
      <div className="mc-drawer__bar">
        <div className="mc-drawer__tabs" role="tablist">
          {urls.map((u, i) => (
            <button key={u} type="button" role="tab" className="mc-utab" aria-selected={i === active} title={u} onClick={() => write((e) => ({ ...e, active: i }))}>
              {urlLabel(u)}
              <span className="mc-utab__x" role="button" aria-label={t('preview.remove')} title={t('preview.remove')} onClick={(e) => { e.stopPropagation(); remove(i) }}>
                <Icon name="close" size={11} />
              </span>
            </button>
          ))}
          {urls.length > 0 && !adding ? (
            <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('preview.add')} aria-label={t('preview.add')} onClick={() => setAdding(true)}>
              <Icon name="plus" size={13} />
            </button>
          ) : null}
        </div>
        {url ? (
          <>
            <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('preview.reload')} aria-label={t('preview.reload')} onClick={() => setNonce((n) => n + 1)}>
              <Icon name="reload" size={14} />
            </button>
            <a className="mc-icon-btn mc-icon-btn--sm" href={url} target="_blank" rel="noreferrer" title={t('preview.openExternal')} aria-label={t('preview.openExternal')}>
              <Icon name="external" size={14} />
            </a>
          </>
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
            onChange={(e) => { setDraft(e.target.value); setInvalid(false) }}
            onKeyDown={(e) => { if (e.key === 'Escape') setAdding(false) }}
          />
          <button type="submit" className="mc-btn mc-btn--solid">{t('preview.save')}</button>
          {urls.length > 0 ? <button type="button" className="mc-btn" onClick={() => setAdding(false)}>{t('preview.cancel')}</button> : null}
        </form>
      ) : null}
      {url ? (
        <div className="mc-drawer__frame" data-dragging={dragging ? '' : undefined}>
          <iframe
            key={`${url}#${nonce}`}
            src={url}
            title={urlLabel(url)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
            allow="clipboard-read; clipboard-write; fullscreen"
          />
        </div>
      ) : (
        <EmptyState icon="preview" title={t('preview.empty.title')} body={t('preview.empty.body')} />
      )}
    </>
  )
}

/* ───────────── files ───────────── */

function useDirectoryTree(sessionId) {
  const [levels, setLevels] = React.useState({})
  const [expanded, setExpanded] = React.useState([])
  const [states, setStates] = React.useState({})
  const load = React.useCallback(
    async (dir) => {
      const api = workspaceFiles()
      if (!api || !sessionId) {
        setStates((s) => ({ ...s, [dir]: { failure: 'unavailable' } }))
        return
      }
      setStates((s) => ({ ...s, [dir]: { loading: true } }))
      try {
        const result = await api.list(sessionId, dir || '.')
        if (result?.ok) {
          const value = result.value
          setLevels((l) => ({ ...l, [dir]: value.entries }))
          setStates((s) => {
            const { [dir]: _drop, ...rest } = s
            return value.truncated ? { ...rest, [dir]: { truncated: true } } : rest
          })
        } else {
          setStates((s) => ({ ...s, [dir]: { failure: result?.error?.message || result?.error?.code || 'error' } }))
        }
      } catch (error) {
        setStates((s) => ({ ...s, [dir]: { failure: String(error?.message ?? error) } }))
      }
    },
    [sessionId],
  )
  React.useEffect(() => {
    setLevels({})
    setExpanded([])
    setStates({})
    load('')
  }, [load])
  const entries = React.useMemo(() => {
    const out = []
    for (const [dir, list] of Object.entries(levels)) {
      for (const e of list) {
        const path = dir ? `${dir}/${e.name}` : e.name
        out.push({ path, name: e.name, meta: { kind: e.type, hidden: e.name.startsWith('.'), size: e.size } })
      }
    }
    return out
  }, [levels])
  const toggle = (entry, open) => {
    setExpanded((x) => (open ? [...x, entry.path] : x.filter((p) => p !== entry.path && !p.startsWith(`${entry.path}/`))))
    if (open && !levels[entry.path]) load(entry.path)
  }
  const reload = () => {
    const dirs = ['', ...expanded]
    setLevels({})
    dirs.forEach((d) => load(d))
  }
  return { entries, expanded, directories: states, toggle, reload }
}

function FileView({ sessionId, path }) {
  const t = useT()
  const [state, setState] = React.useState({ status: 'loading' })
  React.useEffect(() => {
    const api = workspaceFiles()
    const controller = new AbortController()
    let url
    setState({ status: 'loading' })
    ;(async () => {
      try {
        if (IMAGE_EXT.test(path)) {
          const result = await api.readBytes(sessionId, path, {}, controller.signal)
          if (!result?.ok) throw new Error(result?.error?.message || result?.error?.code)
          const type = /\.svg$/i.test(path) ? 'image/svg+xml' : undefined
          url = URL.createObjectURL(new Blob([result.value.data], type ? { type } : undefined))
          setState({ status: 'image', url })
        } else {
          const result = await api.read(sessionId, path, { offset: 1, limit: TEXT_LIMIT }, controller.signal)
          if (!result?.ok) throw new Error(result?.error?.message || result?.error?.code)
          setState({ status: 'text', text: result.value.text, eof: result.value.eof, lines: result.value.lines })
        }
      } catch (error) {
        if (!controller.signal.aborted) setState({ status: 'error', message: String(error?.message ?? error) })
      }
    })()
    return () => {
      controller.abort()
      if (url) URL.revokeObjectURL(url)
    }
  }, [sessionId, path])
  if (state.status === 'loading') return <div className="mc-drawer__note">{t('files.loading')}</div>
  if (state.status === 'error') return <div className="mc-drawer__note" data-tone="error">{t('files.unreadable')}<br />{state.message}</div>
  if (state.status === 'image') return <div className="mc-file__image"><img src={state.url} alt={path} /></div>
  const lines = state.text.split('\n')
  return (
    <div className="mc-file__code mc-scroll">
      <pre>
        {lines.map((line, i) => (
          <div key={i} className="mc-file__line"><span className="mc-file__ln">{i + 1}</span><span>{line || ' '}</span></div>
        ))}
      </pre>
      {!state.eof ? <div className="mc-drawer__note">{t('files.truncated', { n: TEXT_LIMIT })}</div> : null}
    </div>
  )
}

function FilesPane({ sessionId, file, setFile, renderFactorySlot }) {
  const t = useT()
  const tree = useDirectoryTree(sessionId)
  const nativeOpen = (path) => openPreview(sessionId, `dsh-resource://file/session/${encodeURIComponent(sessionId)}/${path.split('/').map(encodeURIComponent).join('/')}`)
  if (!sessionId) return <EmptyState icon="folder" body={t('cockpit.noSession')} />
  return (
    <>
      <div className="mc-drawer__bar">
        {file ? (
          <>
            <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('files.back')} aria-label={t('files.back')} onClick={() => setFile(null)}>
              <Icon name="chevronLeft" size={14} />
            </button>
            <span className="mc-drawer__path mc-ellipsis" title={file}>{file}</span>
            <button type="button" className="mc-btn" title={t('files.native')} onClick={() => nativeOpen(file)} data-rich={RICH_EXT.test(file) ? '' : undefined}>
              <Icon name="arrowUpRight" size={13} />{t('files.nativeShort')}
            </button>
          </>
        ) : (
          <>
            <span className="mc-drawer__path mc-muted">{t('files.title')}</span>
            <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('preview.reload')} aria-label={t('preview.reload')} onClick={tree.reload}>
              <Icon name="reload" size={14} />
            </button>
          </>
        )}
      </div>
      {file ? (
        <FileView sessionId={sessionId} path={file} />
      ) : (
        <div className="mc-drawer__tree mc-scroll">
          {renderFactorySlot
            ? renderFactorySlot(
                'sidebar.files.tree',
                {
                  root: '',
                  entries: tree.entries,
                  expanded: tree.expanded,
                  directories: tree.directories,
                  current: file ?? undefined,
                  onToggle: tree.toggle,
                  onOpen: (entry) => setFile(entry.path),
                },
                TREE_OPTIONS,
              )
            : null}
        </div>
      )}
    </>
  )
}

/* ───────────── drawer shell ───────────── */

export function PreviewDrawer({ projectId, sessionId, state, onChange, renderFactorySlot, dragging, onResizeStart }) {
  const t = useT()
  const tab = state.tab === 'files' ? 'files' : 'web'
  return (
    <aside className="mc-drawer" aria-label={t('preview.title')}>
      <span className="mc-drawer__resize" role="separator" aria-orientation="vertical" title={t('preview.resize')} onPointerDown={onResizeStart} />
      <div className="mc-drawer__head">
        <div className="mc-seg mc-seg--sm" role="tablist">
          {['web', 'files'].map((k) => (
            <button key={k} type="button" role="tab" className="mc-seg__btn" aria-selected={tab === k} onClick={() => onChange({ tab: k })}>
              <Icon name={k === 'web' ? 'preview' : 'folder'} size={13} />{t(`drawer.${k}`)}
            </button>
          ))}
        </div>
        <span className="mc-toolbar__spacer" />
        {sessionId ? (
          <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('cockpit.preview')} aria-label={t('cockpit.preview')} onClick={() => openPreview(sessionId)}>
            <Icon name="sidebar" size={14} />
          </button>
        ) : null}
        <button type="button" className="mc-icon-btn mc-icon-btn--sm" title={t('preview.close')} aria-label={t('preview.close')} onClick={() => onChange({ open: false })}>
          <Icon name="close" size={14} />
        </button>
      </div>
      <div className="mc-drawer__body">
        {tab === 'web' ? (
          <WebPane projectId={projectId} dragging={dragging} />
        ) : (
          <FilesPane sessionId={sessionId} file={state.file ?? null} setFile={(file) => onChange({ file })} renderFactorySlot={renderFactorySlot} />
        )}
      </div>
    </aside>
  )
}
