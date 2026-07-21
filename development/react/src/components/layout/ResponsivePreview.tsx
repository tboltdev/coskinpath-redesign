import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// DEV-only stylesheet load. This MUST stay a dynamic import inside an
// `import.meta.env.DEV` branch, and responsive-preview.css must NOT be
// @import-ed from index.css: a static import is a side-effect import that
// Vite/Rollup NEVER tree-shakes, so the dock's styles would ship in the
// production CSS bundle even though `import.meta.env.DEV && <ResponsivePreview/>`
// dead-codes this component out of the production JS. At build time DEV is
// replaced with `false`, so Rollup drops the branch and responsive-preview.css
// never enters the production graph. In DEV it loads normally.
if (import.meta.env.DEV) {
  void import('../../styles/responsive-preview.css');
}

/**
 * Floating responsive previewer (React STAGING dev aid — never in production,
 * never in the WordPress build). Opens the CURRENT route inside a
 * device-sized <iframe> so real CSS media queries fire against the iframe's
 * OWN viewport width — a plain max-width div would not trigger them.
 * Hidden automatically when it detects it is itself inside the preview
 * iframe (recursion guard). `?bare=1` hides the dock entirely so QA
 * screenshots are not polluted by it.
 *
 * Adapted from the canonical reference:
 * a-american-self-storage/react/src/components/ResponsivePreview.jsx
 */
interface Device {
  id: string;
  label: string;
  sub: string;
  w: number;
  h: number;
}

const DEVICES: Device[] = [
  { id: 'mobile-s', label: 'Mobile S', sub: '360 × 740', w: 360, h: 740 },
  { id: 'mobile', label: 'Mobile', sub: '390 × 844', w: 390, h: 844 },
  { id: 'tablet', label: 'Tablet', sub: '768 × 1024', w: 768, h: 1024 },
  { id: 'laptop', label: 'Laptop', sub: '1280 × 800', w: 1280, h: 800 },
];

function loadPos(): { x: number; y: number } | null {
  try {
    const s = localStorage.getItem('rp-dock-pos');
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

/* Overlay chrome we must leave room for when fitting the device to the window:
   .rp-overlay has 20px padding on each side, and the .rp-bar row + its 12px gap
   costs ~56px of height. .rp-device carries a 10px "bezel" border on each side,
   so its rendered box is (w + 20) x (h + 20). */
const OVERLAY_PAD_X = 40;
const OVERLAY_CHROME_Y = 96;
const DEVICE_BEZEL = 20;

/* Breathing room between the dock and the review side panel when both are up. */
const DOCK_GAP = 12;
/* Fallbacks only — the real numbers are measured (dock) and read from the
   --rc-panel-w custom property in review.css (panel), so they cannot drift. */
const DOCK_W_FALLBACK = 140;
const PANEL_W_FALLBACK = 320;

export default function ResponsivePreview() {
  const inIframe = typeof window !== 'undefined' && window.self !== window.top;
  const [device, setDevice] = useState<Device | null>(null);
  const [landscape, setLandscape] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [win, setWin] = useState({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  });
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  // Stable body-level host for the overlay. The overlay MUST live outside the app
  // root (and outside CommentLayer's body portals) because the modal barrier below
  // works by inerting every OTHER child of <body> — the one element we skip has to
  // be a node we own and can identify, not a class name we look up.
  const hostRef = useRef<HTMLDivElement | null>(null);
  if (!hostRef.current && typeof document !== 'undefined') {
    hostRef.current = document.createElement('div');
    hostRef.current.className = 'rp-host';
  }
  // Is the review side panel (CommentLayer's right-edge drawer) open? It tells us
  // via `body.rc-panel-open` — the mirror of the `body.rp-preview-open` flag we set
  // below. See the "dock vs panel" note further down.
  const [panelOpen, setPanelOpen] = useState(false);
  // A comment thread / composer popover is open. Unlike the drawer it is anchored to
  // a pin, follows the scroll, and can land anywhere — including straight over this
  // dock — so there is no stable place to move the dock to.
  const [surfaceOpen, setSurfaceOpen] = useState(false);
  const [metrics, setMetrics] = useState({ dockW: DOCK_W_FALLBACK, panelW: PANEL_W_FALLBACK });

  useEffect(() => {
    setPos(loadPos());
  }, []);

  useEffect(() => {
    if (inIframe) return;
    const read = () => {
      setPanelOpen(document.body.classList.contains('rc-panel-open'));
      setSurfaceOpen(document.body.classList.contains('rc-surface-open'));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, [inIframe]);

  // Measure the dock and read the panel's real width off --rc-panel-w, so the
  // "does the dock still fit beside the panel?" decision uses the actual rendered
  // geometry instead of numbers hard-coded in two files that can drift apart.
  useLayoutEffect(() => {
    const w = dockRef.current?.offsetWidth;
    const declared = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--rc-panel-w'));
    setMetrics((m) => {
      const dockW = w && w > 0 ? w : m.dockW; // dock unmounted → keep last known width
      const panelW = declared > 0 ? declared : m.panelW;
      return m.dockW === dockW && m.panelW === panelW ? m : { dockW, panelW };
    });
  }, [collapsed, panelOpen, win.w]);

  // Selecting or closing a device always returns to PORTRAIT. Without this the
  // `landscape` flag leaks across devices — rotate Tablet, close, open Mobile S,
  // and you silently get 740 x 360 while the dock button promises 360 x 740.
  const pick = (d: Device | null) => {
    setDevice(d);
    setLandscape(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDevice(null);
        setLandscape(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Track the real window so the fit-scale recomputes on resize (and, via the
  // device/landscape state below, on device change + rotate).
  useEffect(() => {
    const onResize = () => setWin({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!inIframe) return;
    const el = document.documentElement;
    el.classList.add('rp-frame-doc');
    return () => el.classList.remove('rp-frame-doc');
  }, [inIframe]);

  // Mount the overlay's body-level host once (see hostRef). Kept for the whole
  // lifetime of the component, not per-open, so the barrier effect below always
  // has a stable node to exempt.
  useEffect(() => {
    if (inIframe) return;
    const host = hostRef.current;
    if (!host) return;
    document.body.appendChild(host);
    return () => host.remove();
  }, [inIframe]);

  /* ---- MODAL BARRIER ---------------------------------------------------------
     While a device preview is open, EVERYTHING outside the overlay is stranded
     behind an 86%-opaque backdrop: unclickable (the overlay eats every click) but
     still in the tab order. That is the whole bug class — an invisible pin you can
     Enter on, an invisible thread whose Delete you can reach, ten invisible nav
     links. It was previously patched by naming the offending surfaces in a CSS
     `display:none` list (`body.rp-preview-open .rc-controls, …`), which fails the
     moment anyone adds a surface the list does not name — and it never covered the
     review page-marks layer or the popover at all.

     So don't enumerate. Make the preview a REAL modal: mark every child of <body>
     except our own host `inert`. `inert` removes the entire subtree from the tab
     order, from hit-testing and from the a11y tree — the app root, CommentLayer's
     body portals (controls, brand bar, capture sheet, pins, boxes, draw rect,
     popover, panel), the dock, the site's own links: all of it, whatever it is and
     whenever it was added. A MutationObserver covers anything portaled in WHILE the
     preview is open, so a future surface cannot reintroduce the hole.

     React 18 does not accept `inert` as a JSX prop (React 19 added it), so it is
     set imperatively. Every attribute we set is tracked and removed on close — and
     on unmount, since this cleanup runs then too, including if the component
     unmounts while a preview is open. Elements that were already `inert` for their
     own reasons are left untouched and never un-inerted by us. */
  useEffect(() => {
    if (inIframe || !device) return;
    const host = hostRef.current;
    const inerted = new Set<HTMLElement>();
    const apply = () => {
      for (const node of Array.from(document.body.children)) {
        if (!(node instanceof HTMLElement)) continue;
        if (node === host || node.hasAttribute('inert')) continue;
        node.setAttribute('inert', '');
        inerted.add(node);
      }
    };
    apply();
    const mo = new MutationObserver(apply);
    mo.observe(document.body, { childList: true });
    // Pull focus into the modal. Anything that had focus is inside an inert subtree
    // now, so the browser has blurred it to <body>; land it on the overlay instead.
    stageRef.current?.focus();
    return () => {
      mo.disconnect();
      for (const node of inerted) node.removeAttribute('inert');
    };
  }, [inIframe, device]);

  /* ---- SCROLL LOCK -----------------------------------------------------------
     The parent page must not scroll under the modal. Lock the scroller while the
     preview is open and restore the exact offset on close. The scrollbar's width is
     added back as body padding so removing it does not reflow the (still visible,
     if blurred) page behind the backdrop. */
  useEffect(() => {
    if (inIframe || !device) return;
    const html = document.documentElement;
    const y = window.scrollY;
    const gutter = window.innerWidth - html.clientWidth;
    const prevPad = document.body.style.paddingRight;
    html.classList.add('rp-scroll-lock');
    if (gutter > 0) document.body.style.paddingRight = `${gutter}px`;
    return () => {
      html.classList.remove('rp-scroll-lock');
      document.body.style.paddingRight = prevPad;
      window.scrollTo(0, y);
    };
  }, [inIframe, device]);

  // While a device preview is open, hide the PARENT document's review chrome
  // (.rc-controls / .rc-brandbar). It sits behind the overlay backdrop and is
  // unusable — the live, usable review widget is the one rendered INSIDE the
  // device iframe. This is the VISUAL half only; `inert` above is what guarantees
  // nothing behind the backdrop is reachable. Guarded by the recursion check so the
  // iframe's own instance never sets the flag on its document.
  useEffect(() => {
    if (inIframe || !device) return;
    document.body.classList.add('rp-preview-open');
    return () => document.body.classList.remove('rp-preview-open');
  }, [inIframe, device]);

  // Strip entirely from production builds.
  if (!import.meta.env.DEV) return null;
  if (inIframe) return null; // recursion guard

  const bare = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('bare') === '1';
  if (bare) return null;

  const src = window.location.pathname + window.location.search;
  const w = device ? (landscape ? device.h : device.w) : 0;
  const h = device ? (landscape ? device.w : device.h) : 0;

  // Fit-to-window: scale the device DOWN (never up) so its bottom edge — and
  // therefore anything position:fixed to the iframe's viewport bottom, like the
  // review widget — is always visible without scrolling the overlay. The iframe
  // keeps its TRUE pixel width/height, so its own viewport (and its CSS media
  // queries) stay honest; only the visual presentation is scaled.
  const scale = device
    ? Math.max(
        0.2,
        Math.min(
          1,
          (win.w - OVERLAY_PAD_X) / (w + DEVICE_BEZEL),
          (win.h - OVERLAY_CHROME_Y) / (h + DEVICE_BEZEL),
        ),
      )
    : 1;
  const pct = Math.round(scale * 100);

  const startDrag = (e: React.PointerEvent) => {
    const dock = (e.currentTarget as HTMLElement).closest('.rp-dock') as HTMLElement | null;
    if (!dock) return;
    const r = dock.getBoundingClientRect();
    dragRef.current = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onDrag = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const x = Math.max(4, Math.min(window.innerWidth - 60, e.clientX - dragRef.current.dx));
    const y = Math.max(4, Math.min(window.innerHeight - 60, e.clientY - dragRef.current.dy));
    setPos({ x, y });
  };
  const endDrag = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    setPos((p) => {
      if (p) {
        try {
          localStorage.setItem('rp-dock-pos', JSON.stringify(p));
        } catch {
          /* ignore */
        }
      }
      return p;
    });
  };

  /* ---- dock vs. review panel -------------------------------------------------
     Both are pinned to the right edge, so they physically collide. Restacking
     them only chooses WHICH ONE is broken: the dock on top click-jacks the
     drawer's rows, the drawer on top hides the dock while leaving its five
     buttons in the tab order behind an opaque panel — a keyboard user tabs into
     an invisible control and switches device. So we don't stack, we RESOLVE:

       • room beside the panel  → slide the dock clear of it; both stay usable.
       • no room (narrow view)  → UNMOUNT the dock. Not `pointer-events: none`
                                  (still focusable), not `visibility: hidden`
                                  (fragile); removal is the only state where
                                  nothing invisible can be tabbed to. Close the
                                  panel and the dock returns.
       • a THREAD is open       → UNMOUNT. A popover is pin-anchored and scrolls
                                  with the page, so it can cover the dock at any
                                  width and there is nowhere to move to. The same
                                  rule applies for the same reason: the review layer
                                  correctly outranks the dock, so a dock left mounted
                                  under an open thread is exactly the occluded-but-
                                  focusable control we are eliminating. Closing the
                                  thread brings it straight back.

     This is the mirror image of `body.rp-preview-open`, which display:none's the
     review chrome while a device preview owns the screen (§5). A preview overlay
     already hides the panel, so `device` being open means there is no collision. */
  const panelBlocking = panelOpen && !device;
  const reserved = panelBlocking ? Math.min(metrics.panelW, win.w) + DOCK_GAP : 0;
  const maxLeft = win.w - reserved - metrics.dockW; // left-most x the dock may occupy
  const showDock = !surfaceOpen && (!panelBlocking || maxLeft >= 4);

  const dockStyle: React.CSSProperties | undefined = pos
    ? {
        // Dragged position, clamped out of the panel's column.
        left: Math.max(4, Math.min(pos.x, maxLeft)),
        top: pos.y,
        right: 'auto',
        bottom: 'auto',
        transform: 'none',
      }
    : reserved
      ? { right: reserved }
      : undefined;

  return (
    <>
      {showDock && (
        <div className="rp-dock" role="toolbar" aria-label="Responsive preview" style={dockStyle} ref={dockRef}>
          <div className="rp-dock__handle" onPointerDown={startDrag} onPointerMove={onDrag} onPointerUp={endDrag} title="Drag to move">
            <span className="rp-dock__grip" aria-hidden="true">
              ⠿
            </span>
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

          {!collapsed &&
            DEVICES.map((d) => (
              <button
                key={d.id}
                className={'rp-btn' + (device && device.id === d.id ? ' is-active' : '')}
                onClick={() => pick(device && device.id === d.id ? null : d)}
                title={`${d.label} — ${d.sub}`}
              >
                <span className="rp-btn__label">{d.label}</span>
                <span className="rp-btn__sub">{d.sub}</span>
              </button>
            ))}
        </div>
      )}

      {/* Portaled into our own body-level host: it must sit OUTSIDE the app root and
          outside CommentLayer's body portals, because the modal barrier inerts every
          body child except this host. Rendered inline it would inert itself. */}
      {device && hostRef.current && createPortal(
        <div className="rp-overlay" role="dialog" aria-modal="true" aria-label={`${device.label} preview`} onClick={() => pick(null)}>
          <div className="rp-stage" ref={stageRef} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
            <div className="rp-bar">
              <span className="rp-bar__name">{device.label}</span>
              <span className="rp-bar__dims">
                {w} × {h}
                {scale < 1 && ` · ${pct}%`}
              </span>
              <button className="rp-bar__btn" onClick={() => setLandscape((v) => !v)} title="Rotate">
                ⤢ Rotate
              </button>
              <button className="rp-bar__btn" onClick={() => pick(null)} title="Close (Esc)">
                ✕ Close
              </button>
            </div>
            {/* .rp-device-fit takes the SCALED layout box (a transform alone does not
                affect layout, so the overlay would still scroll without it). */}
            <div
              className="rp-device-fit"
              style={{ width: (w + DEVICE_BEZEL) * scale + 'px', height: (h + DEVICE_BEZEL) * scale + 'px' }}
            >
              <div className="rp-device" style={{ width: w + 'px', height: h + 'px', transform: `scale(${scale})` }}>
                {/* TRUE device pixels — the iframe's own viewport, so its media queries are honest. */}
                <iframe
                  className="rp-frame"
                  src={src}
                  title={`${device.label} preview`}
                  width={w}
                  height={h}
                  style={{ width: w + 'px', height: h + 'px' }}
                />
              </div>
            </div>
          </div>
        </div>,
        hostRef.current
      )}
    </>
  );
}
