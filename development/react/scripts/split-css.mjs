#!/usr/bin/env node
/**
 * CSS PORT CONTRACT — deterministic shared/page-scoped CSS splitter.
 *
 * Reads the <style> blocks out of all seven approved static pages, parses them
 * into individual rules (correctly descending into @media / @keyframes blocks),
 * and computes which rules are BYTE-IDENTICAL (whitespace-normalized) across
 * ALL SEVEN pages. Identical rules -> src/styles/shell.css (imported once,
 * globally, unscoped). Everything that differs -> src/styles/pages/<slug>.css,
 * with every selector prefixed with that page's scope class (.page-<slug>),
 * except selectors inside @keyframes (percentage/from/to) which are never
 * prefixed (that would be nonsensical) and :root (never appears here since the
 * token block is always shared).
 *
 * This is a build-time tool, not part of the shipped app.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DESIGN_HTML = path.resolve(__dirname, '../../design/html');
const OUT_STYLES = path.resolve(__dirname, '../src/styles');

const PAGES = [
  { slug: 'home', file: 'home.html' },
  { slug: 'about', file: 'about.html' },
  { slug: 'dermatopathology', file: 'dermatopathology.html' },
  { slug: 'histology', file: 'histology.html' },
  { slug: 'ihc-special-stains', file: 'ihc-special-stains.html' },
  { slug: 'consultations-second-opinions', file: 'consultations-second-opinions.html' },
  { slug: 'contact', file: 'contact.html' },
];

function extractStyleText(html) {
  const blocks = [];
  const re = /<style>([\s\S]*?)<\/style>/g;
  let m;
  while ((m = re.exec(html))) blocks.push(m[1]);
  return blocks.join('\n');
}

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

// Recursive-descent tokenizer: turns a CSS string into a tree of
// {kind:'rule', selector, body} | {kind:'at', header, children:[...]}
function parseCss(css) {
  let i = 0;
  const n = css.length;

  function parseNodes(stopAtCloseBrace) {
    const nodes = [];
    while (i < n) {
      while (i < n && /\s/.test(css[i])) i++;
      if (i >= n) break;
      if (css[i] === '}') {
        if (stopAtCloseBrace) { i++; return nodes; }
        i++;
        continue;
      }
      const start = i;
      while (i < n && css[i] !== '{' && css[i] !== '}') i++;
      if (i >= n || css[i] === '}') { i++; continue; } // malformed tail, skip
      const header = css.slice(start, i).trim();
      i++; // consume '{'
      if (header.startsWith('@')) {
        const children = parseNodes(true);
        nodes.push({ kind: 'at', header, children });
      } else {
        const bodyStart = i;
        let depth = 1;
        while (i < n && depth > 0) {
          if (css[i] === '{') depth++;
          else if (css[i] === '}') depth--;
          if (depth > 0) i++;
        }
        const body = css.slice(bodyStart, i).trim();
        i++; // consume matching '}'
        nodes.push({ kind: 'rule', selector: header, body });
      }
    }
    return nodes;
  }

  return parseNodes(false);
}

function normalize(s) {
  return s.replace(/\s+/g, ' ').replace(/;\s*}/g, '}').trim();
}

function flatten(nodes, ctx, out) {
  for (const node of nodes) {
    if (node.kind === 'rule') {
      out.push({ ctx, selector: node.selector, body: node.body });
    } else {
      flatten(node.children, ctx ? `${ctx}>>${node.header}` : node.header, out);
    }
  }
  return out;
}

// --- 1. Load + parse each page ---------------------------------------------
const perPage = {};
for (const { slug, file } of PAGES) {
  const html = readFileSync(path.join(DESIGN_HTML, file), 'utf8');
  const css = stripComments(extractStyleText(html));
  const tree = parseCss(css);
  const flat = flatten(tree, null, []);
  perPage[slug] = { tree, flat };
}

// --- 2. Build a key -> {pages: Set, normBodies: Map<page,string>} index ----
// key = ctx + '::' + selector
const keyIndex = new Map();
for (const { slug } of PAGES) {
  for (const item of perPage[slug].flat) {
    const key = `${item.ctx || ''}::${item.selector}`;
    if (!keyIndex.has(key)) keyIndex.set(key, new Map());
    keyIndex.get(key).set(slug, normalize(item.body));
  }
}

const ALL_SLUGS = PAGES.map((p) => p.slug);
function isKeyframesCtx(ctx) {
  if (!ctx) return false;
  const parts = ctx.split('>>');
  return parts.some((p) => p.startsWith('@keyframes') || p.startsWith('@-webkit-keyframes'));
}

const sharedKeys = new Set();
for (const [key, bodiesByPage] of keyIndex.entries()) {
  if (bodiesByPage.size !== ALL_SLUGS.length) continue; // must appear on all 7
  const values = [...bodiesByPage.values()];
  const allSame = values.every((v) => v === values[0]);
  if (allSame) sharedKeys.add(key);
}

// --- 3. Emit shell.css: shared rules, in home.html's traversal order, dedup
function ctxToWrapperChain(ctx) {
  return ctx ? ctx.split('>>') : [];
}

function renderRule(selector, body, prefix) {
  const sel = prefix && !isKeyframesSelectorContext
    ? selector
    : selector;
  return `${sel}{${body}}`;
}

function emitTree(nodes, ctx, opts, out, indent) {
  const pad = '  '.repeat(indent);
  for (const node of nodes) {
    if (node.kind === 'rule') {
      const key = `${ctx || ''}::${node.selector}`;
      const shared = sharedKeys.has(key);
      if (opts.mode === 'shared' && !shared) continue;
      if (opts.mode === 'page' && shared) continue;
      let selector = node.selector;
      if (opts.mode === 'page' && !isKeyframesCtx(ctx) && opts.pageScope) {
        selector = selector
          .split(',')
          .map((s) => `.${opts.pageScope} ${s.trim()}`)
          .join(',\n  ');
      }
      out.push(`${pad}${selector}{\n${pad}  ${node.body.replace(/;\s*/g, ';\n' + pad + '  ').replace(/;\s*\n\s*$/,';\n'+pad)}\n${pad}}`);
    } else {
      const childCtx = ctx ? `${ctx}>>${node.header}` : node.header;
      const childOut = [];
      emitTree(node.children, childCtx, opts, childOut, indent + 1);
      if (childOut.length) {
        out.push(`${pad}${node.header} {\n${childOut.join('\n\n')}\n${pad}}`);
      }
    }
  }
}

let isKeyframesSelectorContext = false; // unused placeholder, kept simple

mkdirSync(OUT_STYLES, { recursive: true });
mkdirSync(path.join(OUT_STYLES, 'pages'), { recursive: true });

// shell.css from home.html's tree (home.html is the most complete: it's a
// superset containing every generic/shared component rule)
const shellOut = [];
emitTree(perPage.home.tree, null, { mode: 'shared' }, shellOut, 0);
const sharedRuleCount = sharedKeys.size;
writeFileSync(
  path.join(OUT_STYLES, 'shell.css'),
  `/* AUTO-GENERATED by scripts/split-css.mjs — DO NOT HAND-EDIT.\n` +
    `   Rules byte-identical (whitespace-normalized) across all seven approved\n` +
    `   pages. Re-run the script if design/html/*.html changes. */\n\n` +
    shellOut.join('\n\n') +
    '\n'
);

// page-scoped css per page
const perPageCounts = {};
for (const { slug } of PAGES) {
  const out = [];
  emitTree(perPage[slug].tree, null, { mode: 'page', pageScope: `page-${slug}` }, out, 0);
  perPageCounts[slug] = countRules(out);
  writeFileSync(
    path.join(OUT_STYLES, 'pages', `${slug}.css`),
    `/* AUTO-GENERATED by scripts/split-css.mjs — DO NOT HAND-EDIT.\n` +
      `   Page-specific rules for "${slug}" — every selector scoped under .page-${slug}.\n` +
      `   Apply the .page-${slug} class to an ANCESTOR of this page's rendered content\n` +
      `   (never a wrapper inserted BETWEEN the hero and the section that follows it —\n` +
      `   see HAZARD 3 / the .hero + .section and .hero + .credential-band combinators). */\n\n` +
      out.join('\n\n') +
      '\n'
  );
}

function countRules(strArr) {
  // crude count: number of top-level "{" minus nested — good enough for a summary
  return strArr.join('\n').split('{').length - 1;
}

// --- 4. Report -------------------------------------------------------------
console.log('--- CSS split report ---');
console.log(`Shared rule-keys (byte-identical across all 7 pages): ${sharedRuleCount}`);
for (const { slug } of PAGES) {
  console.log(`  page-specific rules written for ${slug}: ~${perPageCounts[slug]}`);
}

// Confirm the two named hazard rules are page-scoped, not shared
function keyStatus(selectorSubstr) {
  for (const [key, bodies] of keyIndex.entries()) {
    if (key.includes(selectorSubstr)) {
      return { key, shared: sharedKeys.has(key), pages: [...bodies.keys()] };
    }
  }
  return null;
}
console.log('\n--- Hazard verification ---');
console.log('.hero-wave-a (--hwa-h) status:', JSON.stringify(keyStatus('.hero-wave-a{') || keyStatus('.hero-wave-a')));
console.log('.hero + .section status:', JSON.stringify(keyStatus('.hero + .section')));
console.log('.hero + .credential-band status:', JSON.stringify(keyStatus('.hero + .credential-band')));
