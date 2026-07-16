# coskinpath — Website Redesign

**Goal:** Redesign of Colorado Skin Pathology — modern, credible, conversion-focused, dual-audience (clinicians + patients) dermatopathology site. Brief: `coskinpath-redesign-prompt.md`.
**Live site assessed:** https://www.coskinpath.com/
**Current platform:** WordPress (⚠️ NOT Divi — intake was wrong) — KingComposer-style builder (abandoned) + Apus-family theme + Slider Revolution + Contact Form 7; dated stack. See assessment.
**Target platform:** WordPress block theme (React benchmark first, per fleet standard)
**Onboarded:** 2026-07-08 · **Assessed/scraped:** 2026-07-08 · **Design brief + Home/About copy received:** 2026-07-10 · **React v1 built, client-reviewed, REJECTED:** 2026-07-10 · **React v2 rebuild (current):** 2026-07-13 · **Review layer restored + v1 feedback re-triaged:** 2026-07-14

## Status
- [x] Onboarded (structure scaffolded, Context captured)
- [x] Existing site assessed / scraped — locked manifest + per-page JSON, 8 screenshots, computed brand tokens, content inventory, assessment
- [x] Design brief received (`coskinpath-redesign-prompt.md`) + Home/About copy (`content/home.md`, `content/about.md`) — 2026-07-10
- [x] Design stage — `design/DESIGN.md` token table + `design/html/*.html` + desktop-1440 / mobile-390 screenshots
- [x] Post-Design content-fidelity QA — **PASS** (devy-qa, 2026-07-10)
- [x] React **v1** benchmark — built, reviewed by the client (Al + Alfie left 5 comments), then **REJECTED**. Archived at `_archive-react-v1-rejected/`. Do not resume it.
- [x] React **v2** rebuild (`react/`) — CURRENT benchmark. 7 routes, serves at **http://localhost:5179/**
- [x] **Review comment layer restored into v2** (2026-07-14) — was dropped in the v2 rebuild, taking the client's feedback offscreen with it. Ported back from v1; all 5 comments carried across verbatim and re-anchored.
- [x] v1 feedback re-triaged against v2 — **all 5 comments RESOLVED by the v2 redesign** (measured evidence, see below). PM cards 524/525/526/527/529 completed on board 523.
- [ ] **HUMAN QA checkpoint — AWAITING DAVE'S GO/NO-GO on the React v2 build** ← we are here
- [ ] WordPress build (LocalWP) — off the same DESIGN.md tokens; needs LocalWP path from Dave
- [ ] Post-build QA (WordPress) → HUMAN QA → ship

## ▶️ RESUME HERE (updated 2026-07-14 — React v2 + review layer live, awaiting HUMAN QA)
**Where we are:** The **React v2 rebuild is the current benchmark** and serves at **http://localhost:5179/** with 7 routes (`/`, `/about`, `/dermatopathology`, `/histology`, `/ihc-special-stains`, `/consultations-second-opinions`, `/contact`). The v2 rebuild had silently shipped **without the review-comment tool**, which is how Al's 5 comments "disappeared" — the tool has now been ported back in and the comments restored. Pipeline is PAUSED at HUMAN QA: Dave reviews the running React app and gives go/no-go before the WordPress build starts.

**To re-run the React app:** `cd react && npm run dev` → **http://localhost:5179/** (port PINNED via `strictPort` in `vite.config.ts` — do not change it; it's the tunnel target for client review. `allowedHosts: ['.trycloudflare.com']` is set so a Cloudflare quick-tunnel can expose it to the team).

**Staging aids on the React build (both dev-only, stripped from production):**
1. **Review comment tool** — 💬 button bottom-left. Click to pin, drag to box a region, threaded replies, Resolve/Reopen, "☰ All" panel with This-page/All-pages tabs. Persists to `react/feedback/comments.json` via the Vite plugin at `/api/comments` (`react/plugins/`). Client-facing branding: "T-Bolt Mockup" bar.
2. **Responsive device toggle** — floating dock, top-right (Mobile S / Mobile / Tablet / Laptop).

**v1 feedback — re-triaged 2026-07-14 (all 5 RESOLVED by v2, each with an evidence reply on the comment):**
- `c_4eb6afd2` (Al) *"Logo is too small"* → v2 header logo measures **177×60px in a 100px header** (~2× nav text height). RESOLVED.
- `c_8de6d3b5` (Al) *"Can we have a hero image… looks old school basic"* → v2 hero now has a **full-bleed lab photograph + organic wave overlay** (v1 was text on a flat gradient). RESOLVED.
- `c_6008680f` (Alfie) *hero paragraph spacing* → uniform **16px** rhythm (measured). RESOLVED.
- `c_b61c149d` (Alfie) *home-first paragraph spacing* → **16px** (measured). RESOLVED.
- `c_da0f69fe` (Alfie) *home-providers line spacing* → **16px** (measured). RESOLVED.
Each is marked resolved with a reply explaining what changed — **Al can reopen any of them in one click** if he disagrees (the hero one is partly a taste call).

**Content law:** the two client docs (verbatim) supersede the scraped copy; the manifest governs brand facts. No invented copy/sections.
**Key design decisions:** primary CTA swapped from legacy coral `#f65b47` (fails AA ~3.2:1) to in-family **garnet `#7d1417`** (AA/AAA ~10.6:1); button de-pilled to 8px radius; Dr. Szabo shown as "SS" monogram (no headshot in media library); stock lab photos are labeled placeholders (Dave-approved) to swap for real media later.

**Exact next action:** Dave does HUMAN QA on http://localhost:5179/ → on GO, build the **WordPress block theme** (`devy-wp-builder` → theme.json from DESIGN.md tokens, keep token slugs aligned with `tailwind.config.js`, patterns for hero/service/team, unified shell) → sync/activate on LocalWP → post-Build devy-qa → HUMAN QA → ship.

**Still needed from Dave:** (1) HUMAN QA approval of the React v2 build; (2) **LocalWP path** (required before WP build); (3) correct Physician Portal URL (Home used LigoLab login vs. old Services `/my-account/`); (4) any verifiable stat-band numbers; (5) Dr. Szabo headshot if available.

**Key findings (see ASSESSMENT.md):**
- Real stack is WordPress + KingComposer (abandoned builder) + Apus-family theme + Slider Revolution + CF7 — strong replatform rationale. NOT Divi.
- Header/nav was inconsistent between Home and About Us (two different mastheads) → UNIFIED in redesign (QA-confirmed).
- Home was nearly empty; "Our Services" had NO service content; footer had no NAP; heading hierarchy inconsistent (missing/duplicate `<h1>`s) → all fixed in redesign.
- Physician Portal CTA points to different URLs on Home (LigoLab LIS) vs Our Services (`/my-account/`) → confirm correct destination with client.
- Brand DNA kept: maroon `#63001b` headings + Raleway (headings) + Lato (nav); coral CTA restyled to garnet `#7d1417` for AA contrast.

## Build targets
- **WordPress** → <LocalWP path — ASK, e.g. C:\Users\davec\Local Sites\coskinpath\app\public>
- **React v2** (benchmark, CURRENT) → `react/` · dev server **http://localhost:5179/** (pinned)
- **React v1** (rejected, archive only) → `_archive-react-v1-rejected/` · do not run or resume

## Key decisions
See `Context/project-decisions.md`. Brief: `coskinpath-redesign-prompt.md`. Assessment: `assessment/ASSESSMENT.md`. Locked manifest: `assessment/extraction/site-manifest.json`. Brand: `Context/brand-guidelines.md`. Locked page copy: `content/home.md`, `content/about.md`. Design tokens: `design/DESIGN.md`. React v2 app: `react/` (content in `react/src/data/`, page CSS in `react/src/styles/pages/`). Review feedback + PM ledger: `react/feedback/`. PM board: `Context/pm.json` (board 523).
