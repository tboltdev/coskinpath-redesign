# DESIGN.md — Colorado Skin Pathology (coskinpath) redesign

> Design tokens — the single source of truth the builders (React `tailwind.config.js` first, then WordPress `theme.json`) port from. Extracted directly from the `:root` custom-property block and component CSS shared identically by `design/html/home.html` and `design/html/about.html` (one design system, two screens).

**Status:** Home + About are HTML-first restyles of the real scraped content (`content/home.md`, `content/about.md`, `assessment/extraction/site-manifest.json`) — no Stitch, no invented copy. This doc describes the tokens those two pages already implement; it does not introduce new values.

---

## 1. Color tokens

| Token | Hex | Role |
|---|---|---|
| `--color-maroon-900` | `#63001b` | Brand core. H1/H2/H3/H4 heading color, dark surfaces (trust bar, CTA band bg, service-card icon default bg), footer top-level tone reference, `strong` text, skip-link bg, focus-adjacent dark accents |
| `--color-garnet-700` | `#7d1417` | **Primary CTA color** — `.btn-primary` bg, `eyebrow` text, `card-link` text, `team-credential` text, `.icon-list-item` icon color. See §1a for the CTA color decision. |
| `--color-garnet-800` | `#5c0f11` | Primary CTA hover/active state (darkened garnet) |
| `--color-plum-700` | `#741b47` | Secondary accent — nav underline + hover color, `.feature-icon` icon color |
| `--color-plum-500` | `#a64d79` | Mid tint, reserved for badges/chips set in bold/large text only (AA-large use, not used at body-text size in current markup) |
| `--color-plum-300` | `#c17ba0` | Light tint — trust-bar icon color, chip border, card hover border, footer link hover, footer-social hover border, team-photo/team-avatar border, trust-quote text |
| `--color-surface-tint` | `#faf3f6` | Alternating section background (`.section-alt`), icon-list bullet chip bg, feature-icon bg |
| `--color-border` | `#e8dee3` | Hairline borders — header bottom border, service-card border, team-card border |
| `--color-ink-900` | `#222222` | Nav link text, UI icon default, hero-badge text, list-lead text, phone-link text |
| `--color-body-700` | `#424242` | Paragraph copy (body text color) |
| `--color-white` / `--color-surface` | `#ffffff` | Card/header/page surface, white text on dark |
| `--color-focus` | `#7d1417` | `:focus-visible` outline color (same as garnet CTA) |
| *(footer bg, not tokenized as a variable — literal in CSS)* | `#1c0009` | `.site-footer` background — a near-black maroon, darker than `--color-maroon-900` |

### 1a. CTA color — decision + rationale

**Decision: the CTA was swapped from the legacy coral to garnet, and the swap shipped.** `home.html` and `about.html` both use `--color-garnet-700 (#7d1417)` for `.btn-primary` (and `--color-garnet-800 #5c0f11` for its hover state) — **not** the legacy coral `#f65b47` that `Context/brand-guidelines.md` and `Context/project-decisions.md` flag from the live scrape (`#f65b47`, pill-shaped, "clashes with brand plum, candidate to restyle").

**Contrast rationale (WCAG 2.1 AA, white `#fff` text on the button fill):**
- **Legacy coral `#f65b47`:** relative luminance ≈ 0.276 → contrast ratio vs. white text ≈ **3.2:1**. Button label is 15px/700 (`--text-button: 0.9375rem`), which does not clear the "large text" bold threshold (18.66px/14pt bold) — so it is judged as normal text, requiring **4.5:1**. Coral **fails AA** at this size (it would only pass the 3:1 large-text minimum).
- **New garnet `#7d1417`:** relative luminance ≈ 0.049 → contrast ratio vs. white text ≈ **10.6:1**. This clears not just AA (4.5:1) but AAA (7:1) for normal text, with headroom.

Garnet is also derived from the same plum/maroon family already present in the scraped CSS source (`#7d1417` was one of the "supplementary plum-family hex seen in stylesheet, unconfirmed on a live element" values noted in `brand-guidelines.md`), so it reads as an in-family accent rather than an unrelated color — resolving both the AA failure and the "clashes with brand plum" note from the brief in one move. Radius was also deliberately de-pilled (`--radius-md: 8px` vs. the legacy full-pill 100px) — noted in the HTML's own comment as a "more clinical/modern" read.

---

## 2. Type scale

**Font families**
- `--font-heading: 'Raleway', sans-serif` — h1–h4, `strong`, trust-quote (italic)
- `--font-body: 'Raleway', sans-serif` — body copy (Raleway serves both display and body, matching the live site's computed runtime behavior noted in brand-guidelines.md)
- `--font-ui: 'Lato', sans-serif` — nav links, buttons, eyebrows, chips, footer headings/links, list-lead labels, card links, team-credential, badge text
- Loaded weights: Raleway 400/500/600/700/800/900; Lato 400/700/900 (Google Fonts `@import`, `display=swap`)

**Scale** (all sizes as named tokens, with paired line-height where set):

| Token | Size | Line-height | Used for |
|---|---|---|---|
| `--text-display` | 3.25rem (52px) | 1.1 | Hero `<h1>` (also the base `h1` size) |
| `--text-h1` | 2.5rem (40px) | 1.15 | Reserved h1 variant (declared; current pages use `--text-display` for the rendered h1) |
| `--text-h2` | 2rem (32px) | 1.25 | Section `<h2>` |
| `--text-h3` | 1.375rem (22px) | 1.35 | `<h3>` base (service-card/feature-item h3 override smaller, see below) |
| `--text-h4` | 1.0625rem (17px) | 1.4 | `<h4>` |
| `--text-body-lg` | 1.125rem (18px) | 1.7 | `.body-lg` — hero intro paragraphs, lead paragraphs |
| `--text-body` | 1rem (16px) | 1.75 | Default body `<p>` |
| `--text-caption` | 0.875rem (14px) | 1.5 | `.split-caption` |
| `--text-nav` | 0.75rem (12px) | — | Nav links, eyebrow |
| `--text-button` | 0.9375rem (15px) | — | `.btn` label |

**Weights:** h1 = 800 (letter-spacing -0.01em), h2/h3/h4 = 700, body = normal (400 inherited), `strong` = 700, buttons/nav/eyebrow/chip = 700 (uppercase, +letter-spacing 0.04–0.08em on the all-caps ones), team-avatar-placeholder initials = 800.

**Component-level size overrides** (not separate root tokens, but consistently reused across both pages): service-card `h3` = 1.1875rem / service-card `p` = 0.9375rem·1.65 lh; feature-item `h3` = 1.125rem / feature-item `p` = 0.9375rem; chip / footer-col text = 0.9375rem; footer-bottom = 0.8125rem; team-credential = 0.875rem; team-avatar-placeholder = 1.75rem.

**Responsive scale steps** (`@media max-width:1024px`): `--text-display` → 2.5rem, `--text-h2` → 1.625rem. (`@media max-width:640px`): rendered `h1` → 2rem, `h2` → 1.5rem.

---

## 3. Spacing scale (4px base)

| Token | Value | Token | Value |
|---|---|---|---|
| `--space-1` | 4px | `--space-6` | 32px |
| `--space-2` | 8px | `--space-7` | 48px |
| `--space-3` | 12px | `--space-8` | 64px |
| `--space-4` | 16px | `--space-9` | 96px |
| `--space-5` | 24px | `--space-10` | 128px |

`--space-9` (96px) is the standard section vertical padding (`.section{padding:var(--space-9) 0}`); `--space-8` (64px) is footer top padding and hero bottom padding.

## 4. Radii

| Token | Value | Used for |
|---|---|---|
| `--radius-sm` | 4px | Focus-outline corner rounding, skip-link |
| `--radius-md` | 8px | Buttons, card-icon, hero-badge-wrap |
| `--radius-lg` | 16px | Hero media, split-media, service-card, team-card |
| `--radius-xl` | 24px | Declared, not currently used on Home/About (reserved for larger feature blocks) |
| `--radius-full` | 999px | Chips, footer-social circles, feature-icon circle, team-photo/avatar circle, placeholder-tag pill, nav underline is a line not radius |

## 5. Container / layout

| Token | Value |
|---|---|
| `--container-max` | **1280px** (note: page is authored/screenshotted at a 1440px viewport per house standard; the *content* max-width inside that viewport is 1280px, with `--container-pad` filling the gutters) |
| `--container-pad` | `clamp(20px, 5vw, 64px)` |
| `--header-h` | 88px (sticky header height) |

## 6. Shadows (elevation) — tinted maroon, not neutral grey

| Token | Value | Used for |
|---|---|---|
| `--shadow-xs` | `0 1px 2px rgba(34,17,23,0.06)` | `.btn-primary` resting state |
| `--shadow-sm` | `0 2px 8px rgba(34,17,23,0.08)` | `.team-card` resting state |
| `--shadow-md` | `0 8px 24px rgba(99,0,27,0.10)` | `.hero-badge-wrap`, `.split-media`, hover states for `.btn-primary`/`.btn-outline` |
| `--shadow-lg` | `0 16px 40px rgba(99,0,27,0.16)` | `.hero-media`, `.service-card:hover`, `.team-card:hover` |
| `--shadow-header` | `0 2px 16px rgba(34,17,23,0.08)` | `.site-header.is-scrolled` |

## 7. Motion / transitions

| Token | Value | Used for |
|---|---|---|
| `--transition-fast` | `150ms cubic-bezier(.4,0,.2,1)` | Declared; reserved for micro-interactions |
| `--transition-base` | `220ms cubic-bezier(.4,0,.2,1)` | Default for nearly all hover/focus transitions (buttons, nav underline, header shadow, card lift, chip invert, footer-social invert, mobile-nav slide) |
| `--transition-slow` | `420ms cubic-bezier(.4,0,.2,1)` | `.reveal` scroll-entrance fade/slide transition |

### Interaction & effects spec (for the builders — not visible in a static screenshot)

- **Buttons** (`.btn-primary`, `.btn-outline`, `.btn-on-dark`, `.btn-outline-on-dark`): all transition `background, color, border-color, transform, box-shadow` over `--transition-base`. Hover = `translateY(-2px)` lift + shadow step-up (`--shadow-xs` → `--shadow-md` on primary/outline); `:active` on primary drops back to `translateY(0)` / `--shadow-xs` (pressed state).
- **Nav links** (`.nav-list a`): color transitions to `--color-plum-700` on hover/focus-visible; an absolutely-positioned `::after` underline animates `width: 0 → 100%` over `--transition-base` on hover/focus/`[aria-current="page"]`. Active page uses `--color-garnet-700` text color permanently.
- **Header**: `.site-header.is-scrolled` (JS-toggled on `scrollY > 8`) adds `--shadow-header`; transitions `box-shadow, padding` over `--transition-base`.
- **Service cards** (`.service-card:hover`): `translateY(-6px)` lift, shadow steps to `--shadow-lg`, border color steps to `--color-plum-300`; nested `.card-icon` background steps `--color-maroon-900 → --color-garnet-700` and `scale(1.06)`; nested `.card-link span` (arrow) translates `translateX(4px)`.
- **Team cards** (`.team-card:hover`): `translateY(-4px)` lift, shadow `--shadow-sm → --shadow-lg`.
- **Chips** (`.chip:hover`): inverts to solid `--color-maroon-900` bg / white text (background, color, border-color transition).
- **Footer social icons** (`.footer-social a:hover`): bg/border step to `--color-garnet-700`.
- **Footer links** (`.footer-col a:hover`): color steps to `--color-plum-300`.
- **Mobile nav** (≤860px): `.main-nav` is a fixed full-height panel, `transform: translateX(100%) → translateX(0)` on `.is-open`, transition `--transition-base`; hamburger icon swaps to an X via `[aria-expanded="true"]` toggling `.icon-menu`/`.icon-close` display.
- **Scroll-reveal** (`.reveal` + IntersectionObserver, threshold 0.15, rootMargin `0px 0px -40px 0px`): entrance is `opacity 0→1` + `translateY(→0)` over `--transition-slow` (420ms), triggered by `.is-visible` class add-on-intersect. **Respects `prefers-reduced-motion: reduce`** (motion disabled, opacity forced to 1). Note: the static handoff HTML ships already in its resting/visible state (`opacity:1;transform:none` baseline) so no-JS/screenshot contexts render correctly — the builder should implement the actual 0-state + IO trigger in the live site.
- **Focus states**: global `:focus-visible{outline:2px solid var(--color-focus);outline-offset:3px;border-radius:var(--radius-sm)}` — applies site-wide, not just to interactive components.
- **Gradients**: hero background `linear-gradient(180deg, #fff 0%, var(--color-surface-tint) 100%)`; `.split-caption` scrim `linear-gradient(0deg, rgba(99,0,27,0.82) 0%, rgba(99,0,27,0) 100%)` (maroon-tinted, not black, over placeholder/caption photography).
- **Image treatment**: `.photo-tinted{filter:grayscale(35%) sepia(12%) saturate(150%) hue-rotate(300deg) brightness(0.97)}` — applied only to the two stock placeholder photos, to pull them toward the plum palette so they don't read as generic stock; NOT applied to the two real photos (Lab_Stainer_2019.jpg, HSillik-headshot.jpg).

---

## 8. Brand-asset appendix — `design/html/assets/`

| File | Purpose | Status |
|---|---|---|
| `CoSkinPath-Logo.png` | Primary/dark logo — header (both pages) | **Real** — reused from live-site scrape (`Context/brand-guidelines.md` logo.url), do not regenerate |
| `CoSkinPath-Logo-White.png` | White/reversed logo — footer (dark bg) | **Real** — reused from live-site scrape |
| `CAP_Cert_Large.png` | CAP (College of American Pathologists) accreditation badge — hero badge-wrap on Home | **Real** brand credential asset |
| `Lab_Stainer_2019.jpg` | Photo of the Leica Spectra Stainer (first installed in Colorado) — Home hero media + About "Our Laboratory" split section | **Real** client-supplied equipment photo |
| `HSillik-headshot.jpg` | Dr. Hilary Sillik, MD headshot — Home "Physician Leadership" feature item + About "Meet Our Leadership" team card | **Real** client-supplied headshot |
| `placeholder-lab-microscope.jpg` | Lab technician/specimen photo — Home "Confidence Begins..." split section | **Stock placeholder** — tagged in-page with a visible "Placeholder photography" badge (`.placeholder-tag`) and `.photo-tinted` filter; swap for client-supplied lab photography per `project-decisions.md` ("free stock allowed as placeholder... until real media-library assets are supplied") |
| `placeholder-lab-tubes.jpg` | Specimen tubes in rack — About hero media | **Stock placeholder** — same tagging/filter/swap treatment as above |

**Note:** Dr. Sarolta K. Szabo, MD (Laboratory Director) has no photo asset yet — her About team-card renders a monogram avatar (`.team-avatar-placeholder`, "SS" initials on `--color-maroon-900`) rather than a stock photo, since a fabricated headshot would be a brand-fact violation. Swap in a real photo when supplied.

---

## 9. Page-specific components (not shared across both screens)

- **Home only:** `.trust-bar` quote/list combo (shared shell, same on About), `.card-grid`/`.service-card` (4-up services grid), `.feature-item-media` (headshot + name under a feature-item), `.chip-list`/`.chip` (healthcare-provider-type chips).
- **About only:** `.team-grid`/`.team-card`/`.team-photo`/`.team-avatar-placeholder`/`.team-name`/`.team-credential`/`.team-bio` (2-up leadership bios) — this component group exists only in `about.html`'s stylesheet and has no Home equivalent.
- Both pages share the identical header/footer shell, hero pattern, trust bar, `.section`/`.section-alt` rhythm, `.split`/`.split-media`, `.icon-list`, and CTA band — one coherent system, confirmed byte-for-byte identical `:root` token block in both files.
