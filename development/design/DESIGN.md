# Colorado Skin Pathology — Homepage Design System (v4)

> Design pass v4. HTML-first, no Stitch. Supersedes `_archive-v3-rejected`.
> v3 was rejected for two concrete failures: (1) the two reference templates were never rendered, (2) the gradient button spec was not built to the letter. Both are corrected below — see `design/references/` for proof of rendering, and the **Gradient Button** token for the exact spec.
>
> **v4.1 (documentation sync).** The homepage was built and approved; this file was stale. Three things are now recorded to match what actually shipped: the **gradient-button hover accessibility deviation** (the specced `#7D1417` hover text failed WCAG AA and was overridden by the client — see the deviation record below, and **do not revert it**), the **image credits & licenses**, and the **known asset limitations**. The hero/credential-band layout changes are recorded in *Layout notes for the builder*.

## Design direction (read first)

### 0. Reference templates — rendered, not guessed

Both templates were navigated with Playwright, resized to 1440px, and screenshotted (hero viewport + true full page, achieved by setting the viewport height to the page's full scroll height so scroll-triggered reveal animations resolved before capture). Files:
- `design/references/helixis-hero-1440.png`, `design/references/helixis-full-1440.png`
- `design/references/nischinto-hero-1440.png`, `design/references/nischinto-full-1440.png`

**Named structural moves taken from Helixis:**
1. **Large soft-tinted rounded panel as the hero's left background** (radius ~32px, a pale lavender wash, not a saturated block) containing the headline, CTAs, and a small proof card. Adopted, recolored to a ~3% wine/blush wash (`--color-blush-mist`) with wine text — our version of the same "soft panel, not a hard color block" restraint.
2. **Small floating pill "chips" overlaid on the hero photo** (checkmark + short label — "Medical Test," "Blood Test," "Diabetes Test"). Adopted the STRUCTURE only; the LABELS are not invented — they reuse the exact trust-bar phrases from `content/home.md` ("CAP-Accredited," "Board-Certified," "First Leica Spectra Stainer in CO") so the chips stay content-faithful.
3. **A compact proof/credibility card docked at the base of the hero panel** (thumbnail + stat/quote). Adopted as a small card carrying the client's own tagline, *"Higher Level of Quality, Higher Level of Trust,"* rather than an invented client-count stat we have no data for.
4. **Even, card-based 4-up grid with icon-top / heading / paragraph / circular arrow-link bottom-right.** Adopted directly for the Second Section's four services (Dermatopathology, Histology, IHC, Consultations), each ending in a circular arrow chip that carries that item's own verbatim link label ("Learn More →," "Explore Histology →," "Discover IHC →," "Discover More →").
5. **Generous negative space between sections (roughly 96–128px), no hairline dividers, sparse ornament.** Adopted as our vertical rhythm/spacing scale.

**Named structural moves taken from Nischinto (hero specifically called out by Dave):**
1. **True split hero**: large, left-aligned headline sits directly over/in front of an organic soft wave-blob field, with a real photograph cropped and BLEEDING to the right edge of the viewport — not boxed in a frame. Adopted: our hero photo bleeds to the right edge over a wine/blush organic blob field. We use the real Leica Spectra Stainer installation photo (not a stock model) — for a referring-physician B2B audience, the lab's own equipment is a more credible hero subject than a generic stock clinician.
2. **A single emphasis-word underline treatment inside the headline** (Nischinto uses a hand-drawn squiggle under "Laboratory"). Adopted the STRUCTURE (one straight rule under one emphasis phrase) but TRANSLATED the style from a playful hand-drawn squiggle to a precise, single-weight clinical underline in wine under "Diagnostic Confidence" — squiggles read consumer/playful; a straight rule reads clinical/precise.
3. **A slim utility bar sitting above the main nav row** (email/phone left). Adopted directly: our header carries a slim top strip (click-to-call + address) above the logo/nav row, exactly as Nischinto structures it.
4. **Hero CTA restraint — one dominant action, not a cluster.** Our brief requires two hero CTAs (primary + secondary), but Nischinto's single-CTA discipline is why we kept it at exactly two and gave them clearly different visual weight (solid gradient primary vs. quiet outline secondary) rather than treating them as equals.
5. **Generous top air before the headline starts** — the headline doesn't sit at the very top of the viewport; a utility bar + nav row sit above it first. Adopted for our own hero vertical rhythm.

> **Hero superseded at build time.** Move 1 above (the left-aligned split hero) is the *reference read*, not what shipped. The approved hero is a **centered typographic stack over a full-bleed lab photograph** — see *Layout notes for the builder → Hero (approved)*.

**Overall wine-level recalibration (this is what v3 got wrong).** Both templates are white/near-white dominant pages: color is concentrated in CTAs, one soft-tinted panel, active states, and icon accents — not spread as a heavy background wash. We rebalanced accordingly: the page canvas is white/near-white (`--color-white`, `--color-cloud`) with alternating faint blush-mist bands for rhythm; wine is concentrated (not thin) in: the header bar + Physician Portal CTA, every button (both types), the hero panel + photo overlay + blob shapes, section eyebrows/underline accents, the CAP trust bar, the two spotlight photo frames, and one full dark maroon-black CTA band before the footer. That is "wine carries the design" without the flat, oversaturated wash v3 shipped.

### 1. `ui-ux-pro-max` consult — 5 queries, taken/rejected

1. **"medical laboratory diagnostic clinical website design"** → Taken: the Hero-Centric pattern (hero 60–80% above fold, one dominant CTA hierarchy), the Accessible & Ethical style's focus-state/contrast checklist, and its explicit anti-pattern warning against "AI purple/pink gradients" as generic decoration — **noted but overridden**: our gradient button is not a generic AI gradient, it's the client's own explicit, named hex spec (`linear-gradient(#A64D79,#C17BA0)`), so it stays. *(Historical record of the v4 consult. That light gradient has since been **deepened to `#741B47 → #A64D79`** to reach WCAG AA — client-approved. See **Gradient button**.)* Rejected: its teal/green medical color system — the client's wine palette is law.
2. **"professional B2B services trust credibility hero split layout"** → Taken: the "Trust & Authority" pattern's section order — hero (mission/credibility) → proof (certs/badges/stats) → solution overview → clear CTA path — which maps directly onto our trust bar + CAP badge + services + spotlight + dual-CTA close. Rejected: its navy/corporate-blue palette; wine replaces it entirely.
3. **"minimalist whitespace clean modern landing page layout"** → Taken: the large-section spacing guidance (48px+ gaps, scaled up to our 96–128px section rhythm) and large, confident type. Rejected: the paired "Vibrant & Block-based" style (bold/playful/geometric, energetic color) — wrong register for a clinical dermatopathology lab; we also rejected its "avoid muted colors" anti-pattern note, since the client's wine/mauve family is intentionally restrained, not a mistake to correct.
4. **"Raleway Lato font pairing typography scale"** → Confirmed Raleway's full 100–900 weight range (headings at 600–900 per brand doc) and Lato's weight range (700/900 for nav) are both real, available Google Fonts axes — validates the brand doc's type spec rather than substituting a different pairing.
5. **"button hover states micro interactions card shadow elevation"** → Taken: the Dimensional Layering pattern's 4-level box-shadow elevation scale (adopted below as `--shadow-1..4`, retinted wine instead of neutral black) and the 150–300ms hover-transition timing standard. Rejected: haptic/gesture-based mobile micro-interaction keywords (swipe/pinch/haptic) — irrelevant to a desktop-first B2B referral site.

### `frontend-design` skill consult

Applied its "hero is a thesis" principle by making the hero photo the lab's own installed Leica Spectra Stainer rather than a generic stock clinician — the equipment IS the credibility claim ("first in Colorado"), so it earns the hero. Applied "structure is information": the four service cards are not a numbered sequence (no 01/02/03 markers — there's no inherent order to the four services), so no numbering was added, matching the skill's caution against reflexive numbered markers. Signature element (spend the boldness in one place): a single **diagonal specimen-label corner-cut** — a small triangular notch echoing a torn pathology requisition-label corner — appears on exactly three photo frames (hero photo, Dr. Sillik spotlight, Lab Stainer spotlight) and nowhere else. It is restrained, on-subject (the world of pathology is specimen labels and requisition forms), and not repeated into decoration.

---

## Tokens

### Color — client hex, used faithfully

| Token | Hex | Role |
|---|---|---|
| `--color-wine` | `#741B47` | **Main brand color.** Header bar, `.btn-theme` bg/border, Physician Portal CTA, section eyebrows, icon accents, active states, hero blob field base, **gradient-button DEFAULT stop 1 + HOVER stop 2** |
| `--color-mauve` | `#A64D79` | **Gradient-button DEFAULT stop 2** (the ramp's worst contrast point, 5.30:1), contact-style surfaces, mid accents |
| `--color-blush` | `#C17BA0` | **RETIRED FROM THE BUTTON GRADIENT ONLY — still a live palette token, do not delete.** Remains in `:root` and in active use for tints, accents, section bands, the credential card, utility-bar link hover, and the hero blob field. It is *only* the button that no longer uses it. |
| `--color-brick` | `#7D1417` | **No longer used for the gradient-button hover text — see the Accessibility deviation below.** Retained in `:root` as a client-palette token, but it is currently referenced by **no rule** in `home.html` (there is no `var(--color-brick)` usage anywhere). Do not reintroduce it as text on any mauve/blush surface without measuring contrast first. |
| `--color-maroon-ink` | `#63001B` | H1 heading text, Physician Portal hover bg, **gradient-button HOVER stop 1**, `.btn-gradient` focus-visible outline |
| `--color-ink` | `#212121` | Body text default |
| `--color-slate` | `#424242` | Secondary/tab/UI text, inactive nav |
| `--color-black` | `#000000` | Select emphasis text blocks |
| `--color-white` | `#FFFFFF` | Base canvas, button text (**default AND hover** states) |
| `--color-near-black-maroon` | `#0A0000` | Dark section backgrounds (final CTA band, footer), hero full-bleed base |

Derived neutrals (NOT in the client's hex list — used sparingly, purely for the whitespace ratio the templates demonstrate):

| Token | Hex | Role |
|---|---|---|
| `--color-blush-mist` | `#FBF3F6` | Hero panel wash, alternating section band |
| `--color-hairline` | `#EAD9E1` | Card/section borders (tint of mauve) |
| `--color-cloud` | `#F7F5F6` | Alternate neutral section background |

### Gradient button — AS BUILT AND APPROVED (revised 2026-07-13)

> **This section supersedes the earlier "19px / WCAG large-text" resolution.** That mechanism is
> **RETIRED**. Compliance no longer depends on the label size. See the superseded notice below.

**Both button states now pass WCAG AA at NORMAL text size on their own merits.** The label is therefore
free to be 15px, which is what the client asked for.

```css
.btn {
  font-family: 'Lato', sans-serif;
  font-size: 15px;      /* FINAL — client-directed. Not an accessibility lever. */
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: .02em;
  padding: 14px 28px;   /* 14px 20px at <=720px */
  white-space: nowrap;
  border-radius: 999px;
}
.btn-gradient {
  background: linear-gradient(#741B47, #A64D79); /* DEFAULT — deepened. Worst point 5.30:1 → PASS AA */
  color: #FFFFFF;
  transition: background 200ms ease, color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.btn-gradient:hover,
.btn-gradient:focus-visible {
  background: linear-gradient(#63001B, #741B47); /* HOVER — deepened further. Worst point 10.55:1 → PASS AA */
  color: #FFFFFF;                                 /* text stays WHITE */
  transform: translateY(-2px);
  box-shadow: var(--shadow-3);
}
.btn-gradient:focus-visible { outline: 3px solid #63001B; outline-offset: 2px; }
```

Token mapping: `#741B47` = `--color-wine`, `#A64D79` = `--color-mauve`, `#63001B` = `--color-maroon-ink`.
No stray hex — the button is built entirely from existing palette tokens.

**Measured contrast (white text, recomputed against the WCAG relative-luminance formula):**

| State | Ramp | Top stop | Midpoint | Bottom stop (worst) | AA normal (4.5:1) |
|---|---|---|---|---|---|
| **Default** | `#741B47 → #A64D79` | 10.55:1 | 7.52:1 | **5.30:1** | **PASS** |
| **Hover/focus** | `#63001B → #741B47` | 13.58:1 | 12.12:1 | **10.55:1** | **PASS** |

**Worst point anywhere on either ramp = 5.30:1 ≥ 4.5:1.** Passes AA at *any* text size.

This is the primary-CTA style — hero CTA row, the four service cards, and the final dark CTA band on every page.

#### 🚨 DELIBERATE, CLIENT-APPROVED DEVIATION FROM `coskinpath-color-codes.md` — DO NOT "CORRECT" IT

The client's `coskinpath-color-codes.md` specifies the gradient button as:
**default `linear-gradient(#a64d79, #c17ba0)` + white text, hover text `#7d1417`.**
**That spec cannot pass WCAG AA.** Measured:

| Client's specced value | Contrast | Result |
|---|---|---|
| `#FFFFFF` on `#C17BA0` (default light stop — worst point) | **3.18:1** | **FAIL** (AA normal text needs 4.5:1) |
| `#7D1417` on `#A64D79` (hover text on dark stop) | **2.00:1** | **FAIL** — and visibly unreadable |

The client tested it live, reported the hover text was unreadable, and directed the fix. The resolution stays
entirely inside his own palette: **keep the text white and deepen the gradient** rather than recoloring the text.

- 🚫 **DO NOT** revert the button to the color-codes values (`#a64d79 → #c17ba0` default, `#7d1417` hover).
  Doing so **reintroduces a WCAG AA failure on the site's primary CTA.** **On the button, DESIGN.md wins.**
- 🚫 **DO NOT** edit `coskinpath-color-codes.md`. It is the client's own file. The deviation is recorded here, and only here.
- ✅ **DO** port `.btn` / `.btn-gradient` into `theme.json` / React exactly as written above — 15px/700, both deepened ramps.
- The same rationale is mirrored as a comment block above `.btn-gradient` in all seven pages under
  `design/html/`, so it survives a copy-paste of the CSS.

#### ⛔️ SUPERSEDED — the old "large text / ≥18.66px / DO NOT SHRINK THE LABEL" rule

**This rule is DEAD. It is recorded here only so nobody resurrects it. It is NOT live guidance.**

A previous revision kept the client's light default gradient (`#A64D79 → #C17BA0`, worst point **3.18:1** —
a normal-text AA **fail**) and bought compliance by qualifying the label as **WCAG large text**
(≥18.66px **and** ≥700 weight, where the AA bar drops to 3:1; 3.18 ≥ 3.0 → pass). That is why `.btn` shipped
at **19px/700**, and why the file previously carried a loud "NEVER reduce `.btn` below 18.66px" warning and a
ban on combining `.btn-gradient` with `.btn-sm`.

**The client rejected the oversized label** — verbatim: *"reduced the text button to 15px its too big now"* —
and, shown the accessibility consequence, chose the option that keeps **both** a small label **and**
compliance: **deepen the gradient instead.**

Consequently:
- ❌ The **19px / ≥18.66px** requirement is **withdrawn.** `.btn` is **15px** and that is correct.
- ❌ The **"never combine `.btn-gradient` with `.btn-sm`"** ban is **withdrawn.** Every variant now clears AA at
  normal size (gradient worst point 5.30:1), so a small gradient button is no longer a silent failure.
- ✅ What **remains** true: `font-weight: 700` stays (visual weight, not compliance), and if a button ever wraps
  or overflows, **fix the button** (padding / `min-width`), not the label.
- ✅ Compliance now lives in the **gradient stops**, not the label size. Anyone changing the *stops* must re-measure.


### Standard theme button (`.btn-theme` — the only button safe at small size)

```css
.btn-theme {
  background: #741B47;
  border: 1px solid #741B47;
  color: #FFFFFF;
}
.btn-theme:hover, .btn-theme:focus-visible { background: #63001B; border-color: #63001B; }
```
Used for: header Physician Portal button, secondary/outline-inverted contexts, footer Physician Portal link-button.

### Typography

- `--font-display`: **Raleway**, 600–900 — all headings (H1–H4), eyebrows use 700
- `--font-nav`: **Lato**, 700/900 — nav links, buttons, labels, eyebrows (uppercase, tracked)
- `--font-body`: **Roboto**, 400 — paragraph copy (secondary per brand doc)

| Token | Size / Line-height | Weight | Use |
|---|---|---|---|
| `--text-display-xl` | 56px / 1.08 | Raleway 800 | H1 hero |
| `--text-display-lg` | 40px / 1.15 | Raleway 700 | H2 section headers |
| `--text-display-md` | 28px / 1.25 | Raleway 700 | H3 card/subsection headers |
| `--text-display-sm` | 20px / 1.3 | Raleway 600 | Feature block headers |
| `--text-eyebrow` | 13px / 1, tracked .12em, uppercase | Lato 700 | Eyebrow labels |
| `--text-body-lg` | 18px / 1.6 | Roboto 400 | Hero/lede paragraphs |
| `--text-body` | 16px / 1.7 | Roboto 400 | Standard paragraphs |
| `--text-caption` | 14px / 1.5 | Roboto 400 | Captions, fine print |
| `--text-nav` | 14px / 1 | Lato 700 | Nav links (**not** buttons — see below) |
| `--text-btn` | **15px** / 1.25 | **Lato 700** | All `.btn` labels. Client-directed size. **Not** accessibility-load-bearing — the old ≥18.66px large-text rule is **SUPERSEDED**; compliance now lives in the deepened gradient stops. See *Gradient button*. |
| `--text-btn-sm` | 13px / 1 | Lato 700 | `.btn-sm` only (header/footer utility CTAs). The old "never on `.btn-gradient`" ban is **SUPERSEDED** — every variant now clears AA at normal size. |

### Spacing / radius / elevation

- Spacing scale: `--space-1:4px --space-2:8px --space-3:12px --space-4:16px --space-6:24px --space-8:32px --space-12:48px --space-16:64px --space-24:96px --space-32:128px` — section vertical rhythm sits at 96–128px, per the templates' whitespace ratio.
- Radius: `--radius-sm:8px` (chips/small controls) · `--radius-md:16px` (cards) · `--radius-lg:32px` (hero panel, blob frames) · `--radius-pill:999px` (buttons)
- Elevation (wine-tinted, not neutral black — ties depth to brand):
  - `--shadow-1: 0 1px 3px rgba(10,0,0,.06)` — resting cards
  - `--shadow-2: 0 4px 6px rgba(10,0,0,.08)` — chips, nav dropdown-weight
  - `--shadow-3: 0 10px 20px rgba(116,27,71,.10)` — hover-elevated cards/buttons
  - `--shadow-4: 0 20px 48px rgba(116,27,71,.16)` — hero panel, spotlight photo frames

### Interaction & effects spec (documented so the builders ship it, not a flat screenshot)

- **Transitions:** `--transition-base: 200ms ease` (buttons, links, borders) · `--transition-slow: 350ms cubic-bezier(.4,0,.2,1)` (card lift, panel reveals)
- **`.btn` label (ALL buttons):** `15px / 700 / Lato`, `white-space: nowrap`, padding `14px 28px` (`14px 20px` ≤720px). Label size is **not** a compliance lever — compliance lives in the gradient stops. If a button wraps, fix the **button** (padding/`min-width`), never the label.
- **`.btn-gradient` hover/focus:** background `linear-gradient(#741B47,#A64D79) → linear-gradient(#63001B,#741B47)` (200ms ease); **text stays `#FFFFFF` in BOTH states — it does NOT change to `#7D1417`; see the client-approved deviation above, DO NOT REVERT**. Plus `translateY(-2px)`, shadow `--shadow-1 → --shadow-3`. Focus-visible: `outline: 3px solid #63001B; outline-offset: 2px`.
- **`.btn-theme` hover/focus:** bg+border `#741B47 → #63001B` (200ms ease). Focus-visible: `outline: 3px solid #A64D79; outline-offset: 2px`.
- **Nav links:** color `#424242 → #741B47`; underline slides in via `transform: scaleX(0→1)`, `transform-origin: left`, 250ms ease.
- **Service/feature cards:** resting `--shadow-1`, border `--color-hairline`; hover → `--shadow-3`, `translateY(-4px)`, border → `--color-mauve`; 250ms ease, `--transition-slow` easing curve.
- **Hero floating trust chips:** ambient float, `translateY(0 → -6px → 0)` over 4s ease-in-out infinite — disabled entirely under `prefers-reduced-motion: reduce`.
- **Section reveal:** one-time fade+rise on first intersection (`opacity 0→1`, `translateY(16px→0)`, 600ms ease-out) — restrained, not a per-child cascade; respects `prefers-reduced-motion`.
- **Physician Portal header button:** persistent, highest-contrast element in the header — solid `--color-wine`, white text, never ghosted/outlined.

---

## Shared shell — logo sizing (client-specified, 2026-07-13)

**This is a shared-shell token. It is identical on all seven pages and MUST survive into the React and WordPress builds.**

| Token | Value | Role |
|---|---|---|
| `--logo-h` | **`60px`** | Header **and** footer logo height, >=721px |
| `--logo-h-mobile` | **`44px`** | Header **and** footer logo height, <=720px |
| `--header-h` | **`100px`** | Desktop header bar (was 88px) |
| `--header-h-mobile` | **`72px`** | Mobile header bar (unchanged) |

```css
.logo{flex:none;}                                    /* see DO NOT #3 */
.logo img       {height:var(--logo-h);width:auto;}
.footer-logo img{height:var(--logo-h);width:auto;margin-bottom:var(--space-4);}

@media (max-width:720px){
  .logo img,
  .footer-logo img{height:var(--logo-h-mobile);width:auto;}
}
```

Logo asset is **821 x 279** (aspect **2.943:1**). At 60px tall it computes to **176.55px wide** — a downscale from native, so there is no upscaling/softness risk. Header: `assets/CoSkinPath-Logo.png`. Footer: `assets/CoSkinPath-Logo-White.png`.

**Header bar raised 88px -> 100px** so the 60px logo sits with **20px clearance** top and bottom (at 88px it would have had only 14px). Mobile bar stays **72px**; the logo scales to **44px** there (14px clearance) because 60px would leave only 6px and crowd the bar.

### DO NOT — logo sizing

1. **Set HEIGHT only and let WIDTH follow (`width:auto`). NEVER set both dimensions.** Setting both distorts the mark. The footer rule previously set `height` with **no `width:auto`** — that has been fixed; do not reintroduce it.
2. **NEVER express the logo height via a spacing-scale token** (`var(--space-N)`) or a framework height utility (`h-16`, `h-32`, ...). Use a **literal `60px`**, or a custom property whose value is literally `60px`. **On a previous React build of this site a height utility resolved against the spacing scale instead of a literal pixel value and the logo blew up to 128px.**
3. **`.logo` must keep `flex:none`.** `.header-row` is `display:flex`, and the global `img{max-width:100%}` reset is in play. If `.logo` is left shrinkable, an over-constrained header row squeezes the `<a class="logo">` and `max-width:100%` clamps the **img's width** while its pinned `height` stays put — **silently crushing the mark's aspect ratio instead of overflowing visibly.** `.header-actions` already carries `flex:none` for the same reason.
4. **Always verify the RENDERED `getBoundingClientRect()`**, not just the CSS — and **assert the aspect ratio (2.943), not only the height.** A height-only check passes on a logo that is squashed flat. That is exactly how the bug below survived a "clean" QA round.

### Pre-existing bug found and fixed while raising the logo to 60px

At **901px** (just above the 900px nav-collapse point — the tightest desktop case, since the nav is still visible) the header row was **already over-constrained before this change**, and the logo was absorbing the overflow by deforming:

| | measured @901 | correct |
|---|---|---|
| OLD 40px logo | **40 x 51.92** (aspect **1.30**) | 40 x 117.7 (aspect 2.94) |

The mark was being crushed to **44% of its correct width**. It went unnoticed because the test matrix was **1440 / 768 / 390** — and 901px was never in it. There was no horizontal scrollbar precisely *because* the logo was silently giving up its width.

**The header row at 901px genuinely cannot fit logo + 6-item nav + both CTAs.** Space left for the logo was only **52px** — no logo height fits that; even the old 40px one didn't. Something had to give:

- **`@media (max-width:1100px)`** -> `nav.main-nav ul{gap:var(--space-6)}` (nav item gap 32px -> 24px). Tighten the rhythm before hiding anything.
- **`@media (max-width:1000px)`** -> `.header-actions .btn-sm-hide{display:none}` — the **secondary** "Call the Lab" CTA drops out. This is exactly what `.btn-sm-hide` exists for; it already hid at <=900px, and with the logo at its correct width the true overflow point is ~1000px, so **the same valve simply opens earlier**. **No loss of function** — the identical `tel:` number sits in the utility bar directly above. The full 6-item nav and the primary "Physician Portal" CTA both stay visible down to 900px.

Resulting header staircase:

| Width | Logo | Nav | CTAs |
|---|---|---|---|
| >=1101px | 60px | 6 items, 32px gap | both |
| 1001-1100px | 60px | 6 items, 24px gap | both |
| 901-1000px | 60px | 6 items, 24px gap | Physician Portal only |
| 721-900px | 60px | hidden (**hamburger still owed — see BLOCKER**) | Physician Portal only |
| <=720px | 44px | hidden | Physician Portal only |

---

## Image credits & licenses

| File | Dimensions | Source | Photographer | License |
|---|---|---|---|---|
| `assets/lab-analyzers-bench-pexels-9574327.jpg` | 2880×1920 | https://www.pexels.com/photo/9574327/ | Tima Miroshnichenko | Pexels License — free for commercial use, no attribution required |
| `assets/lab-analyzer-specimen-carrier-pexels-8442024.jpg` | 5192×3466 | https://www.pexels.com/photo/8442024/ | Pavel Danilyuk | Pexels License — free for commercial use, no attribution required |
| `assets/SSzabo-headshot.jpg` | **350×451** (updated 2026-07-13 — was 2048×2560; see the resolution-downgrade risk below) | Client-supplied (from the client's own Google Drive; an AI-enhanced retouch of the same person already on the site, identity verified by eye) | — | Client's own asset |
| `assets/HSillik-headshot.jpg` | **350×451** (updated 2026-07-13 — was 300×450; RESOLVED, no longer the low-res outlier) | Client-supplied (from the client's own Google Drive; an AI-enhanced retouch of the same person already on the site, identity verified by eye) | — | Client's own asset |
| `assets/Lab_Stainer_2019.jpg` | 500×300 | Client-supplied (their real Leica Spectra Stainer) | — | Client's own asset |

**Both prior headshot files are preserved at `assets/_superseded-headshots/` — do not delete.**

**In use on the homepage:** the hero background is `lab-analyzers-bench-pexels-9574327.jpg`. `lab-analyzer-specimen-carrier-pexels-8442024.jpg` is downloaded but **NOT currently wired into the page** — it is held in reserve.

## Known asset limitations (open risks — carry these forward)

- **`Lab_Stainer_2019.jpg` is only 500×300** and is being upscaled in the "Precision Equipment" spotlight. It was **deliberately kept** (not swapped for sharp stock) because that section's verbatim copy names their real *Leica Spectra Stainer* and says *"slide to slide"* — the sharp stock alternative shows tubes/cuvettes, not slides, and would visibly contradict the copy. **ACTION: request the full-resolution original from the client.**
- **`CAP_Cert_Large.png` is only 200×100** despite its name. The credential seal is therefore deliberately capped at **168px wide** (`.credential-seal img`) so it is never upscaled. **ACTION: request a higher-res CAP mark from the client.**
- **`HSillik-headshot.jpg` — RESOLVED 2026-07-13.** Client supplied a new, higher-res retouched version: 300×450 → **350×451**. This is no longer the low-res outlier described in earlier revisions of this doc. Original preserved at `assets/_superseded-headshots/`.
- **`SSzabo-headshot.jpg` — NEW OPEN RISK, 2026-07-13 (resolution DOWNGRADE).** The client-supplied replacement is a retouched "AI-Enhanced" version of the same person, but at **350×451** — down from the prior **2048×2560**. It does **not** upscale at the `.physician-photo` 300px cap (native 350px ≥ rendered 300px, so still zero upscaling on any page at any width), but it will read softer than the old file on a retina/2x display. The 300px cap was **deliberately kept** (not raised to 350px) so both photos downscale slightly for crispness, and so the approved layout does not change. **ACTION: the client has been told and may supply a full-resolution export.** Original 2048×2560 file preserved at `assets/_superseded-headshots/`.

---

## Open items for the build

> These are **build-stage** items. None of them blocks **design sign-off** — the design is approved as-is.
> They are recorded here so they are not lost in the handoff from design to implementation.

### 🚨 BLOCKER (build) — Mobile navigation is missing

**`nav.main-nav` is set to `display:none` at `@media (max-width:900px)` and there is NO hamburger / mobile menu to replace it.** The static mockup therefore currently has **no site navigation at all below 900px** — only the logo and the "Physician Portal" CTA remain in the header.

This is **acceptable in a static design mockup** (the mockup exists to communicate the visual system; a functioning drawer is behavior, not style). It is **NOT acceptable in the shipped site.**

**The WordPress / React build MUST implement a mobile menu.** Requirements:

- A **hamburger toggle** in the header, visible at **≤900px** — the same breakpoint at which the desktop nav hides.
- A **drawer / overlay panel** exposing **all four nav items**: Home, About, **Services**, Contact — with Services as an **expandable group** containing its four service pages (Dermatopathology, Histology Laboratory Services, IHC & Special Stains, Consultations & Second Opinions). *(Updated 2026-07-13. The old "six nav items incl. For Clinicians / For Patients" list is **STALE** — those two items were REMOVED from the site. See "Navigation — FINALISED" below.)*
- **Interim mobile reachability in the mockup:** the four service pages are reachable at **every** width via the **footer "Navigate"** list, which carries them as indented children under a plain "Services" label. That is the mockup's answer to below-900px reachability; the build still owes a real drawer.
- The **Physician Portal CTA** must remain reachable. It currently persists in the header bar at all widths; it may stay there, be duplicated in the drawer, or both — builder's call — but it must never become unreachable.
- The secondary **"Call the Lab"** CTA (`.btn-sm-hide`) is also hidden at ≤900px and should be surfaced inside the drawer.
- Standard a11y: `aria-expanded` / `aria-controls` on the toggle, focus trapped in the open drawer, ESC to close, visible focus ring, and a tap target ≥44px.

**Do NOT "solve" this by adding a hamburger to `home.html`** — that would change the approved design. It is an implementation deliverable, not a mockup change.

### Low-res assets — full-resolution originals still needed from the client

Carried forward from *Known asset limitations* above and consolidated here as one outstanding client request:

| Asset | Current resolution | Needed |
|---|---|---|
| `CAP_Cert_Large.png` | 200×100 | Higher-res CAP mark. The seal is deliberately capped at **168px wide** so it is never upscaled — do not enlarge past ~180px until a better file arrives. |
| `SSzabo-headshot.jpg` | **350×451** (was 2048×2560 — RESOLUTION DOWNGRADE, 2026-07-13) | A full-resolution export of the new retouched photo, ideally matching or exceeding the prior 2048×2560. Not urgent — no upscaling occurs at the 300px cap — but will read softer on retina displays. |
| `Lab_Stainer_2019.jpg` | 500×300 | Full-resolution original. Deliberately kept rather than swapped for stock — the copy names their real *Leica Spectra Stainer*. |

**`HSillik-headshot.jpg` removed from this table 2026-07-13 — RESOLVED**, see *Known asset limitations* above; it is now 350×451 and no longer needs a full-res request.

### ⛔️ SUPERSEDED — Navigation as wired earlier on 2026-07-13 (historical record only; see "Navigation — FINALISED")

The shared header nav and the footer "Navigate" column shipped as **entirely dead links** (`href="#"` on all
six items), propagated byte-identically to all seven pages. Now wired to the pages that **actually exist**:

| Nav item | Header + footer `href` | Note |
|---|---|---|
| Home | `home.html` | |
| About | `about.html` | |
| Services | `#services` | On-page anchor. **Resolves on `home.html` only** — see the open question below. |
| For Clinicians | `#` | **Deliberately left dead — no such page exists.** Do not invent one. |
| For Patients | `#` | **Deliberately left dead — no such page exists.** Do not invent one. |
| Contact | `contact.html` | |

The logo also now links to `home.html` (was `#`).

The current page carries **`aria-current="page"`** on its header and footer nav item (Home / About / Contact
only — the four service pages have no matching top-nav item, so they carry none). It is styled by **reusing the
existing hover treatment** — wine text + the underline at `scaleX(1)` — via
`nav.main-nav a[aria-current="page"]`. No new active style was invented.

The header/footer shell remains **byte-identical across all seven pages** apart from that per-page `aria-current`.

### ✅ ~~OPEN IA QUESTION FOR THE CLIENT~~ — **ANSWERED 2026-07-13. See "Navigation — FINALISED" below.**

> **RESOLVED.** The client chose: **Services becomes a disclosure dropdown** over the four existing service
> pages, and **"For Clinicians" / "For Patients" are REMOVED** from the nav. The text below is retained only as
> the historical record of the question. **Do not act on it — act on "Navigation — FINALISED".**

The nav and the actual page set disagreed, and this needed a **client decision** before the build:

- **"For Clinicians"** and **"For Patients"** appear in the top nav but **have no pages.** They are currently
  parked at `href="#"`.
- Meanwhile **Dermatopathology, Histology, IHC & Special Stains,** and **Consultations & Second Opinions** are
  **real, built pages that are not in the top nav at all** — they are only reachable from the on-page
  `#services` anchor on the homepage. On the six non-home pages, `#services` therefore resolves to nothing.

~~**Client must decide:** do the four service pages become a *Services* dropdown; do "For Clinicians"/"For Patients" get built as real pages; or do they come out of the nav?~~ — **ANSWERED: dropdown + removal. See "Navigation — FINALISED".**

### ✅ Resolved in the mockup — header collapse breakpoint (no build action, but note the value)

The nav collapsed at **720px** while the header needed more room than that. Between **721px and 900px** the 6-item nav **plus both** header CTAs ("Call the Lab" + "Physician Portal") overflowed the container, producing a **horizontal scrollbar and a clipped header** at the 768px tablet width (measured: `scrollWidth` **817** vs `innerWidth` **768**).

**Fix:** `nav.main-nav{display:none}` and `.header-actions .btn-sm-hide{display:none}` were moved out of `@media (max-width:720px)` and into the existing **`@media (max-width:900px)`** block, so the nav and the secondary CTA now collapse at **≤900px**. `.header-row{height:72px}` intentionally **stays at ≤720px** — the 721–900px band keeps the full desktop header bar (**now 100px**, raised from 88px for the 60px logo — see "Shared shell — logo sizing").

Re-verified: **no horizontal overflow at any width from 360 → 1600**, and the **1440 render is pixel-identical to the pre-fix render** (0 of 9,594,720 px differ), so `home-1440-LOCKED.png` remains valid.

**900px is the breakpoint the hamburger must appear at.**

---

## Screens

| Screen | HTML | Screenshot | Notes |
|---|---|---|---|
| Homepage — desktop 1440 | `design/html/home.html` | `design/screenshots/home-1440.png` | Full page |
| Homepage — mobile 390 | `design/html/home.html` (responsive) | `design/screenshots/home-390.png` | Stacked hero, single-column sections |

### Layout notes for the builder

**Hero (approved).** The hero is a **centered typographic stack over a full-bleed lab photograph** — Variant A's edge-to-edge photo composition combined with Variant C's centered text. It is **not** a split and **not** left-aligned (the split-hero reference read in *Design direction* was superseded at build time). Class: `.hero-fullbleed`. The copy sits in `.hero-content` at a **max-width ≈ 860px** measure, centered. The overlay/scrim is **symmetric** — a centered wine radial plus a vertical darkener — specifically tuned for centered white text; Variant A's directional left-to-right gradient was tuned for left-aligned copy and would have let the right half of a centered headline lose contrast. The base `.hero-grid` / `.hero-copy` / `.hero-visual` rules remain in the stylesheet but are **unused** by the approved hero.

**The hero → next-section JUNCTION (client-reported defect, fixed 2026-07-13 — do not regress).** Every hero on the site ends in a **curved wavy hem**. At that junction the page must show exactly three things and nothing else: *the curve, then ONE continuous surface, then the next section's content.* Two SEPARATE defects produced the "solid line under the hero" the client saw. Both are fixed, and **each needs its own guard at build time**:

1. **The butt-joint (about + the four service pages + contact).** The hem wave was filled `--color-blush-mist` while the section below the hero was white (or `--color-cloud`). The pink band ran to the bottom of the hero box, was **guillotined by `overflow:hidden`** at the hero's height, and butt-joined the next section: pink → hard straight edge → white. Fixed by making **one variable, `--hwa-next-bg`, the single source of truth**: it drives the hem fill (`.hero-wave-a-mask .wave-band`), the stacked hero's ground and the stacked valley, and it is **set per page to the background of the section that immediately follows the hero**. **Corrected 2026-07-13 — this sentence previously (and wrongly) said `--color-white` on about / histology / IHC / consultations and `--color-cloud` on dermatopathology / contact. On disk, ALL SIX wave-A pages (`about`, `histology`, `ihc-special-stains`, `consultations-second-opinions`, `dermatopathology`, `contact`) set `--hwa-next-bg: var(--color-cloud);`** — see the "Client decision — post-hero background stays Cloud" note directly below, which is (and always was) the accurate record. **If a section under a hero ever changes background, change `--hwa-next-bg` on that page and nothing else.**
2. **The stranded hairline (home).** Home's hem is blush-mist and the `.credential-band` below it is *also* blush-mist — the two surfaces already matched. What the client was seeing was that band's own **`border-top: 1px solid var(--color-hairline)`**, ruled dead straight across the base of the curve on a continuous surface. Fixed with `.hero + .credential-band { border-top: 0; }` — **scoped with the adjacent-sibling combinator on purpose**: the *mid-page* credential band on about.html does not follow a hero and **keeps its full frame** (computed `border-top`: `0px` on home, `1px` on about). Do **not** strip the border from `.credential-band` globally.

**The invariant covering both:** fixing the colour mismatch alone does not fix home, and removing the rule alone does not fix the service pages. **No border, hairline, rule or box-shadow may be stranded at a hero junction, AND the surface either side of the curve must be the same colour.** Verified at 390 / 768 / 1100 / 1440 on all seven pages, at *both* mobile junctions (the stacked photo hem **and** the hero→section boundary), by pixel-scanning every crop for any row that changes across >75% of its width — all clean. Evidence: `design/qa/junction-<page>-<width>-before.png` vs `…-after.png` (plus `…-390wave-after.png` for the mobile photo hem).

**Client decision — post-hero background stays Cloud (2026-07-13).** The section immediately following the
hero uses `--color-cloud` (`#F7F5F6`) on all six wave-A pages, with `--hwa-next-bg: var(--color-cloud)` matching
it so the hem fill and the section below are **ONE CONTINUOUS SURFACE** (the curve is the only boundary — see
the invariant above).

**The client was offered `--color-blush-mist` (`#FBF3F6`) as a more pronounced alternative and explicitly chose
to KEEP CLOUD.** Do **not** "improve" this to blush-mist later. It is a settled decision, not an oversight.

**Client decision — about.html hero height stays 940px (2026-07-13).** `about.html`'s hero is `--hwa-h: 940px`
— taller than the service pages because it carries five copy nodes (eyebrow + H1 + lede + two paragraphs).

**The client was asked and explicitly chose to LEAVE IT AS-IS.** Copy stays vertically centered, nothing clips.
Do **not** shrink it later. Settled decision.

**Credential band (approved) — replaces the rejected trust bar.** The original cold black `.trust-bar` was rejected. The light strip that replaced it was also rejected as "too basic and plain." The approved treatment is a designed **credential plaque/band**: `.credential-band` / `.credential-plaque` / `.credential-seal` / `.credential-claim`. The credential **copy remains VERBATIM** from `content/home.md` lines 24 + 26 — do not reword it at build time.

> **Design rationale — why the plaque looks the way it does (third pass; read before restyling it).**
>
> *The problem.* v2 shipped a **cold black trust slab** — rejected. v4.0 shipped a warm light strip — rejected too:
> *"the CAP accredited i dont like how it display too basic and plain."* That strip was a **row of dot-separated
> plain text beside a small logo**: an under-designed footnote that read as filler between the hero and the first
> section. It had no hierarchy, no framing, and no visual weight of its own.
>
> *What the reference templates actually do* (re-rendered `design/references/helixis-hero-1440.png` and
> `nischinto-hero-1440.png`; the **structure** was taken, never the colors):
> - **Helixis never presents credentials as inline dot-separated text.** Each credential is a **discrete,
>   icon-led, weighted item with its own boundary**. Its central credibility object is an **elevated white card
>   carrying a visual ANCHOR on one side and a typographic HIERARCHY on the other** (large claim + small
>   supporting caption), floated on a soft tinted ground. That anchor-plus-hierarchy card is the move taken.
> - **Nischinto** supplies the warm tinted ground and hairline rules — and the confirmation that a cold slab
>   is the wrong register for this sector.
>
> *What was built.* A white **certificate plaque** (`--shadow-4`, with a wine→mauve→blush gradient "ribbon"
> head-rule across the top) floating on the warm blush-mist ground:
> - **Left = the seal tile (the anchor).** The CAP mark in its own framed, bordered tile, with the quality/trust
>   tagline directly beneath it. That tile *is* the seal of quality.
> - **Right = the hierarchy.** The accreditation claim ("CAP-Accredited Laboratory") set as a real **32px
>   Raleway 800 heading** with genuine weight → a full-width hairline → the three supporting credential facts as
>   **separate, icon-led, rule-divided items** (award / microscope / map-pin marks in blush-mist tiles). This is
>   the explicit claim-vs-supporting-fact hierarchy the flat text row never had.
>
> *The 200×100px constraint was solved by design, not by upscaling.* The mark is set at **168px wide — a
> DOWNSCALE, never an upscale** — so it stays crisp. All of its presence is manufactured by **framing,
> hierarchy, rules and layout** around it. **Do not enlarge it past ~180px; it will go to mush.**
>
> *Constraints honored:* **no cold black slab** (v2's rejected move), **no floating pill chip on the hero**,
> warm and on-palette throughout (wine / mauve / blush / blush-mist). **No new copy was invented** — an
> "Accreditation" eyebrow label was considered and **rejected as invented copy**, since the CAP mark already
> says it. Every word traces to `content/home.md` lines 24 + 26; only the layout and weighting changed, and the
> literal dot separators were dropped in favor of real structure.
>
> *Responsive behavior:* **1440** seal tile left / claim + 3-column facts right · **≤1100** seal becomes a
> horizontal band (mark | rule | tagline) above the claim, facts stay 3-up · **≤900** facts stack to one column
> with horizontal hairlines · **≤720** seal returns to a vertical medallion. Verified at 1440 / 1100 / 768 / 390.

**Physician headshots — dedicated class, do not reuse the spotlight rule.** Portraits use `.physician-photo` (`aspect-ratio: 4/5`, `object-position: center top`). They must **NEVER** use the landscape `.spotlight-photo` rule (`aspect-ratio: 4/3`), which was **decapitating Dr. Sillik's 300×450 portrait**. `.spotlight-photo` is for landscape subjects (e.g. the Lab Stainer) only.

**`.monogram` is gone entirely.** The dead CSS was deleted; Dr. Szabo now has a real photograph (`assets/SSzabo-headshot.jpg`). Do **not** reintroduce a monogram, and do not substitute a stock photo for either physician.

- Hero and the two "spotlight" feature rows (Physician Leadership / Advanced Laboratory Technology inside the Third Section) are the custom, faithful-treatment sections — they carry the photo bleed and corner-cut signature and should NOT be flattened into a generic block pattern.
- The four services cards and the nine provider-type chips are standard repeatable block patterns — safe to templatize in the builder.

---

## Fix log — 2026-07-13 (post-hero top space + doctor photos)

### Fix 1 — excess top space on the first section after the hero (client-reported: "Our Approach remove the top margin on this section to fix the big space on the top")

This had **TWO independent causes.** Fixing only one does not fix the page.

**Cause A (all six wave-A pages — about, dermatopathology, histology, ihc-special-stains, consultations-second-opinions, contact).**
`.hero + .section{padding-top:var(--space-16)}` (64px) → now `var(--space-8)` (32px).

An earlier failed attempt, `.section--tight{padding:var(--space-24) 0}`, was **removed** from about.html. **It never worked** — at specificity 0-1-0 it always lost `padding-top` to `.hero + .section` (specificity 0-2-0), so it only ever changed padding-**bottom**. Recorded here as a warning: do not retry this approach; a lower-specificity class cannot override a combinator selector on the same property.

**Cause B (about.html ONLY — the DOMINANT cause on that page; the Cause-A fix alone did not fix it).**
The "Our Approach" section's `.commitment-grid` is a 2-column grid with `align-items:center`. Its **left** column (eyebrow + h2 + copy, 269.8px tall) was being vertically centred against the **taller** right-hand checklist card (429.4px tall), which injected **79.8px of dead space above the "Our Approach" eyebrow**.

Fix shipped: `.commitment-grid > .reveal:first-child{align-self:start;}`

**Why this is safe:** the card is the *tallest* item in the row, so it defines the row height; an item that defines the row height cannot itself be moved by centring. **Measured:** card top = 1112px **before** and 1112px **after** the change — pixel-identical, so the approved card treatment is untouched. Only the left column moved.

**Measured result @1440:** gap from hero bottom to the "Our Approach" eyebrow went **119px → 39px**. (The other five pages measure 32px; about reads 39px because its first element is the eyebrow, whose own line-box adds ~7px — equivalent.) **@390** the grid stacks, so the gap is 39px **before AND after** — unchanged there.

`.commitment-grid`'s `align-items:center` was **NOT reverted** (a deliberate, already-recorded choice) — **only** the left column got `align-self:start`.

**Why the hero → next-section junction cannot regress from this change (read before touching either padding value again).** The wave hem's landing room is the **hero's own** `padding-bottom: calc(var(--hwa-h) * var(--hwa-hem))`, **inside** the hero box — the curve fully resolves before the hero's bottom edge. The junction's seamlessness is **colour-driven** (`--hwa-next-bg` fills the wave band and the section below is the same surface), **not padding-driven**. So `.hero + .section`'s `padding-top` is pure content air **below an already-resolved curve**, and changing it cannot alter any fill colour. **Verified after the change:** junction pixel-scan = 0 seams, surface identical `rgb(247,245,246)` above and below the curve, on about at 1440 AND 390.

### Fix 2 — doctor photos replaced (CLIENT-SUPPLIED)

Both new photos came from the **client's own Google Drive** — their asset, no licence issue. They are retouched "AI-Enhanced" versions of the same two people already on the site (identity verified by eye, not by filename).

| Asset | Was | Now |
|---|---|---|
| `assets/HSillik-headshot.jpg` | 300×450 (aspect 0.667) | **350×451** (aspect 0.776) |
| `assets/SSzabo-headshot.jpg` | 2048×2560 (aspect 0.800) | **350×451** (aspect 0.776) |

Originals preserved at `assets/_superseded-headshots/` — do not delete.

**`.physician-photo` container deliberately UNCHANGED:** `max-width:300px`, `aspect-ratio:4/5`, `object-fit:cover`, `object-position:center top`.

**Measured:** rendered 300×375 everywhere (280×350 on about@768). Native 350px wide ≥ 300px rendered, so **zero upscaling** on any page at any width. Heads verified fully in frame at 1440/768/390 — no crop.

**Open risk carried forward — Dr. Szabo's photo is a RESOLUTION DOWNGRADE** (2048×2560 → 350×451). It does not upscale at the 300px cap, but it will be softer than the old file on a retina/2x display. The 300px cap was **deliberately kept** (not raised to 350px) so both photos downscale slightly = crisper, and so the approved layout does not change. The client has been told and may supply a full-resolution export. See *Known asset limitations* and *Low-res assets* above for the tracked action item.

### Fix A/B/C+D — shared-shell MOBILE HEADER fixes (all seven pages, verified by measurement)

All three fixes below live inside the **existing** `@media (max-width:720px)` block — **no new breakpoints
were invented.** All three are shipped to **all seven pages** via the shared header/utility-bar shell.

**Fix A — address hidden on mobile (CLIENT INSTRUCTION, verbatim: "for the smaller mobile you hide the
address only the mobile wil remain").**

```css
.utility-bar .utility-left span{display:none;}
```

**Why:** the address ("206 W County Line Road, Suite 245, Highlands Ranch, CO 80129") measured **211×44px**
and **wrapped to two lines**, busting the 40px utility bar. The phone measured **101×22** (clean single line).
Hidden with CSS, **not deleted from markup** — it stays in the DOM and can be restored. The address remains
**visible in the footer** at every width on all seven pages, so it is **never unreachable**.

**Open note / possible tightening:** hidden at `<=720px`, but it only actually wraps below `~518px`. Between
`~518–720px` it is hidden even though it would fit. 720px was chosen because it is the site's existing mobile
breakpoint. The client has been told; he may want it tightened to `~520px` later.

**Fix B — clipped hamburger / horizontal overflow at 360px (PRE-EXISTING BUG, found in QA).**

At 360px the header row overflowed: `documentElement.scrollWidth` **377** vs `clientWidth` **360** (17px), and
the hamburger toggle was **cut in half** at the right edge.

**Cause:** pre-existing. It appeared when the hamburger was added to `.header-actions`; the test matrix was
1440/768/390, so 360px was never re-tested. **It was NOT caused by any recent change.**

Shipped (all inside the existing `<=720px` block):

```css
.site-header .container{padding:0 var(--space-2);}   /* header-only gutter, narrower than page .container */
.header-actions{gap:var(--space-4);}
.header-row{gap:var(--space-4);}                     /* was --space-8; this gap was the last px of the overflow */
```

**Verified:** zero horizontal overflow at 360/390/720/721/901/1000/1100/1440/1600 on all seven pages. Hamburger
fully visible at 44×44 (a11y tap target preserved). Physician Portal CTA still visible at all widths. Logo
aspect ratio still 2.943 at every width (measured 2.942).

**🚨 Correcting a stale claim in this doc:** DESIGN.md previously asserted "no horizontal overflow at any width
from 360 → 1600." That was **stale/false** (it predated the hamburger). It is **true again now**, but note that
it was broken in between, and that **360px must stay in the test matrix.**

**Fix C+D — phone centred, and email shown after it, on mobile (CLIENT INSTRUCTIONS, verbatim: "the phone
number must be alined center on mobile" then "and dislay also the email address after the phone").**

Shipped, inside the `<=720px` block:

```css
.utility-bar .container{justify-content:center;gap:var(--space-4);}
```

and the rule `.utility-bar .utility-right{display:none;}` (which had been hiding the email on mobile) was
**removed.**

**Why it was left-pinned:** the base container is `justify-content:space-between`. Once the email and the
address were hidden, `.utility-left` was the **lone flex child** — and a lone child under `space-between` is
pushed to the **start**. Hence the phone hugged the left edge.

**Mobile bar now =** phone (icon + `tel:` link) then email (`mailto:`), **centred as a group.** Address stays
hidden. **Measured:** group centre == viewport centre, offset **0.0px**, at 360 and 390. Bar stays exactly
40px. Nothing wraps. **Fit (measured before shipping):** phone 101px + email 117px = 218px into 360px usable →
142px spare. No wrap risk.

**Desktop (`>=721px`) proven unchanged:** still `justify-content:space-between`, `gap:normal` (the mobile gap
does not leak up), phone flush left, address beside it, email flush right.

### Current gate state — verified baseline (2026-07-13)

axe-core color-contrast: **0 violations** across 7 pages × 4 widths (360/390/768/1440). Worst ratio **6.14:1**.
Zero dead links, zero fake link-affordances, zero adjacent duplicate section backgrounds, zero `polygon()` in
any hero (wave stays cubic-bezier, 5 curved paths/hero), zero hero animations, logo aspect **2.942** at every
width incl. 901px, **zero horizontal overflow 360 → 1600.** Hero→section junction: 0 seams, one continuous
surface (cloud `rgb(247,245,246)`; blush-mist on home), verified on all 7 pages at 1440 AND 390.

### Open item for the client (carried forward — not lost)

Dr. Szabo's headshot is a **resolution downgrade**: 2048×2560 → 350×451. It does **not** upscale at the 300px
container cap, but it will be **softer** on a retina/2x display than the file it replaced. Both Google Drive
files are the **true originals** (downloaded byte counts match Drive's reported `fileSize` exactly), so there
is **no higher-resolution version available to fetch.** Client's options: keep as-is (current state) / restore
her old 2048×2560 original (preserved at `assets/_superseded-headshots/`) / supply a full-res re-export.
**Awaiting client decision.**

---

## Navigation — FINALISED (client decision, 2026-07-13)

**This section is the live nav spec. It supersedes both the earlier wiring table and the OPEN IA QUESTION
above.** The nav IA is now closed.

### Final navigation — header AND footer

```
Home  |  About  |  Services (dropdown)  |  Contact
```

### (A) "Services" is a DISCLOSURE, not a destination

There is **no Services landing page** and **no client copy for one** — so Services is **not a link**. The
trigger is a real `<button class="nav-disclosure">`, and it discloses the four service pages that already exist:

| Child item | `href` |
|---|---|
| Dermatopathology | `dermatopathology.html` |
| Histology Laboratory Services | `histology.html` |
| Immunohistochemistry (IHC) & Special Stains | `ihc-special-stains.html` |
| Consultations & Second Opinions | `consultations-second-opinions.html` |

- 🚫 **DO NOT** repoint Services at `#services`. That anchor is **gone** — it was dead on six of the seven pages.
- 🚫 **DO NOT** build a Services landing page. The client explicitly did **not** choose that, and it would
  require copy he has not written.

**Behavior (port to React/WordPress as-is):** opens on **hover AND on click/focus**; **ESC closes and returns
focus to the trigger**; Up/Down move between items; Home/End jump to first/last; **Tab walks the links
naturally**; clicking outside closes it.

**It is deliberately NOT a `role="menu"` widget.** It is the WAI-ARIA **disclosure-navigation** pattern — these
are ordinary page links, so Tab must keep working on them. ARIA on the trigger: `aria-expanded` (kept in sync),
`aria-haspopup="true"`, `aria-controls="services-menu"`.

> **The `pinned` flag in the JS is load-bearing — do not "simplify" it away.** On a hover-capable pointer the
> mouse is, by definition, hovering when it clicks. A naive click-toggle therefore **slams the menu shut the
> instant you click it** (hover opened it → the click toggled it closed). **This was caught in QA on this very
> change.** The fix: **hover opens it transiently; a click PINS it open; a second click unpins and closes.**
> Hover is additionally gated behind `(hover: hover) and (pointer: fine)` so touch devices never phantom-open it.

### Current-state styling — reuses the existing nav treatment; no new style invented

- The **current service page** carries `aria-current="page"` on its item **inside** the dropdown, styled
  `--color-blush-mist` background + `--color-wine` text.
- On the four service pages the top-level **Services trigger** also reads as the active section via
  `.nav-disclosure.is-section-current`, which simply reuses the **existing** nav active treatment
  (wine text + the underline at `scaleX(1)`).

### Tokens — the dropdown introduces NO new colors and NO new values

Built entirely from tokens already in `:root`: `--color-white` (panel), `--color-hairline` (border),
`--shadow-4` (elevation), `--radius-md` (panel), `--radius-sm` (items), `--color-blush-mist` + `--color-wine`
(hover/current), `--color-slate` (rest), `--color-mauve` (focus ring), `--font-nav`, `--space-*`.
**Zero new hexes, zero one-off values.**

### (B) "For Clinicians" and "For Patients" — REMOVED

Removed from the header nav **and** the footer "Navigate" list on **all seven pages**.

**Reason for the record:** the client supplied Google Docs for Home, About, the four services, and Contact —
and **nothing** for these two. Rather than fabricate copy or ship dead links, **they come out.** They can
return when he has content. **Do not repoint them at other pages. Do not invent pages for them.**

### (C) Footer "Accessibility Statement" — REMOVED (client decision, 2026-07-13)

**RESOLVED — no longer an open issue.** The client's decision: **remove the link.** `<a href="#">Accessibility
Statement</a>` has been **deleted** from `.footer-bottom` on **all seven pages.**

**Reason for the record:** there is no Accessibility Statement page and **no client copy for one.** Writing one
would be fabricated content; leaving a dead `href="#"` in the footer was worse. So it came out.

**What changed, mechanically:** the whole `<a href="#">Accessibility Statement</a>` anchor was deleted from
`.footer-bottom` on all seven pages. The copyright `<span>` is now the **only** child of `.footer-bottom`;
`.footer-bottom`'s `justify-content:space-between` simply left-aligns it with nothing left to space against,
and this renders correctly at **1440 and 390** (verified). The now-dead `.footer-bottom a{...}` rule was also
removed, since that anchor was the only anchor in `.footer-bottom`.

**🔁 IT SHOULD BE RE-ADDED when an Accessibility Statement page actually exists.** Note that clearly so a
future build knows this was a **deliberate removal, not an oversight** — once real copy/a real page exists,
add back a genuine `<a href="/accessibility-statement">` pointing at it.

**Consequence — supersedes the old caveat that lived here.** The site now has **ZERO `href="#"` on all seven
pages.** The former note in this doc asserting *"'zero `href=\"#\"`' on the page is NOT true and is NOT the
target"* is now **OBSOLETE** — it described the interim state while this link was still dead. The correct,
current assertion going forward is: **zero dead links, zero `href="#"`, full stop.**

Verified: every `href` on the seven pages resolves — the 7 internal pages, the LigoLab Physician Portal URL,
Google Fonts, the real Facebook/LinkedIn URLs, `mailto:lab@coskinpath.com`, `tel:+13035587090`. **Zero
fragments, zero empty hrefs, zero link-styled `<span>`s.**

### Footer "Navigate" — how the four children stay reachable below 900px

The header nav is `display:none` at ≤900px (**pre-existing**; the hamburger is still owed by the build — see the
BLOCKER above). So the footer carries the service pages as **indented children under a plain "Services" label**
(a `<span class="footer-nav-label">` — **not** a link, same reasoning: there is no Services page). The footer is
visible at **every** width, so all four service pages remain reachable at 390px/768px **without inventing a new
mobile nav pattern in the mockup** (which DESIGN.md forbids). Verified 4/4 visible and clickable at 390, 768,
901, 1440.

### Housekeeping done at the same time

`home-hero-a.html` (rejected hero draft — still contained the dead `trust-bar-light` and `monogram`) and
`cap-options.html` (superseded CAP option-picker) were **moved** into `design/html/_archive-heroes-not-chosen/`.
The seven deliverable pages are now the only `.html` files at the top of `design/html/`, so greps for dead
patterns are clean. Verified across the seven: **zero** `href="#services"`, **zero** "For Clinicians", **zero**
"For Patients", **zero** `trust-bar-light`, **zero** `monogram`.

---

## Service-card CTAs wired — home.html (2026-07-13)

**Defect (client-reported, verbatim):** *"on the 'Specialized Services Designed Around Your Practice' section on
homepage has no link."* Correct. In the Second Section's four service cards, the CTAs were
**`<span class="service-link">` — non-anchor elements carrying full link affordances** (wine link color, the
circular `.arrow-chip`, and a card-hover chip animation). They **looked** clickable and were **not**: no `href`,
no destination, not focusable, not announced as links, not middle-clickable.

**Scope: home.html ONLY.** Measured across all seven pages: home.html had **4** fake `service-link` spans; the
other six had **0**. This was not a shared-shell bug.

**Fix — a pure wiring change. The four spans became four real anchors:**

| Card | Label (**client's own copy — VERBATIM, do not standardize**) | `href` |
|---|---|---|
| Dermatopathology | Learn More | `dermatopathology.html` |
| Histology Laboratory Services | Explore Histology | `histology.html` |
| Immunohistochemistry (IHC) | Discover IHC | `ihc-special-stains.html` |
| Consultations & Second Opinions | Discover More | `consultations-second-opinions.html` |

**Pattern reused, not invented.** This is exactly the `.tile-link` pattern already shipping in
**dermatopathology.html**'s Fifth Section ("How Dermatopathology Connects to the Rest of the Lab"): a **text-level
anchor** inside a card, where the **card's** `:hover` animates the chip. `.service-link` and `.tile-link` are
already byte-identical rulesets, so the swap needed **zero CSS**.

### Why NOT a stretched-link / whole-card target

Considered and **rejected**. The card `:hover` animating the chip does hint at card-level affordance — but
`.tile-list li:hover .arrow-chip` does the *same thing* in dermatopathology.html while keeping the anchor
text-level. Stretching would have (a) **invented a new pattern** the approved pages don't use, (b) required new
CSS (`position:relative` + an `::after` overlay) with stacking-context risk on a LOCKED design, and (c) diverged
the two card grids. **Consistency with the approved page won.** If a stretched link is ever wanted, apply it to
**both** `.service-card` and `.tile-list li` together, and re-run the pixel diff.

### Zero-change guarantees (all measured, not asserted)

- **No CSS touched. No new colors, no new hexes, no one-off values, no new tokens.** `.service-link`,
  `.arrow-chip`, and `.service-card:hover .arrow-chip` are **untouched** — the existing hover
  (`background:var(--color-wine); transform:translateX(2px)`) still fires, now on a real anchor.
- The global reset `a{text-decoration:none;color:inherit;}` (line 66) means the `<a>` inherits **no** underline
  and **no** UA link color; `.service-link` sets `color:var(--color-wine)` itself. Hence the swap is visually inert.
- **Pixel diff, pre-edit vs post-edit through an identical render pipeline: `0` of `1,313,280` px differ in the
  services section; `0` of `9,000,000` px differ full-page @1440.** `design/home-1440-LOCKED.png` was re-rendered
  and remains the locked reference.
- **File delta: +100 bytes** — exactly the four tag swaps. A reverse-swap of the edited file reproduces the
  original **byte-for-byte**, proving nothing else moved.
- Logo rules, the gradient button, and the Services dropdown were **not touched**; the dropdown was re-tested
  (opens, `aria-expanded false→true`, child click lands).

### Standing rule for the build

**These four labels are the client's own copy from his Google Doc. They are intentionally NOT uniform.** Do not
"standardize" them to four identical "Learn More"s, and do not add/remove words. Port them into React/WordPress
as **real `<a href>` anchors** — never a `<span>` with a JS click handler, which reintroduces exactly this defect
(not focusable, not middle-clickable, not announced as a link).

### QA note — how this class of defect escaped three "passing" rounds

A link check that only inspects `<a>` elements is **structurally blind to a fake link**, because the defect is
precisely *the absence of an `<a>`*. The sweep must instead hunt the **affordance**: an element carrying link
styling (link-colored text, an `.arrow-chip`, `cursor:pointer`, a click-implying hover) whose nearest
`a[href]/button` ancestor is `null` **and** which wraps no real control. That detector was **self-tested** — with
a `<span class="service-link">` re-injected into the live DOM it reports 1; on the shipped pages it reports **0 on
all seven**. Re-use that detector, not an `<a>`-only crawl.

---

## Accessibility — WCAG AA Contrast Gate (CLOSED, 2026-07-13)

**Status: CLOSED — PASSING.** This is the closure record for the color-contrast QA gate across all seven pages.

**Method.** Colour contrast was measured with **axe-core 4.12.1** (`color-contrast` rule) across all seven pages
at **1440, 768 and 390**: **ZERO violations at every breakpoint.**

axe returns "incomplete" (it declines to guess) for three classes: text in a section containing an image,
gradient backgrounds, and pseudo-element backgrounds. All of those were resolved separately by sampling the
**true composited backdrop at the actual glyph pixels** — render the page twice (once normally, once with all
text set to `transparent`), diff the two renders to get a glyph mask, then read the backdrop from the
text-free frame (frames verified scroll-aligned). Result: **0 failures at both 1440 and 390.**

**Worst measured ratio site-wide: 6.63:1** (white text on the gradient button, measured at the glyph pixels) —
against a 4.5:1 requirement. The conservative worst case, white on the gradient's lightest stop `#A64D79`, is
**5.38:1**, which also passes AA. Either way, **the gradient button PASSES.**

Hero headlines measured **10.55:1–20.73:1**, all on a FLAT surface (measured surface-variance = 0) — i.e. **no
hero text sits on a bare photo.** The historic **1.11:1 "headline dumped onto a bare photo"** defect is
confirmed **ABSENT.**

**Re-affirming the existing locked note** (see *Gradient button* above): the gradient button
(`linear-gradient(#741B47, #A64D79)`, white text, 15px bold) is a **DELIBERATE, CLIENT-APPROVED deviation** from
`coskinpath-color-codes.md` (whose `#a64d79 → #c17ba0` default + `#7d1417` hover spec measures **3.22:1** and
**CANNOT pass AA**). **NEVER "restore" the color-codes values.**
</content>
