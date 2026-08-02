# DESIGN.md — Colorado Skin Pathology redesign **v2** (fresh direction)

> Tokens + design-direction record. Single source of truth the builders port (React `tailwind.config.js` first, then WordPress `theme.json`). Extracted from the `:root` block + component CSS in `design/html/home.html`. The rejected v1 is archived at `design/_archive-v1-rejected/`.
> **Status:** Home is authored in this direction. About + the four service pages (Dermatopathology, Histology, IHC & Special Stains, Consultations) + Contact adopt the SAME system once the direction is approved.

---

## ⚑ Design direction (record)

**Direction name:** *Clinical Editorial* — a medical-journal / lab-requisition aesthetic: authoritative serif display, a monospace "technical" accent layer, a restrained wine palette, and hairline rules + diagonal notches instead of drop-shadows and rounded cards. Asymmetric, typographic, and precise rather than soft/decorative.

**Why this direction (context):** v1 was rejected as *too basic / visually generic* — a safe healthcare card-grid. v2 deliberately introduces distinctive, ownable signatures so the site reads as a specialist boutique lab, not a template:
- **Tri-mark** — three skewed parallelogram slats derived from the CoSkinPath logomark, used as a repeating brand tick in kickers and hero background.
- **Service "index" as a lab requisition** — services render as editorial directory rows with mono specimen-style codes (**DP / HL / IHC / CS**), not generic cards.
- **Ruler trust strip** — a wine hairline that "draws in" on load above the trust markers.
- **Notch media frames** — diagonal corner-cut on photography, echoing the logomark shear.
- **Utility bar + serif footer masthead** — near-black `#0a0000` technical bar up top; a large serif pull-quote of the tagline anchoring the footer.

**Options considered & rejected:**
- *Generic healthcare card-grid* (what v1 was) — rejected: it's exactly what got bounced.
- *Glassmorphism / gradient-heavy* — rejected: reads consumer/untrustworthy for a diagnostic lab.
- *Photography-led full-bleed hero* — rejected: real lab imagery is limited (only the Leica Stainer + one headshot; rest are stock placeholders), so we lean typographic and use photography as accents in notch frames.
- *Pill buttons / heavily rounded cards* — rejected for a sharp **2px** radius that reads as clinical precision.

**Type rationale:** Libre Caslon Display (heritage/authority) for the hero; Source Serif 4 for readable clinical headings; Source Sans 3 for UI clarity; IBM Plex Mono for the "lab technical" accent (kickers, codes, captions, utility bar).

**Motion:** subtle scroll-reveal fade-up (fade + 22px rise) + the signature ruler draw-in; ALL motion disabled under `prefers-reduced-motion`. NOTE for builders/QA: `.reveal` defaults to opacity:1 and JS adds `.will-animate` then reveals on scroll — a no-scroll full-page screenshot will show below-fold sections blank unless reveals are forced/scrolled.

---

## 1. Color tokens (wine-centered — per `coskinpath-color-codes.md`)

| Token | Hex | Role |
|---|---|---|
| `--color-wine-700` | `#741b47` | **PRIMARY brand** — CTAs (`.btn-primary`), links, nav underline/active, focus ring, kickers, index codes, tick marks, section h4 accents |
| `--color-wine-900` | `#63001b` | Darkest maroon — CTA-band background, dark heading-ink alternative |
| `--color-garnet-700` | `#7d1417` | Primary-CTA hover/active (darker), secondary accent |
| `--color-mauve-500` | `#a64d79` | Mid tint — badges/chips; OK for large/bold text; borderline at body size |
| `--color-mauve-300` | `#c17ba0` | Light tint — **decorative only** (rules, ticks, dividers, borders). ⚠️ Fails AA at body-text size — never use for body copy; UI/large-text/decoration only |
| `--color-ink-deep` | `#0a0000` | Near-black maroon — utility bar, mobile nav, footer base |
| `--color-heading` | `#1c1013` | Heading ink — warm near-black (~15:1 on white) |
| `--color-body` | `#424242` | Body copy |
| `--color-body-soft` | `#5b5257` | Lead/secondary copy |
| `--color-border` | `#e6dde1` | Hairline borders |
| `--color-surface` | `#ffffff` | Page/card surface, text on dark |
| `--color-surface-alt` | `#f7f2f4` | Warm off-white — alternating sections |
| `--color-surface-paper` | `#f2e9ec` | Deeper paper tint — ruler band, tags |
| `--color-focus` | `#741b47` | `:focus-visible` outline |

**AA notes:** white on `wine-700` ≈ 8.9:1 and on `wine-900` ≈ 14:1 (pass AAA). `wine-700` on white ≈ 8.9:1 (pass). `heading #1c1013` on white ≈ 15:1. `mauve-300` is decorative-only (flagged above). All body/heading pairs meet AA.

## 2. Type
- **Families:** `--font-display` Libre Caslon Display · `--font-serif` Source Serif 4 · `--font-sans` Source Sans 3 · `--font-mono` IBM Plex Mono. (Google Fonts; builders should `preconnect` + swap the CSS `@import` for a `<link>`.)
- **Scale:** hero `clamp(2.75rem,2.1rem+2.8vw,4.5rem)` (display, wt 400) · h2 `clamp(1.75rem,1.55rem+0.9vw,2.25rem)` (serif 600) · h3 `1.375rem` · h4 `1.0625rem` uppercase sans 700 wine-700 · lead `1.1875rem`/1.65 · body `1rem`/1.75 · small `0.875rem` · mono `0.75rem` (labels/codes) · display-lg `clamp(2rem,1.6rem+1.8vw,3rem)` (footer masthead).

## 3. Spacing / radius / layout
- Spacing (4px base): `--space-1..10` = .25 / .5 / .75 / 1 / 1.5 / 2 / 3 / 4 / 6 / 8 rem.
- Radius: `--radius-xs 2px`. Signature `--notch 30px` diagonal corner-cut (`.notch`, `.notch-tl` clip-paths).
- Container: `--container-max 1280px`, `--container-pad clamp(20px,5vw,64px)`.

## 4. Shadow / motion
- Shadow is minimal (hairlines + color do the work): `--shadow-header` 0 1px 0 rgba(10,0,0,.07); `--shadow-focus-ring` 0 0 0 3px rgba(116,27,71,.22). (Hero/dropdown use one-off soft shadows.)
- Motion: `--ease cubic-bezier(.4,0,.2,1)`; durations `--dur-fast 150ms / --dur-base 240ms / --dur-slow 560ms`.

## 5. Signature components (builders must reproduce as patterns/components)
`tri-mark` · `kicker` (mono eyebrow) · `notch` media frame + `media-caption` + `placeholder-tag` + `photo-tinted` · `ruler-band` / `trust-strip` (+ draw-in) · `tick-list` · **`index-list` / `index-row`** (service requisition directory w/ mono `index-code`) · **`bento`** asymmetric feature grid (featured cell spans 2 rows, holds Sillik headshot) · `provider-line` (mono directory) · `pull-quote` · `cta-band` (wine-900) · sticky header w/ `utility-bar` + dropdown `Services` menu + mobile off-canvas nav · footer masthead + 4-col grid.

## 6. Breakpoints
1024px (hero/split → 1 col, bento → 2 col, media reorders above copy) · 860px (desktop nav hides → hamburger off-canvas; utility social hides; trust strip → 2 col) · 640px (type step-down, index rows → 1 col, footer → 1 col, trust strip → stacked).

## 7. Brand assets (in `design/html/assets/`)
- `CoSkinPath-Logo.png` (dark, header — pin height 40px in px, not a scale utility) · `CoSkinPath-Logo-White.png` (footer, ~32px) · `CAP_Cert_Large.png` (hero badge) · `Lab_Stainer_2019.jpg` (real Leica Spectra Stainer, hero) · `HSillik-headshot.jpg` (real, bento) · `placeholder-lab-microscope.jpg` / `placeholder-lab-tubes.jpg` (labeled stock placeholders — swap for real media later). Dr. Szabo: no headshot — named in copy, no fabricated photo.

## 8. Open items for builders
- **Physician Portal URL UNCONFIRMED** — every instance is marked `data-status="unconfirmed"` (LigoLab login used as placeholder); isolate to one config constant so it's a one-line change.
- Nav points Histology / IHC / Consultations / Contact + Services hub to `#` until those pages are built. Dermatopathology is built → real link.
