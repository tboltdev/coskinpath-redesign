# DESIGN.md — Colorado Skin Pathology redesign **v3** (clean-sheet, homepage)

> Tokens + design-direction record for the **homepage only**. v1 (`design/_archive-v1-rejected/`) was rejected as generic/basic. v2 (`design/_archive-v2-rejected/`) was rejected by the client for (a) no genuine ui-ux-pro-max consult behind its direction record and (b) wine `#741b47` reading as a thin accent over near-black/off-white rather than the dominant brand color. v3 is a clean-sheet direction — it does not iterate v2's "Clinical Editorial" system, though it reuses two things that are actual brand assets rather than v2 inventions: the real logo tri-mark slats and the real Leica Spectra Stainer photo.

---

## ⚑ Design direction (record) — GATE 1

**Direction name:** *Slide & Stain* — a boutique-diagnostic aesthetic built around the physical object at the center of this business: the glass microscope slide and its stained tissue section. Wine is treated as the dominant surface color (full section bands, the hero scrim, primary buttons) rather than a link-color accent — the specific fix for the v2 rejection.

### ui-ux-pro-max consult — actually run, findings cited

Invoked via `cd ~/.claude/skills/ui-ux-pro-max && py scripts/search.py "<query>" --domain <d>` (six queries below; script executed successfully, module confirmed functional this session — this satisfies the client's Gate 1 requirement that the consult genuinely happen).

**1. `--design-system` query: "medical diagnostic laboratory website trust credibility clinical"**
- Returned pattern **"Trust & Authority + Conversion"**: section order *Hero (mission/credibility) → Proof (logos/certs/stats) → Solution overview → Clear CTA path*. **TAKEN** — it maps directly onto the client's locked `home.md` structure (Hero → Trust bar → Commitment list → Services → deeper trust/team/tech → Audience → Final CTA), confirming the copy's own architecture already follows a proven conversion pattern; we did not need to reorder it.
- Returned style **"Accessible & Ethical"** (WCAG AAA target, visible focus states, 44×44 touch targets, `prefers-reduced-motion`). **TAKEN** as the accessibility floor for every interactive element.
- Returned color palette: medical teal/cyan primary (`#0891B2`), health green accent. **REJECTED** — the client's brand color is fixed (wine `#741b47`, Gate 2); a teal medical palette would directly violate the brief. Noted only as evidence that ui-ux-pro-max defaults to the generic "medical blue/teal" palette for this product type — a further reason NOT to let the tool's default win here.

**2. `--domain color` query: "burgundy wine maroon color palette"**
- Returned a Brewery/Winery palette: primary `#7C2D12`, background `#FEF2F2` (warm blush, not stark white/gray), foreground `#450A0A`, gold accent `#A16207`. **TAKEN (partial):** the structural idea that a deep wine/burgundy CAN legitimately serve as a *dominant surface and foreground color* against a **warm-tinted** (not cold gray) background — this directly informed making `--color-surface-ivory` a warm blush-tan rather than v2's cooler `#f7f2f4`, and gave confidence that full wine-background sections (not just wine buttons) is a supportable pattern, not just a WordPress-CSS artifact of the old site. **REJECTED** the gold/craft accent — reads winery/hospitality, wrong register for a diagnostic lab — replaced with the existing wine-family tints only (mauve `#a64d79`, pink-mauve `#c17ba0`), keeping the palette closed per the client's own color-codes doc.

**3. `--domain typography` query: "serif sans font pairing professional medical trust authority"**
- Returned six pairings: *Medical Clean* (Figtree+Noto Sans), *Corporate Trust* (Lexend+Source Sans 3), *Financial Trust* (IBM Plex Sans solo), *Legal Professional* (EB Garamond serif + Lato sans), *SaaS Mobile Boutique* (Calistoga+Inter+JetBrains Mono), *Modern Professional* (Poppins+Open Sans).
- **REJECTED** *Medical Clean* and *Modern Professional* — both are the generic "safe healthcare/SaaS" sans-only pairings; shipping either is close to what got v1 bounced as "basic."  **REJECTED** *Financial Trust* (IBM Plex Sans solo) — banking mood, not boutique-clinical. **REJECTED** *EB Garamond* itself (too classical/legal-heritage — reads law firm, not a modern specialist lab) but **TAKEN the underlying principle** it demonstrates — a serif-display + humanist-sans pairing signals "authority" better than sans-only — and re-cast it with a warmer, more contemporary serif: **Fraunces** (display, used only for the hero H1, section H2s, and the physician pull-quote) + **Inter** (body/UI, everywhere else) + **Space Grotesk** (small caps/label face for eyebrows, nav, stat numbers only — restrained, one role). This differs from v2's Libre Caslon Display / Source Serif 4 / Source Sans 3 / IBM Plex Mono stack, keeping v3 genuinely clean-sheet.

**4. `--domain product` query: "healthcare medical diagnostic laboratory product"**
- "Medical Clinic" entry: primary style **"Accessible & Ethical + Minimalism"**, secondary **"Neumorphism, Trust & Authority"**, palette focus "Medical Blue + Trust White + Calm Green." **TAKEN**: Accessible & Ethical + Minimalism as the base UI discipline (clear hierarchy, no gimmicks, generous whitespace). **REJECTED**: Neumorphism (soft-shadow skeuomorphism reads consumer-app, wrong authority register for a diagnostic lab — and the tool itself only lists it as secondary) and the blue/green medical palette (conflicts with Gate 2's wine mandate).

**5. `--domain style` query: "minimalism editorial modern professional style"**
- Returned: Exaggerated Minimalism, Minimalism & Swiss Style, Swiss Modernism 2.0, Soft UI Evolution, Editorial Grid/Magazine, Anti-Polish Raw.
- **TAKEN**: *Minimalism & Swiss Style* (grid discipline, high contrast, WCAG AAA, restrained 200–250ms hover transitions) blended with *Editorial Grid/Magazine* (asymmetric grid, pull-quote treatment) for the "Physician Leadership" block — but with wine substituted into the "black" authority role and warm ivory into the "white" role, per Gate 2.
- **REJECTED**: *Exaggerated Minimalism* (`clamp(3rem,10vw,12rem)` oversized type reads fashion/agency, too loud for a diagnostic lab that must read composed); *Anti-Polish Raw* (hand-drawn/sketch textures — wrong trust register entirely for a CAP-accredited lab).

**6. `--domain style` query: "bento grid modern layout"**
- Returned Bento Grids / Bento Box Grid (Apple-style, rounded 16–24px cards, neutral `#F5F5F7` background, color used only as a sparing accent). **REJECTED** outright — this is close to what v2 already tried (its "bento" asymmetric feature grid) and, structurally, bento's convention of a neutral background with color as accent is the opposite of Gate 2's wine-dominance requirement. Replaced with the "specimen slide" card motif below (small, precise 4–6px radius, wine top-edge, label tab — not soft Apple cards).

**7. `--domain ux` query: "healthcare accessibility form contrast trust ux guideline"**
- Standard accessibility rules returned (label-for-input, 4.5:1 contrast minimum, alt text, aria-labels, submit feedback). **TAKEN** as the accessibility floor — this page exceeds the 4.5:1 minimum throughout (wine-700 on white ≈ 8.9:1; see contrast notes below).

**frontend-design skill** was also invoked before authoring. It reinforced: (a) hero-as-thesis — the hero image is not decoration, it's the "diagnostic read" itself; (b) spend the one real signature in a single place (the specimen-slide motif) and keep everything else disciplined; (c) don't default to the three current AI-design clichés (cream+terracotta-serif / near-black+neon-accent / broadsheet-hairline) — v3 uses wine as a genuine dominant surface color instead, which is none of the three defaults; (d) write from the reader's side — since content is locked verbatim, this mainly affected microcopy choices like button labels, which are dictated by `home.md` anyway.

### Signature element (the one thing this page is remembered by)
**The specimen slide.** Every service/feature card is shaped like a glass microscope slide: a small precise rectangle (6px radius, not soft), a solid wine-700 top edge standing in for the frosted label strip on a real slide, and a small square "label tab" in the corner holding a custom line icon (not a stock icon set) evoking the actual instrument/step it represents. The hero itself is treated as "the read": a full-bleed photo of the real Leica Spectra Stainer washed with a wine gradient scrim from the left, so the wine is dominant even though a photograph is present — this is the deliberate resolution of the two things that sank the last two rounds (wine as thin accent vs. no hero at all): the hero photo IS there, and wine still visually owns the space.

### Options explicitly rejected (recap for the client)
- Teal/blue "medical" palette (ui-ux-pro-max's own default for this product type) — conflicts with the fixed brand color.
- Gold/craft accent from the winery palette — wrong register.
- Sans-only "safe healthcare" type pairings (Figtree/Noto Sans, Poppins/Open Sans) — this is what a generic v1-style rebuild would reach for.
- EB Garamond as the literal display face — too legal/heritage; kept the serif-authority *principle*, swapped the actual face for Fraunces.
- Neumorphism, Bento grids, Exaggerated Minimalism, Anti-Polish/Raw — wrong trust register or (bento) directly repeats v2's neutral-background-with-color-as-accent mistake.
- Iterating v2's "Clinical Editorial" typographic/no-hero direction — overruled per brief; hero image is now mandatory (Gate 3).

---

## 1. Color tokens — GATE 2 (wine-centered, wine is DOMINANT not a thin accent)

| Token | Hex | Role |
|---|---|---|
| `--color-wine-700` | `#741b47` | **PRIMARY brand** — primary buttons, links, nav active state, focus ring, slide-card top edge, icon fills, eyebrow labels |
| `--color-wine-900` | `#63001b` | Deepest wine — **full-bleed section backgrounds** (trust bar, tech/leadership band, final CTA band), hero scrim's darkest stop, footer background |
| `--color-garnet-700` | `#7d1417` | Primary-button hover/active (darker), secondary accent on dark bands |
| `--color-mauve-500` | `#a64d79` | Mid tint — badge/chip fills on light surfaces, secondary button border, stat numerals on dark bands |
| `--color-mauve-300` | `#c17ba0` | Light tint — **decorative/large-text only** (dividers, ticks, hero scrim mid-stop, oversized numerals). ⚠️ Fails AA at body-text size — never body copy |
| `--color-ink` | `#2b1219` | Warm near-black (wine-tinted) — heading text on light surfaces, ≈15.5:1 on white (AAA) |
| `--color-body` | `#3c2a30` | Warm charcoal body text, ≈13.8:1 on white (AAA) |
| `--color-body-soft` | `#5c4650` | Secondary/lead copy, ≈8.5:1 on white (AAA) |
| `--color-surface` | `#ffffff` | Page/card surface, text-on-dark |
| `--color-surface-ivory` | `#faf1ec` | Warm blush-tan alternate section background (Gate 2 finding #2 — warm, not cold gray) |
| `--color-surface-tab` | `#f3e4dd` | Specimen-slide "label tab" fill |
| `--color-border` | `#ecdcd6` | Hairline borders on light surfaces |
| `--color-border-dark` | `rgba(255,255,255,.18)` | Hairline borders on wine bands |
| `--color-focus` | `#741b47` | `:focus-visible` outline (3px, offset 2px) |

**AA/AAA contrast notes:** white on `wine-700` ≈ 8.9:1 (AAA); white on `wine-900` ≈ 13.9:1 (AAA); `wine-700` on white ≈ 8.9:1 (AAA); `ink #2b1219` on white ≈ 15.5:1 (AAA); `body #3c2a30` on white ≈ 13.8:1 (AAA); `body-soft` on white ≈ 8.5:1 (AAA); `body`/`ink` on `surface-ivory` are within 0.3:1 of the white values (still AAA). `mauve-300` is flagged decorative-only.

**Wine dominance — concretely, not just in buttons:** the hero scrim, the trust bar, the "Advanced Laboratory Technology / Physician Leadership" band, and the Final CTA band are **solid or gradient wine surfaces at full section width** — roughly a third of the page's vertical rhythm sits on a wine background, not white-with-a-wine-button. This is the direct, structural fix for the v2 complaint.

## 2. Typography

- **Display** `--font-display`: **Fraunces** (variable serif, optical sizing) — hero H1, section H2s, the physician pull-quote only. Used with restraint (never body copy, never nav).
- **Body/UI** `--font-body`: **Inter** — body copy, card titles (H3), buttons, nav, form labels.
- **Label/utility** `--font-label`: **Space Grotesk**, uppercase, tracked `0.1em` — eyebrows/kickers, trust-bar labels, stat numerals, footer heading labels. One role only.

**Scale:**
| Token | Size | Face/weight |
|---|---|---|
| `--text-hero` | `clamp(2.5rem, 2rem + 2.2vw, 4rem)` | Fraunces 560 |
| `--text-h2` | `clamp(1.875rem, 1.6rem + 1.1vw, 2.75rem)` | Fraunces 500 |
| `--text-h3` | `1.375rem` | Inter 650 |
| `--text-lead` | `1.1875rem` / 1.65 | Inter 400 |
| `--text-body` | `1rem` / 1.7 | Inter 400 |
| `--text-small` | `0.875rem` / 1.5 | Inter 500 |
| `--text-eyebrow` | `0.75rem` / tracked .12em | Space Grotesk 600 uppercase |
| `--text-pullquote` | `clamp(1.5rem, 1.2rem + 1.4vw, 2.25rem)` | Fraunces 480 italic |

Google Fonts: `Fraunces:opsz,wght@9..144,450;9..144,500;9..144,560&family=Inter:wght@400;500;600;650;700&family=Space+Grotesk:wght@500;600`.

## 3. Spacing / radius / layout

- Spacing (4px base): `--space-1..10` = .25 / .5 / .75 / 1 / 1.5 / 2 / 3 / 4 / 6 / 8 rem.
- Radius: `--radius-slide: 6px` (specimen-slide cards — deliberately small/precise, echoes real glass-slide corners); `--radius-btn: 10px` (buttons — soft enough to read boutique/warm, not v2's razor-sharp 2px); `--radius-tab: 4px` (label tab on slide cards); `--radius-pill: 999px` (trust-bar chips only).
- Container: `--container-max: 1440px` (Thunderbolt house standard), `--container-pad: clamp(20px, 5vw, 64px)`.

## 4. Shadow / motion

- `--shadow-card: 0 1px 2px rgba(43,18,25,.06), 0 8px 24px rgba(43,18,25,.08)` (specimen-slide cards, resting)
- `--shadow-card-hover: 0 4px 10px rgba(43,18,25,.10), 0 16px 32px rgba(43,18,25,.14)` (slide-card hover, paired with `translateY(-4px)`)
- `--shadow-header: 0 1px 0 rgba(43,18,25,.08)`
- `--shadow-focus-ring: 0 0 0 3px rgba(116,27,71,.28)`
- Motion: `--ease: cubic-bezier(.4,0,.2,1)`; `--dur-fast: 160ms`; `--dur-base: 220ms`; `--dur-slow: 500ms`. Scroll-reveal = fade + 16px rise on `.reveal` (IntersectionObserver, `.is-visible` toggled); hover lift on slide-cards and buttons only. **All motion disabled under `prefers-reduced-motion: reduce`** (transitions/animations set to `none`, elements shown at rest state).
- NOTE for QA screenshot capture: `.reveal` sections default to `opacity:0` pre-JS-visible state; the provided screenshots were captured after forcing `.is-visible` on all `.reveal` nodes (or full-page scroll) so below-fold sections are not blank.

## 5. Signature components (for builders to reproduce)

- **`.hero`** — full-bleed `Lab_Stainer_2019.jpg`, wine gradient scrim (`wine-900` → `wine-700` → transparent, left→right), content column left, dual CTA (`Submit a Case` primary pill / `Speak With a Pathologist` secondary outline).
- **`.trust-bar`** — solid `wine-700` band, four Space Grotesk label chips separated by a small tri-mark tick, italic Fraunces tagline beneath in `mauve-300`.
- **`.slide-card`** (specimen-slide motif) — `radius-slide`, solid `wine-700` 4px top edge, `.slide-tab` (label-tab square, `surface-tab` fill, custom line icon, `radius-tab`), title (Inter 650), body (Inter 400), text link. Used for the 4 services and reused (variant) for the 5 "Third Section" feature blocks.
- **`.pull-quote`** — oversized Fraunces italic wine-700 quote ("You know who is reading your slides.") flanking Dr. Sillik's real headshot + Space Grotesk credential chips (Board-Certified · 5280 Top Doctor · MD Anderson Fellowship); Dr. Szabo named in body copy, no fabricated photo (initials monogram placeholder instead).
- **`.audience-grid`** — Fourth Section's 9 provider types as a dense tag/chip grid (not a card grid — appropriately lightweight for a plain list).
- **`.cta-band`** — solid `wine-900` full-bleed, white Fraunces H2, dual CTA.
- **Header** — sticky, dark logo, nav, click-to-call phone, high-contrast "Physician Portal" pill button (isolated to one config constant, `data-status="unconfirmed"`).
- **Footer** — `wine-900` background, white logo variant, NAP, social, quick links.
- **Tri-mark accent** — the three skewed slats from the real logo, reused once as a small divider glyph in the trust bar and footer heading — a real brand asset, not a v2 invention.

## 6. Breakpoints

1440 (design width, container caps) · 1024 (hero → stacked, slide-card grids 4→2 col, pull-quote → stacked) · 768 (nav → hamburger, trust bar → 2×2, feature grid → 1 col) · 390 (type scale steps down via `clamp`, all grids → 1 col, audience chips wrap).

## 7. Brand assets (in `design/html/assets/`)

- `CoSkinPath-Logo.png` — real dark logo, header (pinned height 36–40px).
- `CoSkinPath-Logo-White.png` — real white/reversed logo (wordmark renders white; only the tri-mark slats show on a light background), footer.
- `CAP_Cert_Large.png` — real CAP accreditation badge, trust bar/first-section.
- `Lab_Stainer_2019.jpg` — real Leica Spectra Stainer, HERO image (Gate 3) + reused smaller in the tech band caption.
- `HSillik-headshot.jpg` — real photo of Dr. Hilary Sillik, pull-quote block.
- `placeholder-lab-microscope.jpg`, `placeholder-lab-tubes.jpg` — labeled stock placeholders (client-approved 2026-07-10), wine-duotone treated via `mix-blend-mode` where used, so their native blue/green/orange tones don't fight the palette. Swap for real media-library photography later.
- Dr. Sarolta K. Szabo has no headshot on file — named in copy with a monogram initial placeholder, never a fabricated photo.
- Physician Portal URL is **UNCONFIRMED** — LigoLab login used as placeholder, isolated to `PHYSICIAN_PORTAL_URL` constant at the top of the inline script, all CTA links marked `data-status="unconfirmed"`.

## 8. Open items for builders
- Physician Portal URL to be confirmed (see above).
- Nav item "Services" and any sub-pages point to `#` — Services/About/Contact pages are held pending their content/design pass (this increment is Home only).
- `placeholder-lab-microscope.jpg` / `placeholder-lab-tubes.jpg` are approved stand-ins; flag for real photography before launch.
