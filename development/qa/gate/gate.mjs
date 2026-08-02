/**
 * CoSkinPath — deterministic fidelity gate.
 *
 * Measures the RENDER, not the code. Runs against ANY base URL so the same gate
 * can be calibrated on the approved static reference (http://localhost:8899)
 * and then pointed at the React benchmark.
 *
 *   node gate.mjs --base http://localhost:8899 --mode static
 *   node gate.mjs --base http://localhost:5173 --mode react
 *
 * Exit 0 = all gates pass. Exit 1 = at least one FAIL.
 */
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import fs from 'node:fs';
import path from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), [])
);
const BASE = (args.base || 'http://localhost:8899').replace(/\/$/, '');
const MODE = args.mode || 'static';
const OUT = path.resolve(args.out || `./shots-${MODE}`);
fs.mkdirSync(OUT, { recursive: true });

const SLUGS = [
  'home', 'about', 'dermatopathology', 'histology',
  'ihc-special-stains', 'consultations-second-opinions', 'contact',
];
const urlFor = (slug) =>
  MODE === 'static'
    ? `${BASE}/${slug}.html`
    : `${BASE}/${slug === 'home' ? '' : slug}?bare=1`;

const LOGO_ASPECT = 821 / 279; // 2.9427
const WIDTHS_LOGO = [1600, 1440, 1100, 1000, 901, 900, 768, 720, 390, 360];
const WIDTHS_OVERFLOW = [360, 390, 430, 520, 720, 721, 768, 900, 901, 1000, 1100, 1240, 1440, 1600];

const results = [];
const rec = (page, width, check, pass, detail) => {
  results.push({ page, width, check, pass, detail });
  if (!pass) console.log(`  FAIL [${check}] ${page} @${width ?? '-'} :: ${detail}`);
};

const near = (a, b, tol) => Math.abs(a - b) <= tol;
const key = (r, g, b) => `${r},${g},${b}`;

/* ---------- in-page probes (run in the browser) ---------- */

const probeLogo = () => {
  const img = document.querySelector('.logo img');
  if (!img) return { found: false };
  const r = img.getBoundingClientRect();
  const cs = getComputedStyle(document.querySelector('.logo'));
  return {
    found: true, w: +r.width.toFixed(2), h: +r.height.toFixed(2),
    aspect: r.height ? +(r.width / r.height).toFixed(3) : 0,
    flex: cs.flexGrow + '/' + cs.flexShrink + '/' + cs.flexBasis,
  };
};

const probeNavWrap = () => {
  const ul = document.querySelector('nav.main-nav ul');
  if (!ul || getComputedStyle(ul).display === 'none') return { visible: false };
  const kids = [...ul.children].filter((e) => e.offsetParent !== null);
  const tops = [...new Set(kids.map((e) => Math.round(e.getBoundingClientRect().top)))];
  return { visible: true, items: kids.length, rows: tops.length, tops };
};

const probeHero = () => {
  const hero = document.querySelector('.hero');
  if (!hero) return { found: false };
  const all = [hero, ...hero.querySelectorAll('*')];
  let polygons = 0, beziers = 0, animated = 0, paths = 0;
  const anim = [];
  for (const el of all) {
    const cs = getComputedStyle(el);
    const cp = cs.clipPath || '';
    if (/polygon\(/i.test(cp)) polygons++;
    if (/path\(/i.test(cp) && /[CS]/.test(cp)) beziers++;
    if ((cs.animationName && cs.animationName !== 'none') || (cs.transitionProperty !== 'none' && /transform/.test(cs.transitionProperty) && cs.animationName !== 'none')) {
      // count only real keyframe animations
    }
    if (cs.animationName && cs.animationName !== 'none') { animated++; anim.push(el.className + ':' + cs.animationName); }
  }
  for (const p of hero.querySelectorAll('svg path')) {
    paths++;
    const d = p.getAttribute('d') || '';
    if (/[CSQ]/.test(d)) beziers++;
    if (/polygon/i.test(d)) polygons++;
  }
  const r = hero.getBoundingClientRect();
  return {
    found: true, polygons, beziers, animated, anim, svgPaths: paths,
    bottom: Math.round(r.bottom + window.scrollY),
    height: Math.round(r.height),
  };
};

const probeJunctionRule = () => {
  // Proves the adjacent-sibling combinator survived the port.
  const hero = document.querySelector('.hero');
  if (!hero) return { found: false };
  const next = hero.nextElementSibling;
  if (!next) return { found: true, next: null };
  const cs = getComputedStyle(next);
  return {
    found: true,
    next: next.className || next.tagName,
    isImmediateSibling: true,
    borderTop: cs.borderTopWidth,
    paddingTop: cs.paddingTop,
    bg: cs.backgroundColor,
  };
};

const probeSectionBgs = () => {
  // .hero is EXCLUDED on purpose. Alternation applies to SECTIONS. The hero->section
  // boundary must be CONTINUOUS (same colour) BY DESIGN: at <=720px .hero-wave-a takes
  // background:var(--hwa-next-bg) so the hem and the section below are ONE surface.
  // Including the hero produced a false FAIL at 390. JUNCTION-SEAM is the real junction test.
  const secs = [...document.querySelectorAll('main > *, .hero ~ *')].filter((e) => !e.classList.contains('hero')).filter((e) => {
    const cs = getComputedStyle(e);
    return e.offsetParent !== null && cs.display !== 'none' && e.getBoundingClientRect().height > 40;
  });
  const seen = [];
  for (const e of secs) {
    const cs = getComputedStyle(e);
    let bg = cs.backgroundColor;
    if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = 'transparent';
    seen.push({ cls: (e.className || e.tagName).toString().split(' ').slice(0, 2).join('.'), bg });
  }
  return seen;
};

const probeButton = () => {
  const b = document.querySelector('.btn-gradient');
  if (!b) return { found: false };
  const cs = getComputedStyle(b);
  return {
    found: true,
    bgImage: cs.backgroundImage,
    color: cs.color,
    fontSize: cs.fontSize,
    fontWeight: cs.fontWeight,
    whiteSpace: cs.whiteSpace,
  };
};

const probeLinks = () => {
  const anchors = [...document.querySelectorAll('a')];
  const dead = anchors
    .filter((a) => {
      const h = a.getAttribute('href');
      return h === null || h.trim() === '' || h.trim() === '#';
    })
    .map((a) => (a.textContent || '').trim().slice(0, 40) || '(empty)');

  // Fake-link affordance detector: an element that LOOKS like a link but has no
  // a[href]/button ancestor and wraps no real control. An <a>-only crawl is
  // structurally blind to this defect — the defect IS the absence of an <a>.
  const fakes = [];
  for (const el of document.querySelectorAll('span, div, p, li')) {
    if (el.closest('a[href], button')) continue;
    if (el.querySelector('a[href], button')) continue;
    if (el.offsetParent === null) continue;
    const cs = getComputedStyle(el);
    const cls = (el.className || '').toString();
    const looksLink =
      cs.cursor === 'pointer' ||
      /(^|\s)(service-link|tile-link|nav-link|footer-link)(\s|$)/.test(cls) ||
      !!el.querySelector('.arrow-chip');
    if (looksLink && (el.textContent || '').trim()) {
      fakes.push(cls.slice(0, 50) + ' :: ' + (el.textContent || '').trim().slice(0, 40));
    }
  }
  return { total: anchors.length, dead, fakes };
};

const probeOverflow = () => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
});

/* ---------- pixel scan of the hero -> section junction ---------- */

async function scanJunction(page, slug, width, heroBottom) {
  const band = { top: Math.max(0, heroBottom - 6), height: 22 };
  const buf = await page.screenshot({
    clip: { x: 0, y: band.top, width, height: band.height },
    fullPage: true,
  });
  const png = PNG.sync.read(buf);
  fs.writeFileSync(path.join(OUT, `junction-${slug}-${width}.png`), PNG.sync.write(png));

  // Modal colour of the whole band, then flag any row where >75% of pixels differ from it.
  const counts = new Map();
  const at = (x, y) => {
    const i = (png.width * y + x) << 2;
    return [png.data[i], png.data[i + 1], png.data[i + 2]];
  };
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      const [r, g, b] = at(x, y);
      const k = key(r, g, b);
      counts.set(k, (counts.get(k) || 0) + 1);
    }
  const modal = [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0].split(',').map(Number);

  const badRows = [];
  for (let y = 0; y < png.height; y++) {
    let diff = 0;
    for (let x = 0; x < png.width; x++) {
      const [r, g, b] = at(x, y);
      if (!(near(r, modal[0], 4) && near(g, modal[1], 4) && near(b, modal[2], 4))) diff++;
    }
    const pct = diff / png.width;
    if (pct > 0.75) {
      const [r, g, b] = at(Math.floor(png.width / 2), y);
      badRows.push({ y: band.top + y, pct: +(pct * 100).toFixed(1), sample: key(r, g, b) });
    }
  }
  return { modal: key(...modal), distinct: counts.size, badRows };
}

/* ---------- main ---------- */

const browser = await chromium.launch();
console.log(`\n=== CoSkinPath gate — ${MODE.toUpperCase()} @ ${BASE} ===\n`);

for (const slug of SLUGS) {
  console.log(`--- ${slug}`);
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce', // resolves .reveal instantly => deterministic pixels
  });
  const page = await ctx.newPage();
  const consoleErrors = [];
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text().slice(0, 120)));
  page.on('pageerror', (e) => consoleErrors.push('PAGEERROR: ' + String(e).slice(0, 120)));

  const resp = await page.goto(urlFor(slug), { waitUntil: 'networkidle' });
  if (!resp || !resp.ok()) { rec(slug, null, 'LOAD', false, `HTTP ${resp && resp.status()}`); await ctx.close(); continue; }

  /* --- LOGO across the full staircase, incl. the 901px crush point --- */
  for (const w of WIDTHS_LOGO) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(60);
    const L = await page.evaluate(probeLogo);
    if (!L.found) { rec(slug, w, 'LOGO', false, 'no .logo img'); continue; }
    const expectH = w <= 720 ? 44 : 60;
    const okH = near(L.h, expectH, 1);
    const okA = near(L.aspect, LOGO_ASPECT, 0.03);
    rec(slug, w, 'LOGO', okH && okA,
      `h=${L.h} (want ${expectH}) aspect=${L.aspect} (want ${LOGO_ASPECT.toFixed(3)}) flex=${L.flex}`);
  }

  /* --- NAV must not wrap --- */
  for (const w of [1600, 1440, 1100, 1000, 950, 901]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(60);
    const N = await page.evaluate(probeNavWrap);
    if (!N.visible) { rec(slug, w, 'NAV-NOWRAP', true, 'nav hidden (mobile)'); continue; }
    rec(slug, w, 'NAV-NOWRAP', N.rows === 1, `items=${N.items} rows=${N.rows}`);
  }

  /* --- HORIZONTAL OVERFLOW 360 -> 1600 --- */
  for (const w of WIDTHS_OVERFLOW) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(60);
    const O = await page.evaluate(probeOverflow);
    rec(slug, w, 'NO-OVERFLOW', O.scrollWidth <= O.clientWidth + 1,
      `scrollW=${O.scrollWidth} clientW=${O.clientWidth}`);
  }

  /* --- HERO + JUNCTION + SECTIONS + BUTTON + LINKS at 1440 and 390 --- */
  for (const w of [1440, 390]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(120);

    const H = await page.evaluate(probeHero);
    if (!H.found) { rec(slug, w, 'HERO', false, 'no .hero'); continue; }
    rec(slug, w, 'HERO-CURVED', H.polygons === 0 && H.beziers > 0,
      `polygon=${H.polygons} bezier=${H.beziers} svgPaths=${H.svgPaths}`);
    rec(slug, w, 'HERO-NO-ANIM', H.animated === 0, `animated=${H.animated} ${H.anim.join(',')}`);

    const J = await page.evaluate(probeJunctionRule);
    if (J.next) {
      const expectZero = /credential-band/.test(J.next);
      rec(slug, w, 'JUNCTION-RULE', expectZero ? J.borderTop === '0px' : true,
        `hero+${J.next} borderTop=${J.borderTop} padTop=${J.paddingTop} bg=${J.bg}`);
    }

    const S = await scanJunction(page, slug, w, H.bottom);
    rec(slug, w, 'JUNCTION-SEAM', S.badRows.length === 0,
      `modal=${S.modal} distinct=${S.distinct} badRows=${JSON.stringify(S.badRows)}`);

    const B = await page.evaluate(probeSectionBgs);
    let dup = null;
    for (let i = 1; i < B.length; i++) if (B[i].bg === B[i - 1].bg && B[i].bg !== 'transparent') { dup = `${B[i - 1].cls} & ${B[i].cls} both ${B[i].bg}`; break; }
    rec(slug, w, 'SECTION-ALT', dup === null, dup || `${B.length} sections, no adjacent dupes`);

    const BT = await page.evaluate(probeButton);
    if (BT.found) {
      const okBg = /741b47|116, 27, 71/i.test(BT.bgImage) && /a64d79|166, 77, 121/i.test(BT.bgImage);
      const okTxt = /255, 255, 255/.test(BT.color) && BT.fontSize === '15px' && +BT.fontWeight >= 700;
      rec(slug, w, 'GRADIENT-BTN', okBg && okTxt,
        `bg=${BT.bgImage.slice(0, 70)} color=${BT.color} size=${BT.fontSize} weight=${BT.fontWeight}`);
    } else rec(slug, w, 'GRADIENT-BTN', false, 'no .btn-gradient found');

    const K = await page.evaluate(probeLinks);
    rec(slug, w, 'NO-DEAD-LINKS', K.dead.length === 0, `anchors=${K.total} dead=${JSON.stringify(K.dead)}`);
    rec(slug, w, 'NO-FAKE-LINKS', K.fakes.length === 0, `fakes=${JSON.stringify(K.fakes)}`);
  }

  /* --- full-page screenshots at 1440 + 390 for the eyeball diff --- */
  for (const w of [1440, 390]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(OUT, `${slug}-${w}.png`), fullPage: true });
  }

  if (consoleErrors.length) rec(slug, null, 'CONSOLE', false, consoleErrors.slice(0, 3).join(' | '));
  else rec(slug, null, 'CONSOLE', true, 'no errors');

  await ctx.close();
}

await browser.close();

/* ---------- verdict ---------- */
const fails = results.filter((r) => !r.pass);
const byCheck = {};
for (const r of results) {
  byCheck[r.check] ??= { pass: 0, fail: 0 };
  byCheck[r.check][r.pass ? 'pass' : 'fail']++;
}
console.log('\n=== SUMMARY ===');
for (const [c, v] of Object.entries(byCheck)) {
  console.log(`${v.fail === 0 ? 'PASS' : 'FAIL'}  ${c.padEnd(16)} ${v.pass} pass / ${v.fail} fail`);
}
console.log(`\nTOTAL: ${results.length - fails.length}/${results.length} passed. Screenshots -> ${OUT}`);
if (fails.length) {
  console.log('\n=== FAILURES ===');
  for (const f of fails) console.log(`  ${f.check} | ${f.page} @${f.width ?? '-'} | ${f.detail}`);
}
process.exit(fails.length ? 1 : 0);
