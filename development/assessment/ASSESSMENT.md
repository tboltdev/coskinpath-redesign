# Site Assessment — Colorado Skin Pathology (coskinpath.com)

**Date:** 2026-07-08 · **Assessed by:** Devy fleet (devy-scraper capture) · **Mode:** redesign / replatform
**Source of truth:** `assessment/extraction/site-manifest.json` (locked, verbatim) + per-page detail in `assessment/extraction/pages/*.json` + `assessment/screenshots/` (8 shots: 4 pages × desktop-1440 + mobile-390)

---

## 1. Platform findings (⚠️ intake was wrong)

Intake recorded **"WordPress + Divi."** The live stack, confirmed by DOM inspection, is:

- **WordPress** — **no Divi markup found.** Intake was wrong on the builder.
- **Page builder:** **KingComposer-style** row/column builder classes. (KingComposer is a **discontinued/abandoned** builder — a maintenance liability.)
- **Theme:** an **Apus-family theme** (a site-wide Login / Register / Lost-Password modal widget from that theme renders on every page). Not a mainstream commercial theme. *(An earlier HTML-source pass suggested an aging WP 5.4-era core + a "noanet" theme path; the exact core version/theme slug was not re-confirmed in the locked capture — treat as unverified, but the stack is clearly dated.)*
- **Slider:** **Slider Revolution** — the Home hero headline lives inside a slider-generated `<p>` rather than page HTML.
- **Forms:** **Contact Form 7** (Contact Lab), with a simple math captcha.

**Implication:** this is a genuine replatform, not a cosmetic refresh. An abandoned builder + Slider Revolution dependency + non-mainstream theme are a strong, defensible rationale for rebuilding on a modern, maintained WordPress block theme (and the React benchmark). Nothing about the current stack is worth preserving structurally.

## 2. Design / UX critique (from rendered screenshots)

**Inconsistent header/nav across pages (biggest structural flaw).**
- **Home:** logo top-left, inline nav (Home · About Us · Our Services · Contact), phone `303.558.7090` top-right, white bar.
- **About Us:** logo **centered** at top, social icons top-left, and a **separate maroon nav bar below** the logo — a completely different masthead.
- Two different site shells on two pages reads as broken/unfinished. **Redesign must unify to one header/footer/nav shell.**

**Home is nearly empty.** The homepage is a single stock microscope photo with the tagline "Higher Level of Quality, Higher Level of Trust," two thin rules bracketing one coral **Physician Portal** button — then the footer. No intro, no services overview, no differentiators (turnaround time, CAP accreditation explained, technology, referral/onboarding path for physicians). A referring dermatologist lands here and learns almost nothing.

**Weak visual hierarchy & polish.**
- The "Physician Portal" button is a flat coral pill (`#f65b47`) that clashes with the site's maroon/plum brand tones rather than reinforcing them.
- CAP Accredited badge floats centered and unframed above the headline.
- On About Us, section headings are inconsistent (Laboratory = left-aligned maroon; Dermatopathologists/Executive Team = centered black), and the histology hero banner renders a nearly illegible white "About Us" / breadcrumb over light-pink tissue.
- **Inconsistent heading hierarchy site-wide:** Home has no `<h1>` (hero is a slider `<p>`); About Us has both a hero `<h2>` ("About Us") AND an `<h1>` ("Laboratory"); Our Services and Contact Lab have no `<h1>` at all. Bad for SEO and accessibility.
- Body copy has awkward hard line breaks mid-sentence (builder artifacts), and the Dermatopathologists bio duplicates the same headshot used again under Executive Team; Dr. Szabo has a title but no bio — imbalanced team section.

**No footer NAP.** The footer is just a logo + "© 2026 All Rights Reserved." For a lab, the address, phone, fax, email, and (ideally) hours belong in the footer on every page. Currently absent.

**Broken/inconsistent CTA.** The primary "Physician Portal" CTA points to **different destinations** depending on the page: Home → the real LigoLab LIS login (`csp.ligolab.com:5001/...`); Our Services → a different, likely-stale `http://www.coskinpath.com/my-account/`. Confirm the correct destination with the client.

**Thin/empty service content.** "Our Services" is a heading over a hero image + portal button (~139 chars of body text total) — **no actual services listed.** This is the single weakest content gap.

**Mobile.** Screenshots captured at 390px; the builder is responsive-ish but inherits the same emptiness and shell inconsistency. Modern responsive treatment is a clear win.

## 3. Content inventory (verbatim — see manifest)

| Page | Real content present | Gap |
|---|---|---|
| **Home** | Tagline "Higher Level of Quality, Higher Level of Trust"; CAP badge; Physician Portal CTA; header phone | No value prop, no services, no trust/why-us content; no `<h1>` |
| **About Us** | Strong copy: **Laboratory** (Leica/Milestone equipment, first Leica Spectra Stainer in CO, Leica Bond Max IHC, validated stains) + **Dermatopathologists** (Dr. Hilary Sillik bio) + **Executive Team** (Sarolta K. Szabo, MD — Laboratory Director; Hilary Sillik, MD — Board Certified Dermatopathologist & Technical Supervisor) | Duplicate headshot; Szabo has no bio |
| **Our Services** | Heading + hero image + portal link only (~139 chars) | **No services listed** — needs client-provided copy (do NOT invent); CTA URL inconsistent |
| **Contact Lab** | **Real NAP** (below) + Contact Us form (CF7) | No hours; no specimen-submission/courier/logistics info |

**Verified NAP (captured from the live Contact page — replaces the placeholders in intake):**
- **Address:** 206 W County Line Road, Suite 245, Highlands Ranch, CO 80129, US
- **Phone:** 303.558.7090 · **Fax:** 303.997.2115 · **Email:** lab@coskinpath.com
- **Physician Portal (Home):** LigoLab LIS → `https://csp.ligolab.com:5001/LigoLabServer/connect/login`
- **Social:** Facebook `/CoSkinPath/` · LinkedIn `/company/colorado-skin-path`
- **NOT found on site (collect from client, never invent):** business hours, pricing, specimen-submission / courier / logistics details, enumerated services list, Dr. Szabo bio, correct Physician Portal destination.

**Brand tokens captured (computed via live DOM):**
- **Colors:** primary CTA `#f65b47` (coral pill, radius 100px); H1 `#63001b` (dark maroon); body text `#424242`; nav/links `#222222`; headings-on-light `#000000`; white `#ffffff`. Supplementary plum-family hex in stylesheet source (unconfirmed on a rendered element): `#741b47`, `#a64d79`, `#c17ba0`, `#7d1417`.
- **Type scale:** H1 Raleway 41/700 · H2 hero Raleway 30/700 (white on image) · H3 Raleway 28/800 · Body Raleway 16/500 (28.8 lh) · Nav/links Lato 12/700. Google Fonts: Lato + Raleway + Roboto.
- **Container:** no fixed max-width (full-bleed builder rows) — pick ~1200–1320px in the redesign.
- **Logo:** dark + white variants on file.

## 4. What the redesign should improve

1. **Unify the shell** — one consistent header (logo + nav + phone/CTA) and one footer (with full NAP + hours) across all pages. Kill the two-different-mastheads problem.
2. **Give Home a real story** — hero with a clear value proposition, then sections: what CSP does, CAP accreditation & quality, technology/lab capabilities (pull from the strong Laboratory copy), the dermatopathology team, and a clear dual path (referring physicians → Physician Portal; specimen submission / contact the lab).
3. **Build out Our Services** with real service content — **requires client input** (dermatopathology reads, IHC/special stains, turnaround, etc.). Do not fabricate.
4. **Elevate credibility** — foreground CAP accreditation, the Leica/Milestone technology story, and the dermatopathologists' credentials (Dr. Sillik's 5280 Top Doctor, MD Anderson/CU training) as trust signals.
5. **Modernize typography & hierarchy** — keep the maroon/Raleway/Lato brand DNA, fix the inconsistent heading structure (one clear `<h1>` per page), inconsistent alignment, illegible banner overlays, awkward line breaks, and the clashing coral CTA.
6. **Fix the team section** — distinct headshots, and a bio (or at least consistent treatment) for Dr. Szabo.
7. **Replatform off the abandoned stack** — modern maintained WordPress block theme (+ React benchmark), no KingComposer/Slider Revolution dependency, secure forms.
8. **Fix + unify the CTA** — one correct, consistent Physician Portal destination site-wide; add a real footer with NAP, hours, map/directions, fax for specimen paperwork, and clear "Contact the Lab" / portal actions.

## 5. Fidelity notes / gotchas

- Rebuild uses **only** manifest content, verbatim. Missing content (services, hours, Szabo bio, correct portal URL) must come from the client — **no invented copy or sections.**
- Sitemap is a homepage-only stub; the 4-page list came from nav crawl. Confirm with client there are no unlinked pages (e.g., privacy policy, careers).
- Design tokens WERE captured via live computed-style DOM evaluation (type scale + colors above). The broader plum palette values appear only in stylesheet source, not confirmed on a rendered element — verify visually during design.
- Home hero text lives in Slider Revolution config (not plain HTML) — noted so nothing is missed in the rebuild.
- Per-page verbatim detail: `assessment/extraction/pages/{home,about-us,our-services,contact-lab}.json`.

---

**Pipeline status:** Assessment complete. **HOLDING before design** — awaiting Dave's design brief. No design/build dispatched.
