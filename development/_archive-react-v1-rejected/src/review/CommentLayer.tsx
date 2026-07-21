import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import './review.css'
import type { Comment } from './types'
import { listComments, createComment, patchComment, deleteComment } from './commentsApi'
import { makeAnchor, makeBoxAnchor, resolveAnchor } from './anchor'
import { getAuthorId, getAuthorName, setAuthorName } from './identity'
import { NAV_ITEMS } from '../data/content'

type Draw = { x1: number; y1: number; x2: number; y2: number }

// route -> friendly page name (from the nav), else prettify the slug
const ROUTE_LABELS: Record<string, string> = (() => {
  const m: Record<string, string> = { '/': 'Home' }
  for (const item of NAV_ITEMS) if (!item.placeholder) m[item.href] = item.label
  return m
})()
function routeLabel(route: string): string {
  if (ROUTE_LABELS[route]) return ROUTE_LABELS[route]
  const slug = route.replace(/^\//, '').split('/')[0] || 'Home'
  return slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

// short, locale-aware timestamp for the audit trail (e.g. "Jun 18, 2026, 2:30 PM")
function fmtDate(iso?: string): string {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
  } catch {
    return ''
  }
}

export function CommentLayer() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [on, setOn] = useState(false)
  const [panelOpen, setPanelOpen] = useState(false)
  const [comments, setComments] = useState<Comment[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
  const [draft, setDraft] = useState<{ x: number; y: number; anchor: Comment['anchor'] } | null>(null)
  const [draw, setDraw] = useState<Draw | null>(null)
  const drawStart = useRef<{ x: number; y: number; cx: number; cy: number } | null>(null)
  const meId = useRef(getAuthorId())

  const refresh = useCallback(async () => { try { setComments(await listComments()) } catch { /* dev tool: ignore */ } }, [])
  useEffect(() => { refresh(); const t = setInterval(refresh, 4000); return () => clearInterval(t) }, [refresh])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDraft(null); setOpenId(null); setDraw(null); setOn(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const ensureName = (): string => {
    let n = getAuthorName()
    if (!n) { n = window.prompt('Your name (shown on your comments):') || 'Anonymous'; setAuthorName(n) }
    return n
  }

  // --- click (point) vs drag (box) placement ---
  const onDown = (e: React.MouseEvent) => {
    drawStart.current = { x: e.pageX, y: e.pageY, cx: e.clientX, cy: e.clientY }
    setDraw({ x1: e.pageX, y1: e.pageY, x2: e.pageX, y2: e.pageY })
  }
  const onMove = (e: React.MouseEvent) => {
    if (!drawStart.current) return
    setDraw((d) => (d ? { ...d, x2: e.pageX, y2: e.pageY } : null))
  }
  const onUp = (e: React.MouseEvent) => {
    const s = drawStart.current
    drawStart.current = null
    setDraw(null)
    if (!s) return
    const cap = e.currentTarget as HTMLElement
    cap.style.pointerEvents = 'none'
    const target = document.elementFromPoint(s.cx, s.cy) as Element | null
    cap.style.pointerEvents = ''
    if (!target) return
    const dx = Math.abs(e.pageX - s.x), dy = Math.abs(e.pageY - s.y)
    if (dx < 6 && dy < 6) {
      setDraft({ x: s.x, y: s.y, anchor: makeAnchor(target, s.x, s.y) })
    } else {
      const anchor = makeBoxAnchor(target, s.x, s.y, e.pageX, e.pageY)
      setDraft({ x: Math.min(s.x, e.pageX) + Math.abs(e.pageX - s.x) / 2, y: Math.max(s.y, e.pageY), anchor })
    }
  }

  const submitDraft = async (body: string) => {
    if (!draft || !body.trim()) { setDraft(null); return }
    const authorName = ensureName()
    await createComment({ route: pathname, anchor: draft.anchor, authorId: meId.current, authorName, body: body.trim() })
    setDraft(null); refresh()
  }

  const here = comments.filter((c) => c.route === pathname)
  const numbered = here.map((c, i) => ({ c, n: i + 1 }))
  const offHere = here.filter((c) => !resolveAnchor(c.anchor)).length

  // keep popovers fully on-screen (they're 300px wide, centered via translateX(-50%))
  const clampX = (x: number) => {
    const half = Math.min(150, (window.innerWidth - 24) / 2)
    return Math.max(window.scrollX + half + 8, Math.min(window.scrollX + window.innerWidth - half - 8, x))
  }
  const clampY = (y: number) => Math.max(window.scrollY + 8, y)

  return (
    <>
      <div className="rc-controls">
        <button className={'rc-toggle' + (on ? ' is-on' : '')} onClick={() => setOn((v) => !v)}>
          💬 {on ? 'Reviewing…' : 'Comment'}{!on && comments.length ? ` (${comments.length})` : ''}
        </button>
        {on && (
          <button className={'rc-list-btn' + (panelOpen ? ' is-on' : '')} onClick={() => setPanelOpen((v) => !v)}>
            ☰ All ({comments.length})
          </button>
        )}
      </div>

      <BrandBar />

      {on && createPortal(
        <>
          <div className="rc-mode-hint">Click to pin · drag to box a region · Esc to stop</div>
          {!draft && !openId && (
            <div className="rc-capture" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} />
          )}

          {/* live drawing rectangle */}
          {draw && (
            <div className="rc-draw" style={{
              left: Math.min(draw.x1, draw.x2), top: Math.min(draw.y1, draw.y2),
              width: Math.abs(draw.x2 - draw.x1), height: Math.abs(draw.y2 - draw.y1),
            }} />
          )}

          {/* existing comments: boxes or point pins, numbered */}
          {numbered.map(({ c, n }) => {
            const r = resolveAnchor(c.anchor); if (!r) return null
            if (r.w != null && r.h != null) {
              return (
                <div key={c.id} className={'rc-box' + (c.status === 'resolved' ? ' is-resolved' : '')}
                  style={{ left: r.x, top: r.y, width: r.w, height: r.h }} onClick={() => setOpenId(c.id)}>
                  <span className="rc-box__num">{n}</span>
                </div>
              )
            }
            return (
              <button key={c.id} className={'rc-pin' + (c.status === 'resolved' ? ' is-resolved' : '')}
                style={{ left: r.x, top: r.y }} onClick={() => setOpenId(c.id)}><span>{n}</span></button>
            )
          })}

          {draft && <Composer x={clampX(draft.x)} y={clampY(draft.y)} onCancel={() => setDraft(null)} onSubmit={submitDraft} />}

          {openId && (() => {
            const c = comments.find((x) => x.id === openId); if (!c) return null
            const p = resolveAnchor(c.anchor) || { x: window.innerWidth / 2 + window.scrollX, y: window.scrollY + 100 }
            return <Thread comment={c} x={clampX(p.x)} y={clampY(p.y)} meId={meId.current} onClose={() => setOpenId(null)} onChanged={refresh} ensureName={ensureName} />
          })()}

          {panelOpen && (
            <SidePanel
              comments={comments}
              pathname={pathname}
              offHere={offHere}
              onPick={(route, id) => { if (route !== pathname) navigate(route); setPanelOpen(false); setOpenId(id) }}
              onClose={() => setPanelOpen(false)}
            />
          )}
        </>,
        document.body
      )}
    </>
  )
}

function Composer({ x, y, onSubmit, onCancel }: { x: number; y: number; onSubmit: (b: string) => void; onCancel: () => void }) {
  const [v, setV] = useState('')
  return (
    <div className="rc-popover" style={{ left: x, top: y }} onClick={(e) => e.stopPropagation()}>
      <textarea className="rc-textarea" autoFocus placeholder="Describe the change…" value={v} onChange={(e) => setV(e.target.value)} />
      <div className="rc-row" style={{ justifyContent: 'flex-end', marginTop: '.5rem' }}>
        <button className="rc-btn rc-btn--ghost" onClick={onCancel}>Cancel</button>
        <button className="rc-btn" onClick={() => onSubmit(v)}>Comment</button>
      </div>
    </div>
  )
}

function Thread({ comment, x, y, meId, onClose, onChanged, ensureName }: {
  comment: Comment; x: number; y: number; meId: string; onClose: () => void; onChanged: () => void; ensureName: () => string
}) {
  const [reply, setReply] = useState('')
  const [edit, setEdit] = useState<string | null>(null)
  const mine = comment.authorId === meId
  return (
    <div className="rc-popover" style={{ left: x, top: y }} onClick={(e) => e.stopPropagation()}>
      <div className="rc-row" style={{ justifyContent: 'space-between' }}>
        <span className="rc-author"><strong>{comment.authorName}</strong> <span className="rc-time">{fmtDate(comment.createdAt)}</span></span>
        <button className="rc-btn rc-btn--ghost" onClick={onClose}>✕</button>
      </div>
      {edit === comment.id ? (
        <EditBox initial={comment.body} onSave={async (b) => { await patchComment(comment.id, { body: b }); setEdit(null); onChanged() }} onCancel={() => setEdit(null)} />
      ) : (<p style={{ margin: '.4rem 0' }}>{comment.body}</p>)}
      <div className="rc-meta">{comment.status === 'resolved' ? `Resolved ${fmtDate(comment.resolvedAt)}` : 'Open'}</div>

      {comment.replies.map((r) => (
        <div className="rc-reply" key={r.id}>
          <div className="rc-reply__head"><strong>{r.authorName}</strong> <span className="rc-time">{fmtDate(r.createdAt)}</span></div>
          <div>{r.body}</div>
        </div>
      ))}

      <div className="rc-row" style={{ marginTop: '.5rem' }}>
        <input className="rc-input" placeholder="Reply…" value={reply} onChange={(e) => setReply(e.target.value)} />
        <button className="rc-btn" onClick={async () => { if (!reply.trim()) return; await patchComment(comment.id, { reply: { authorId: meId, authorName: ensureName(), body: reply.trim() } }); setReply(''); onChanged() }}>Send</button>
      </div>

      <div className="rc-row" style={{ justifyContent: 'space-between', marginTop: '.5rem' }}>
        <button className="rc-btn rc-btn--ghost" onClick={async () => { await patchComment(comment.id, { status: comment.status === 'open' ? 'resolved' : 'open' }); onChanged() }}>
          {comment.status === 'open' ? 'Resolve' : 'Reopen'}
        </button>
        {mine && (
          <span className="rc-row">
            <button className="rc-btn rc-btn--ghost" onClick={() => setEdit(comment.id)}>Edit</button>
            <button className="rc-btn rc-btn--ghost" onClick={async () => { await deleteComment(comment.id); onClose(); onChanged() }}>Delete</button>
          </span>
        )}
      </div>
    </div>
  )
}

function EditBox({ initial, onSave, onCancel }: { initial: string; onSave: (b: string) => void; onCancel: () => void }) {
  const [v, setV] = useState(initial)
  return (
    <div>
      <textarea className="rc-textarea" value={v} onChange={(e) => setV(e.target.value)} />
      <div className="rc-row" style={{ justifyContent: 'flex-end', marginTop: '.4rem' }}>
        <button className="rc-btn rc-btn--ghost" onClick={onCancel}>Cancel</button>
        <button className="rc-btn" onClick={() => onSave(v)}>Save</button>
      </div>
    </div>
  )
}

function CommentRow({ c, n, onPick }: { c: Comment; n: number; onPick: (route: string, id: string) => void }) {
  return (
    <div className="rc-item" onClick={() => onPick(c.route, c.id)} style={{ cursor: 'pointer' }}>
      <div className="rc-row" style={{ justifyContent: 'space-between' }}>
        <span className="rc-row"><span className={'rc-item__num' + (c.status === 'resolved' ? ' is-resolved' : '')}>{n}</span><strong>{c.authorName}</strong></span>
        <span className="rc-meta">{c.status}</span>
      </div>
      <div>{c.body}</div>
      <div className="rc-meta">Placed {fmtDate(c.createdAt)}{c.status === 'resolved' && c.resolvedAt ? ` · Resolved ${fmtDate(c.resolvedAt)}` : ''}</div>
      {c.replies.length > 0 && <div className="rc-meta">{c.replies.length} repl{c.replies.length === 1 ? 'y' : 'ies'}</div>}
    </div>
  )
}

function SidePanel({ comments, pathname, offHere, onPick, onClose }: {
  comments: Comment[]; pathname: string; offHere: number; onPick: (route: string, id: string) => void; onClose: () => void
}) {
  const [scope, setScope] = useState<'page' | 'all'>('page')
  const [filter, setFilter] = useState<'open' | 'all'>('open')
  const passesFilter = (c: Comment) => filter === 'all' || c.status === 'open'

  // this-page list (numbered by pin order on this route)
  const pageItems = useMemo(
    () => comments.filter((c) => c.route === pathname).map((c, i) => ({ c, n: i + 1 })).filter(({ c }) => passesFilter(c)),
    [comments, pathname, filter],
  )

  // all-pages groups, current page first, each numbered per its own route
  const groups = useMemo(() => {
    const byRoute = new Map<string, Comment[]>()
    for (const c of comments) { const a = byRoute.get(c.route) || []; a.push(c); byRoute.set(c.route, a) }
    return [...byRoute.entries()]
      .map(([route, list]) => ({
        route,
        items: list.map((c, i) => ({ c, n: i + 1 })).filter(({ c }) => passesFilter(c)),
        open: list.filter((c) => c.status === 'open').length,
        total: list.length,
      }))
      .filter((g) => g.items.length > 0)
      .sort((a, b) => (a.route === pathname ? -1 : b.route === pathname ? 1 : b.open - a.open))
  }, [comments, pathname, filter])

  return (
    <div className="rc-panel">
      <div className="rc-panel__brandbar">
        <img className="rc-panel__logo" src="/thunderbolt-logo.png" alt="Thunderbolt Group" />
      </div>
      <div className="rc-panel__head">
        <strong className="rc-panel__title">Comments</strong>
        <div className="rc-panel__actions">
          <button className="rc-chip" onClick={() => setFilter((f) => (f === 'open' ? 'all' : 'open'))}>{filter === 'open' ? 'Show all' : 'Open only'}</button>
          <button className="rc-panel__close" onClick={onClose} title="Close panel">✕</button>
        </div>
      </div>

      <div className="rc-tabs">
        <button className={'rc-tab' + (scope === 'page' ? ' is-on' : '')} onClick={() => setScope('page')}>This page</button>
        <button className={'rc-tab' + (scope === 'all' ? ' is-on' : '')} onClick={() => setScope('all')}>All pages</button>
      </div>

      {scope === 'page' ? (
        <>
          {offHere > 0 && <div className="rc-meta" style={{ margin: '.4rem 0' }}>{offHere} comment(s) not shown at this width</div>}
          {pageItems.length === 0 && <p className="rc-meta">No {filter === 'open' ? 'open ' : ''}comments on this page.</p>}
          {pageItems.map(({ c, n }) => <CommentRow key={c.id} c={c} n={n} onPick={onPick} />)}
        </>
      ) : (
        <>
          {groups.length === 0 && <p className="rc-meta">No {filter === 'open' ? 'open ' : ''}comments anywhere yet.</p>}
          {groups.map((g) => (
            <div className="rc-group" key={g.route}>
              <div className="rc-group__head">
                <span className="rc-group__name">{routeLabel(g.route)}{g.route === pathname && ' · here'}</span>
                <span className={'rc-group__count' + (g.open > 0 ? ' has-open' : '')}>{g.open} open{g.total > g.open ? ` · ${g.total - g.open} done` : ''}</span>
              </div>
              {g.items.map(({ c, n }) => <CommentRow key={c.id} c={c} n={n} onPick={onPick} />)}
            </div>
          ))}
        </>
      )}
    </div>
  )
}

// Permanent branding bar — fixed at the bottom, always visible while the review
// tool is loaded. Shows the Thunderbolt icon + "T-Bolt Mockup"; falls back to
// text until the icon file is dropped at react/public/thunderbolt-icon.png.
function BrandBar() {
  const [ok, setOk] = useState(true)
  return (
    <div className="rc-brandbar">
      {ok
        ? <img className="rc-brandbar__logo" src="/thunderbolt-icon.png" alt="Thunderbolt Group" onError={() => setOk(false)} />
        : <span className="rc-brandbar__txt">Thunderbolt Group</span>}
      <span>T-Bolt Mockup</span>
    </div>
  )
}
