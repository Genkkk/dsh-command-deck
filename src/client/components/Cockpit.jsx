import React from 'react'
import { useT } from '../i18n.js'
import { STATUSES, UNGROUPED_ID } from '../model.js'
import { canvasSize, clampGeom, closeWindow, focusWindow, GAP, MIN_H, MIN_W, openWindow, restoreWindow, tileWindows, updateWindow } from '../cockpit.js'
import { connectWorkspace, openSession } from '../runtime.js'
import { EMBED_READY, embedHash, embedUrl } from '../embed.js'
import { cockpitStore, usePersisted } from '../storage.js'
import { BranchPicker } from './BranchPicker.jsx'
import { PreviewDrawer } from './PreviewDrawer.jsx'
import { EmptyState, Select, StatusDot } from './common.jsx'
import { Icon } from './icons.jsx'

const UNDO_MS = 6000
const SNAP_EDGE = 18

const GLYPH = { needs: '◆', running: '●', unread: '◉', idle: '○' }

/** Project-level status: the most urgent of its agents. */
export function projectStatus(project) {
  for (const s of STATUSES) if (project.counts[s] > 0 && s !== 'idle') return s
  return 'idle'
}

/**
 * The real conversation page, embedded: a same-origin instance of this Harness
 * app opened on one Session (#mc-embed=<id>). Header, View tabs, composer,
 * questions, right sidebar and every other plugin behave exactly as in the
 * main page, because it is the main page.
 */
const WindowBody = React.memo(function WindowBody({ sessionId, onFocus, allowed, onReady }) {
  const t = useT()
  const frameRef = React.useRef(null)
  const [ready, setReady] = React.useState(false)
  // Load once per window; later session switches only change the hash.
  const [initial, setInitial] = React.useState(() => (allowed ? sessionId : undefined))
  React.useEffect(() => {
    if (allowed && initial === undefined) setInitial(sessionId)
  }, [allowed, initial, sessionId])
  React.useEffect(() => {
    const frame = frameRef.current
    if (!frame || !ready) return
    try {
      const hash = embedHash(sessionId)
      if (frame.contentWindow && frame.contentWindow.location.hash !== hash) frame.contentWindow.location.hash = hash
    } catch {
      /* frame navigated elsewhere */
    }
  }, [sessionId, ready])
  React.useEffect(() => {
    const onMessage = (event) => {
      if (event.source !== frameRef.current?.contentWindow || event.data?.type !== EMBED_READY) return
      setReady(true)
      onReady()
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [onReady])
  React.useEffect(() => {
    // Clicks inside the frame never reach this document; focus tells us instead.
    const onBlur = () => window.setTimeout(() => {
      if (document.activeElement === frameRef.current) onFocus()
    }, 0)
    window.addEventListener('blur', onBlur)
    return () => window.removeEventListener('blur', onBlur)
  }, [onFocus])
  return (
    <div className="mc-win__conv">
      {!ready ? <ConversationSkeleton label={t('cockpit.loading')} /> : null}
      {initial !== undefined ? (
        <iframe
          ref={frameRef}
          className="mc-win__frame"
          src={embedUrl(initial)}
          title={sessionId}
          data-loaded={ready ? '' : undefined}
          allow="clipboard-read; clipboard-write; fullscreen; microphone"
        />
      ) : null}
    </div>
  )
})

/** Shaped like the conversation page so the window never flashes empty. */
function ConversationSkeleton({ label }) {
  return (
    <div className="mc-skel" role="status" aria-label={label}>
      <div className="mc-skel__head"><span className="mc-skeleton" style={{ width: 140 }} /><span className="mc-skeleton" style={{ width: 64, marginLeft: 'auto' }} /></div>
      <div className="mc-skel__body">
        <span className="mc-skel__bubble mc-skeleton" style={{ width: '46%' }} />
        <span className="mc-skeleton" style={{ width: '88%' }} />
        <span className="mc-skeleton" style={{ width: '72%' }} />
        <span className="mc-skeleton" style={{ width: '80%' }} />
        <span className="mc-skel__bubble mc-skeleton" style={{ width: '38%' }} />
        <span className="mc-skeleton" style={{ width: '64%' }} />
      </div>
      <div className="mc-skel__composer mc-skeleton" />
    </div>
  )
}

function resizeGeom(dir, start, dx, dy, bounds) {
  let { x, y, w, h } = start
  if (dir.includes('e')) w = Math.max(MIN_W, Math.min(start.w + dx, bounds.width - start.x))
  if (dir.includes('s')) h = Math.max(MIN_H, Math.min(start.h + dy, bounds.height - start.y))
  if (dir.includes('w')) {
    const nx = Math.max(0, Math.min(start.x + dx, start.x + start.w - MIN_W))
    w = start.w + (start.x - nx)
    x = nx
  }
  if (dir.includes('n')) {
    const ny = Math.max(0, Math.min(start.y + dy, start.y + start.h - MIN_H))
    h = start.h + (start.y - ny)
    y = ny
  }
  return { x, y, w, h }
}

function snapGeom(kind, bounds) {
  if (kind === 'left') return { x: GAP, y: GAP, w: Math.floor(bounds.width / 2 - GAP * 1.5), h: bounds.height - GAP * 2 }
  if (kind === 'right') return { x: Math.ceil(bounds.width / 2 + GAP / 2), y: GAP, w: Math.floor(bounds.width / 2 - GAP * 1.5), h: bounds.height - GAP * 2 }
  return null
}

const HANDLES = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']

function CockpitWindow({ project, win, bounds, focused, kit, onClose, setInteracting, setSnap, status: shownStatus, allowed, onReady }) {
  const t = useT()
  const [live, setLive] = React.useState(null)
  const [animate, setAnimate] = React.useState(false)
  const [drawerRatio, setDrawerRatio] = React.useState(null)
  const bodyRef = React.useRef(null)
  const drawer = { open: false, tab: 'web', ratio: 0.45, ...(win.drawer ?? {}) }
  const setDrawer = (patch) => updateWindow(project.id, { drawer: { ...drawer, ...patch } })
  const agents = project.agents
  const sessionId = win.sessionId ?? agents[0]?.id
  const extra = sessionId && !agents.some((a) => a.id === sessionId)
    ? project.archived.find((a) => a.id === sessionId)?.title ?? win.sessionLabel ?? sessionId.slice(0, 8)
    : undefined
  const current = agents.find((a) => a.id === sessionId)
  const status = shownStatus ?? current?.status ?? projectStatus(project)
  const geom = win.max
    ? { x: 0, y: 0, w: bounds.width, h: bounds.height }
    : live ?? clampGeom(win, bounds)

  const flash = () => {
    setAnimate(true)
    window.setTimeout(() => setAnimate(false), 300)
  }

  const beginGesture = (event, mode) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    focusWindow(project.id)
    const start = { ...geom }
    const origin = { x: event.clientX, y: event.clientY }
    const canvasRect = event.currentTarget.closest('.mc-canvas').getBoundingClientRect()
    const target = event.currentTarget
    target.setPointerCapture?.(event.pointerId)
    let latest = start
    let snap = null
    let moved = false
    let restored = false
    setInteracting(mode === 'move' ? 'move' : 'resize')
    const onMove = (e) => {
      const dx = e.clientX - origin.x
      const dy = e.clientY - origin.y
      if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return
      moved = true
      if (mode === 'move') {
        if (win.max) {
          // Dragging a maximized window restores it under the pointer.
          const w = Math.min(win.w, bounds.width)
          latest = { x: Math.max(0, e.clientX - canvasRect.left - w / 2), y: Math.max(0, e.clientY - canvasRect.top - 18), w, h: Math.min(win.h, bounds.height) }
          if (!restored) {
            restored = true
            updateWindow(project.id, { max: false })
          }
        } else {
          latest = clampGeom({ ...start, x: start.x + dx, y: start.y + dy }, bounds)
        }
        const px = e.clientX - canvasRect.left
        const py = e.clientY - canvasRect.top
        snap = py < SNAP_EDGE / 2 ? 'max' : px < SNAP_EDGE ? 'left' : px > bounds.width - SNAP_EDGE ? 'right' : null
        setSnap(snap === 'max' ? { x: 0, y: 0, w: bounds.width, h: bounds.height } : snapGeom(snap, bounds))
      } else {
        latest = resizeGeom(mode, start, dx, dy, bounds)
      }
      setLive(latest)
    }
    const onUp = () => {
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerup', onUp)
      target.removeEventListener('pointercancel', onUp)
      setInteracting(null)
      setSnap(null)
      if (moved) {
        if (snap === 'max') updateWindow(project.id, { max: true })
        else if (snap) {
          flash()
          updateWindow(project.id, { ...snapGeom(snap, bounds), max: false })
        } else updateWindow(project.id, { ...latest })
      }
      setLive(null)
    }
    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerup', onUp)
    target.addEventListener('pointercancel', onUp)
  }

  const toggleMax = () => {
    flash()
    updateWindow(project.id, { max: !win.max })
  }

  const focusSelf = React.useCallback(() => focusWindow(project.id), [project.id])

  const toggleDrawer = () => {
    if (drawer.open) return setDrawer({ open: false })
    const patch = { drawer: { ...drawer, open: true } }
    if (!win.max && geom.w < 760) {
      const w = Math.min(bounds.width, geom.w + 420)
      patch.w = w
      patch.x = Math.max(0, Math.min(geom.x, bounds.width - w))
      flash()
    }
    updateWindow(project.id, patch)
  }

  const beginDrawerResize = (event) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    const rect = bodyRef.current.getBoundingClientRect()
    const target = event.currentTarget
    target.setPointerCapture?.(event.pointerId)
    setInteracting('resize')
    let ratio = drawer.ratio
    const onMove = (e) => {
      ratio = Math.max(0.22, Math.min(0.78, (rect.right - e.clientX) / rect.width))
      setDrawerRatio(ratio)
    }
    const onUp = () => {
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerup', onUp)
      target.removeEventListener('pointercancel', onUp)
      setInteracting(null)
      setDrawerRatio(null)
      setDrawer({ ratio })
    }
    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerup', onUp)
    target.addEventListener('pointercancel', onUp)
  }

  const startNew = async () => {
    try {
      const id = await connectWorkspace(project.id)
      if (id) updateWindow(project.id, { sessionId: id, sessionLabel: t('project.newSession') })
    } catch (error) {
      console.error('[mission-control] connectWorkspace failed', error)
    }
  }

  return (
    <section
      className="mc-win"
      data-focused={focused ? '' : undefined}
      data-status={status}
      data-max={win.max ? '' : undefined}
      data-animate={animate ? '' : undefined}
      style={{ left: geom.x, top: geom.y, width: geom.w, height: geom.h, zIndex: win.z }}
      onPointerDownCapture={() => focusWindow(project.id)}
      aria-label={project.title}
    >
      <header
        className="mc-win__head"
        onPointerDown={(e) => {
          if (e.target.closest('button, select, a, input, .mc-branch')) return
          beginGesture(e, 'move')
        }}
        onDoubleClick={(e) => {
          if (!e.target.closest('button, select, .mc-branch')) toggleMax()
        }}
      >
        <StatusDot status={status} />
        <span className="mc-win__title mc-ellipsis" title={project.path || project.title}>{project.title}</span>
        <span className="mc-win__sep">/</span>
        <span className="mc-win__session">
          {agents.length > 0 || extra ? (
            <Select label={t('cockpit.pickSession')} value={sessionId ?? ''} onChange={(id) => updateWindow(project.id, { sessionId: id, sessionLabel: undefined })}>
              {extra ? <option value={sessionId}>{`↳ ${extra}`}</option> : null}
              {agents.map((a) => (
                <option key={a.id} value={a.id}>{`${GLYPH[a.status]} ${a.title}`}</option>
              ))}
            </Select>
          ) : (
            <span className="mc-muted mc-ellipsis">{t('cockpit.noSession')}</span>
          )}
        </span>
        <BranchPicker cwd={current?.cwd || project.path || undefined} busy={status === 'running'} />
        <span className="mc-win__tools">
          {project.id !== UNGROUPED_ID ? (
            <button type="button" className="mc-icon-btn" title={t('cockpit.newSession')} aria-label={t('cockpit.newSession')} onClick={startNew}>
              <Icon name="plus" size={15} />
            </button>
          ) : null}
          <button type="button" className="mc-icon-btn" aria-pressed={drawer.open} title={t('preview.toggle')} aria-label={t('preview.toggle')} onClick={toggleDrawer}>
            <Icon name="preview" size={15} />
          </button>
          {sessionId ? (
            <button type="button" className="mc-icon-btn" title={t('cockpit.openFull')} aria-label={t('cockpit.openFull')} onClick={() => openSession(sessionId)}>
              <Icon name="arrowUpRight" size={15} />
            </button>
          ) : null}
          <button type="button" className="mc-icon-btn" title={win.max ? t('cockpit.restore') : t('cockpit.maximize')} aria-label={win.max ? t('cockpit.restore') : t('cockpit.maximize')} onClick={toggleMax}>
            <Icon name={win.max ? 'restore' : 'maximize'} size={15} />
          </button>
          <button type="button" className="mc-icon-btn" title={t('cockpit.close')} aria-label={t('cockpit.close')} onClick={() => onClose(project)}>
            <Icon name="close" size={15} />
          </button>
        </span>
      </header>
      <div className="mc-win__body" ref={bodyRef}>
        <div className="mc-win__main">
        {sessionId ? (
          <WindowBody sessionId={sessionId} onFocus={focusSelf} allowed={allowed} onReady={onReady} />
        ) : (
          <div className="mc-win__placeholder">
            <span>{t('cockpit.noSession')}</span>
            {project.id !== UNGROUPED_ID ? (
              <button type="button" className="mc-btn mc-btn--solid" onClick={startNew}>{t('cockpit.startSession')}</button>
            ) : null}
          </div>
        )}
        </div>
        {drawer.open ? (
          <div className="mc-win__drawer" style={{ width: `${(drawerRatio ?? drawer.ratio) * 100}%` }}>
            <PreviewDrawer
              projectId={project.id}
              sessionId={sessionId}
              state={drawer}
              onChange={setDrawer}
              renderFactorySlot={kit.renderFactorySlot}
              dragging={drawerRatio !== null}
              onResizeStart={beginDrawerResize}
            />
          </div>
        ) : null}
      </div>
      {HANDLES.map((dir) => (
        <span key={dir} className="mc-handle" data-dir={dir} onPointerDown={(e) => beginGesture(e, dir)} />
      ))}
    </section>
  )
}

function Minimap({ entries, bounds, focusedId }) {
  const h = 48
  const scale = h / Math.max(1, bounds.height)
  const w = Math.max(48, Math.min(180, Math.round(bounds.width * scale)))
  const sx = w / Math.max(1, bounds.width)
  return (
    <div className="mc-minimap" style={{ width: w, height: h }} aria-hidden="true">
      {entries.map(({ project, win, status }) => {
        const g = win.max ? { x: 0, y: 0, w: bounds.width, h: bounds.height } : clampGeom(win, bounds)
        return (
          <span
            key={project.id}
            className="mc-minimap__win"
            data-status={status}
            data-focused={project.id === focusedId ? '' : undefined}
            title={project.title}
            style={{ left: g.x * sx, top: g.y * scale, width: Math.max(4, g.w * sx), height: Math.max(4, g.h * scale), zIndex: win.z }}
            onClick={() => focusWindow(project.id)}
          />
        )
      })}
    </div>
  )
}

export function Cockpit({ model, kit, active = true, statuses }) {
  const t = useT()
  const state = usePersisted(cockpitStore)
  const canvasRef = React.useRef(null)
  const [bounds, setBounds] = React.useState({ width: canvasSize.width, height: canvasSize.height })
  const [interacting, setInteracting] = React.useState(null)
  const [snap, setSnap] = React.useState(null)
  const [undo, setUndo] = React.useState(null)

  React.useLayoutEffect(() => {
    const el = canvasRef.current
    if (!el) return undefined
    const measure = () => {
      const r = el.getBoundingClientRect()
      if (r.width < 10 || r.height < 10) return
      const next = { width: Math.round(r.width), height: Math.round(r.height) }
      canvasSize.width = next.width
      canvasSize.height = next.height
      setBounds(next)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    if (!undo) return undefined
    const id = window.setTimeout(() => setUndo(null), UNDO_MS)
    return () => window.clearTimeout(id)
  }, [undo])

  React.useEffect(() => {
    const el = canvasRef.current?.closest('.mc-app')
    if (!el) return
    if (interacting) el.setAttribute('data-interacting', interacting)
    else el.removeAttribute('data-interacting')
  }, [interacting])

  const projectsById = React.useMemo(() => new Map(model.projects.map((p) => [p.id, p])), [model.projects])
  const entries = Object.entries(state.windows)
    .map(([id, win]) => {
      const project = projectsById.get(id)
      if (!project) return null
      const current = project.agents.find((a) => a.id === win.sessionId) ?? project.agents[0]
      return { project, win, status: statuses?.get(id) ?? current?.status ?? projectStatus(project) }
    })
    .filter(Boolean)
  const focusedId = entries.reduce((best, e) => (best === null || e.win.z > best.win.z ? e : best), null)?.project.id
  const closed = model.projects.filter((p) => !state.windows[p.id])
  const activeClosed = closed.filter((p) => p.counts.needs + p.counts.running + p.counts.unread > 0)

  // Boot embedded pages a couple at a time, focused window first, so the one you
  // look at is ready soonest instead of every window competing at once.
  const [readyIds, setReadyIds] = React.useState(() => new Set())
  const loadOrder = entries.slice().sort((a, b) => b.win.z - a.win.z).map((e) => e.project.id)
  const allowedIds = new Set()
  let slots = 2
  for (const id of loadOrder) {
    if (readyIds.has(id)) allowedIds.add(id)
    else if (slots > 0) { allowedIds.add(id); slots -= 1 }
  }
  const readyCallbacks = React.useRef(new Map())
  const readyFor = (id) => {
    let fn = readyCallbacks.current.get(id)
    if (!fn) {
      fn = () => setReadyIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))
      readyCallbacks.current.set(id, fn)
    }
    return fn
  }

  const onClose = (project) => {
    const win = closeWindow(project.id)
    if (win) setUndo({ project, win, key: Date.now() })
  }

  React.useEffect(() => {
    const onKey = (event) => {
      if (!undo || !active) return
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z' && !event.target.closest?.('input, textarea, [contenteditable]')) {
        event.preventDefault()
        restoreWindow(undo.project.id, undo.win)
        setUndo(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [undo, active])

  return (
    <div className="mc-cockpit">
      <div className="mc-strip">
        <Minimap entries={entries} bounds={bounds} focusedId={focusedId} />
        <div className="mc-strip__tabs" role="tablist">
          {entries
            .slice()
            .sort((a, b) => model.projects.indexOf(a.project) - model.projects.indexOf(b.project))
            .map(({ project, status }) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                className="mc-wtab"
                aria-current={project.id === focusedId}
                onClick={() => focusWindow(project.id)}
                title={t('cockpit.minimapHint')}
              >
                <StatusDot status={status} />
                <span className="mc-ellipsis">{project.title}</span>
                {project.counts.needs > 0 ? <span className="mc-pip" data-status="needs">{project.counts.needs}</span> : null}
              </button>
            ))}
          {activeClosed.map((project) => (
            <button key={project.id} type="button" className="mc-wtab" data-closed="" onClick={() => openWindow(project.id)} title={t('cockpit.notOpen')}>
              <Icon name="plus" size={12} />
              <StatusDot status={projectStatus(project)} />
              <span className="mc-ellipsis">{project.title}</span>
            </button>
          ))}
        </div>
        <div className="mc-strip__actions">
          {closed.length > 0 ? (
            <Select label={t('cockpit.add')} value="" onChange={(id) => id && openWindow(id)}>
              <option value="">{t('cockpit.add')}</option>
              {closed.map((p) => <option key={p.id} value={p.id}>{`${GLYPH[projectStatus(p)]} ${p.title}`}</option>)}
            </Select>
          ) : null}
          <button type="button" className="mc-icon-btn" title={t('cockpit.tile')} aria-label={t('cockpit.tile')} disabled={entries.length === 0} onClick={() => tileWindows(entries.map((e) => e.project.id))}>
            <Icon name="tile" size={15} />
          </button>
        </div>
      </div>
      <div className="mc-canvas" ref={canvasRef} data-interacting={interacting ? '' : undefined}>
        {snap ? <div className="mc-snap" style={{ left: snap.x, top: snap.y, width: snap.w, height: snap.h }} /> : null}
        {entries.length === 0 ? (
          <EmptyState icon="cockpit" title={t('cockpit.empty.title')} body={t('cockpit.empty.body')}>
            {activeClosed.length > 0 ? (
              <button
                type="button"
                className="mc-btn mc-btn--solid"
                style={{ marginTop: 8 }}
                onClick={() => {
                  activeClosed.forEach((p) => openWindow(p.id))
                  window.requestAnimationFrame(() => tileWindows(activeClosed.map((p) => p.id)))
                }}
              >
                {t('cockpit.openAll')}
              </button>
            ) : null}
          </EmptyState>
        ) : null}
        {entries.map(({ project, win }) => (
          <CockpitWindow
            key={project.id}
            project={project}
            win={win}
            bounds={bounds}
            focused={project.id === focusedId}
            kit={kit}
            onClose={onClose}
            setInteracting={setInteracting}
            setSnap={setSnap}
            status={statuses?.get(project.id)}
            allowed={allowedIds.has(project.id)}
            onReady={readyFor(project.id)}
          />
        ))}
        {undo ? (
          <div className="mc-toast" role="status" key={undo.key}>
            <span>{t('cockpit.closed', { project: undo.project.title })}</span>
            <button
              type="button"
              className="mc-btn mc-btn--outline"
              onClick={() => {
                restoreWindow(undo.project.id, undo.win)
                setUndo(null)
              }}
            >
              {t('cockpit.undo')} <span className="mc-kbd">⌘Z</span>
            </button>
            <span className="mc-toast__bar"><span style={{ animationDuration: `${UNDO_MS}ms` }} /></span>
          </div>
        ) : null}
      </div>
    </div>
  )
}
