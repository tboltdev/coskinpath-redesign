import type { Anchor } from './types'

const clamp = (n: number) => Math.max(0, Math.min(100, n))

export function pctWithin(rect: { left: number; top: number; width: number; height: number }, x: number, y: number) {
  return {
    xPct: clamp(((x - rect.left) / rect.width) * 100),
    yPct: clamp(((y - rect.top) / rect.height) * 100),
  }
}

export function pointFromPct(rect: { left: number; top: number; width: number; height: number }, xPct: number, yPct: number) {
  return { x: rect.left + (xPct / 100) * rect.width, y: rect.top + (yPct / 100) * rect.height }
}

// Walk up from the clicked node to the nearest [data-rp] element, else build a short CSS path.
function selectorFor(el: Element): string {
  let node: Element | null = el
  while (node && node !== document.body) {
    const rp = node.getAttribute('data-rp')
    if (rp) return `[data-rp="${rp}"]`
    node = node.parentElement
  }
  // fallback: nth-of-type path (max 3 levels)
  const parts: string[] = []
  node = el
  for (let i = 0; node && node !== document.body && i < 3; i++) {
    const tag = node.tagName.toLowerCase()
    const parent: Element | null = node.parentElement
    const idx = parent ? Array.from(parent.children).filter((c: Element) => c.tagName === node!.tagName).indexOf(node) + 1 : 1
    parts.unshift(`${tag}:nth-of-type(${idx})`)
    node = parent
  }
  return parts.join(' > ') || 'body'
}

// page-coordinate rect of an element (includes scroll)
function pageRectOf(el: HTMLElement) {
  const r = el.getBoundingClientRect()
  return { left: r.left + window.scrollX, top: r.top + window.scrollY, width: r.width, height: r.height }
}

// Point anchor — a single click spot.
export function makeAnchor(target: Element, pageX: number, pageY: number): Anchor {
  const selector = selectorFor(target)
  const anchorEl = (document.querySelector(selector) as HTMLElement) || document.body
  const rect = pageRectOf(anchorEl)
  const { xPct, yPct } = pctWithin(rect, pageX, pageY)
  return { selector, xPct, yPct, viewport: window.innerWidth }
}

// Box/region anchor — a drag from (x1,y1) to (x2,y2). Stores top-left + width/height as %.
export function makeBoxAnchor(target: Element, x1: number, y1: number, x2: number, y2: number): Anchor {
  const selector = selectorFor(target)
  const anchorEl = (document.querySelector(selector) as HTMLElement) || document.body
  const rect = pageRectOf(anchorEl)
  const tl = pctWithin(rect, Math.min(x1, x2), Math.min(y1, y2))
  const br = pctWithin(rect, Math.max(x1, x2), Math.max(y1, y2))
  return {
    selector,
    xPct: tl.xPct, yPct: tl.yPct,
    wPct: br.xPct - tl.xPct, hPct: br.yPct - tl.yPct,
    viewport: window.innerWidth,
  }
}

export interface ResolvedAnchor { x: number; y: number; w?: number; h?: number }

// Returns absolute page coords (and box size if it's a region), or null if the element isn't on the page.
export function resolveAnchor(a: Anchor): ResolvedAnchor | null {
  const el = document.querySelector(a.selector) as HTMLElement | null
  if (!el) return null
  const rect = pageRectOf(el)
  const p = pointFromPct(rect, a.xPct, a.yPct)
  if (a.wPct != null && a.hPct != null) {
    return { x: p.x, y: p.y, w: (a.wPct / 100) * rect.width, h: (a.hPct / 100) * rect.height }
  }
  return { x: p.x, y: p.y }
}
