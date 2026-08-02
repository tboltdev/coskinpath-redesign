import { useState, useEffect, useRef } from 'react'

// DEV-only stylesheet load: a guarded dynamic import so Vite/Rollup tree-shakes
// the previewer's CSS out of the production bundle (a static top-level import is
// a side-effect import that is NEVER dropped, so the dev-tool styles would ship).
// The component itself dead-codes out via the import.meta.env.DEV check below.
if (import.meta.env.DEV) {
  void import('../../styles/responsive-preview.css')
}

/**
 * Floating responsive previewer (React dev aid — stripped from the production
 * build). Opens the CURRENT route inside a device-sized <iframe> so real CSS
 * media queries fire against the iframe's viewport width (a plain max-width div
 * would NOT trigger them). Lets a non-technical client click a device and
 * instantly see the real responsive layout.
 *
 * The dock is DRAGGABLE (grab the title handle) so it never permanently blocks
 * content, and COLLAPSIBLE (chevron) to shrink to just the handle. Its position
 * is remembered in localStorage. Hides itself inside the iframe so it doesn't
 * recurse, and hides the iframe's scrollbars (scroll still works).
 */
interface Device {
  id: string
  label: string
  sub: string
  w: number
  h: number
}

const DEVICES: Device[] = [
  { id: 'mobile-s', label: 'Mobile S', sub: '360 × 740', w: 360, h: 740 },
  { id: 'mobile', label: 'Mobile', sub: '390 × 844', w: 390, h: 844 },
  { id: 'tablet', label: 'Tablet', sub: '768 × 1024', w: 768, h: 1024 },
  { id: 'laptop', label: 'Laptop', sub: '1280 × 800', w: 1280, h: 800 },
]

type Pos = { x: number; y: number }

function loadPos(): Pos | null {
  try {
    const s = localStorage.getItem('rp-dock-pos')
    return s ? (JSON.parse(s) as Pos) : null
  } catch {
    return null
  }
}

export default function ResponsivePreview() {
  const inIframe = typeof window !== 'undefined' && window.self !== window.top
  const [device, setDevice] = useState<Device | null>(null)
  const [landscape, setLandscape] = useState(false)
  const [pos, setPos] = useState<Pos | null>(null)
  const [collapsed, setCollapsed] = useState(false)
  const dragRef = useRef<{ dx: number; dy: number } | null>(null)

  // restore saved dock position (client only)
  useEffect(() => { setPos(loadPos()) }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDevice(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Inside the preview iframe: tag the document so CSS can hide the scrollbars.
  useEffect(() => {
    if (!inIframe) return
    const el = document.documentElement
    el.classList.add('rp-frame-doc')
    return () => el.classList.remove('rp-frame-doc')
  }, [inIframe])

  // Only in dev/staging — never in the production build.
  if (!import.meta.env.DEV) return null
  if (inIframe) return null // never render inside the preview iframe

  const src = window.location.pathname + window.location.search
  const w = device ? (landscape ? device.h : device.w) : 0
  const h = device ? (landscape ? device.w : device.h) : 0

  // --- drag the dock by its handle ---
  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const dock = e.currentTarget.closest('.rp-dock') as HTMLElement | null
    if (!dock) return
    const r = dock.getBoundingClientRect()
    dragRef.current = { dx: e.clientX - r.left, dy: e.clientY - r.top }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    const x = Math.max(4, Math.min(window.innerWidth - 60, e.clientX - dragRef.current.dx))
    const y = Math.max(4, Math.min(window.innerHeight - 60, e.clientY - dragRef.current.dy))
    setPos({ x, y })
  }
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    dragRef.current = null
    try { e.currentTarget.releasePointerCapture(e.pointerId) } catch { /* ignore */ }
    setPos((p) => { if (p) { try { localStorage.setItem('rp-dock-pos', JSON.stringify(p)) } catch { /* ignore */ } } return p })
  }

  const dockStyle: React.CSSProperties | undefined = pos
    ? { left: pos.x, top: pos.y, right: 'auto', bottom: 'auto', transform: 'none' }
    : undefined

  return (
    <>
      <div className="rp-dock" role="toolbar" aria-label="Responsive preview" style={dockStyle}>
        <div
          className="rp-dock__handle"
          onPointerDown={startDrag}
          onPointerMove={onDrag}
          onPointerUp={endDrag}
          title="Drag to move"
        >
          <span className="rp-dock__grip" aria-hidden="true">⠿</span>
          <span className="rp-dock__title">Responsive</span>
          <button
            className="rp-dock__collapse"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setCollapsed((c) => !c)}
            title={collapsed ? 'Expand' : 'Collapse'}
            aria-label={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? '▸' : '▾'}
          </button>
        </div>

        {!collapsed && DEVICES.map((d) => (
          <button
            key={d.id}
            className={'rp-btn' + (device && device.id === d.id ? ' is-active' : '')}
            onClick={() => setDevice(device && device.id === d.id ? null : d)}
            title={`${d.label} — ${d.sub}`}
          >
            <span className="rp-btn__label">{d.label}</span>
            <span className="rp-btn__sub">{d.sub}</span>
          </button>
        ))}
      </div>

      {device && (
        <div className="rp-overlay" onClick={() => setDevice(null)}>
          <div className="rp-stage" onClick={(e) => e.stopPropagation()}>
            <div className="rp-bar">
              <span className="rp-bar__name">{device.label}</span>
              <span className="rp-bar__dims">{w} × {h}</span>
              <button className="rp-bar__btn" onClick={() => setLandscape((v) => !v)} title="Rotate">⤢ Rotate</button>
              <button className="rp-bar__btn" onClick={() => setDevice(null)} title="Close (Esc)">✕ Close</button>
            </div>
            <div className="rp-device" style={{ width: w + 'px', height: h + 'px' }}>
              <iframe className="rp-frame" src={src} title={`${device.label} preview`} />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
