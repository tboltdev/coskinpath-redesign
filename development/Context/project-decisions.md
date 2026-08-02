# Project decisions — coskinpath

**Mode:** redesign / replatform — ACTIVE (design brief + Home/About copy received 2026-07-10; hold released, design stage dispatched)
**Target platform(s):** WordPress (React benchmark first, then WordPress — per fleet standard)
**Live URL:** https://www.coskinpath.com/
**Current platform:** WordPress (⚠️ NOT Divi) — KingComposer-style builder (abandoned) + Apus-family theme + Slider Revolution + Contact Form 7. Dated stack. *(An earlier HTML-source pass suggested WP 5.4-era core + a "noanet" theme path — unverified in the locked capture.)*
**LocalWP path:** <ASK — never assume; e.g. C:\Users\davec\Local Sites\coskinpath\app\public>
**Stitch project id:** n/a (HTML-first redesign is the default; Stitch off unless requested)
**Pages (confirmed on scrape — 4):** Home (/), About Us (/about-us/), Our Services (/our-services/), Contact Lab (/contact-lab/). sitemap.xml is a homepage-only stub; list confirmed via nav crawl.
**Redesign IA (from brief, superset):** Home · About (+ Meet the Team) · Services (hub: Dermatopathology, Histology & Special Stains, IHC & Multiplexing, Consultations/Second Opinions) · For Clinicians · For Patients · Contact · Physician Portal (persistent CTA → LigoLab). 301 old URLs to new.

## Business (verified from live scrape — 2026-07-08)
- **Name:** Colorado Skin Pathology
- **What:** Dermatologic skin pathology laboratory in Colorado
- **Address:** 206 W County Line Road, Suite 245, Highlands Ranch, CO 80129, US
- **Phone:** 303.558.7090 · **Fax:** 303.997.2115 · **Email:** lab@coskinpath.com
- **Physician Portal:** LigoLab LIS → https://csp.ligolab.com:5001/LigoLabServer/connect/login (Home CTA). Note: Our Services page links instead to http://www.coskinpath.com/my-account/ — inconsistent; confirm correct destination.
- **Social:** Facebook https://www.facebook.com/CoSkinPath/ · LinkedIn https://www.linkedin.com/company/colorado-skin-path
- **Accreditation:** CAP accredited (College of American Pathologists).
- **Team:** Sarolta K. Szabo, MD — Laboratory Director · Hilary Sillik, MD — Board Certified Dermatopathologist & Technical Supervisor (5280 Top Doctor; MD Anderson / CU trained). Full bios now in `content/about.md` (client-supplied).
- **NOT found on site (do NOT invent — collect from client):** business hours, pricing, specimen-submission/courier details, enumerated services list, courier/logistics.

## Brand tokens (computed from live DOM — see Context/brand-guidelines.md + manifest)
- Colors: H1 maroon `#63001b`; body `#424242`; nav/links `#222222`; primary CTA coral `#f65b47` (pill, radius 100px — clashes with brand plum, candidate to restyle); plum-family accents in CSS source `#741b47` / `#a64d79` / `#c17ba0` / `#7d1417`; white `#ffffff`.
- Fonts (Google): Raleway (headings, + computes to body at runtime), Lato (nav/links), Roboto (secondary).
- No fixed container width (full-bleed builder rows) — pick ~1200–1320px in redesign.

## Decisions
- Onboarded as a redesign; scaffolded in redesign mode — 2026-07-08.
- Phase B assessment run 2026-07-08 (devy-scraper): locked manifest + per-page JSON + 8 screenshots + brand-guidelines seeded.
- Build order (fleet standard): React benchmark first → WordPress block theme second, both off the same locked manifest + tokens.
- HTML-first restyle from the scraped manifest (no Stitch) — lower-hallucination default.
- **2026-07-10: Dave delivered the design brief (`coskinpath-redesign-prompt.md`) + finished Home & About copy (Google Docs → `content/home.md`, `content/about.md`). Hold released; devy-designer dispatched.**
- **Content source of truth for Home & About = the two client-supplied docs (verbatim), NOT the scraped copy.** Scrape manifest still governs brand facts (NAP, logo, colors, fonts, team credentials, equipment). No invented copy/sections — content-fidelity gate = these docs + manifest.
- Design brief benchmarks against Compass Dermatopathology (structure/conversion architecture) but differentiates on CoSkinPath's boutique/local/physician-close positioning. Aesthetic: clean, clinical, credible.
- Free stock photography allowed as PLACEHOLDER for lab/microscopy imagery (Dave's OK, 2026-07-10) until real media-library assets are supplied; real logo variants reused from scrape.
- First design increment = Home + About only (the two pages with finalized copy). Services / For Clinicians / For Patients / Contact held pending their content.

## Open items (need from Dave / client)
- ~~Design brief~~ ✅ RECEIVED 2026-07-10 (`coskinpath-redesign-prompt.md`).
- **LocalWP path** for the WordPress build target (needed before the WP build stage — not blocking design/React).
- **Content for remaining IA pages:** Services detail, For Clinicians (turnaround, requisition/supplies, courier), For Patients (explainer, billing/second-opinion), Contact form request-type options.
- **Client content still to confirm:** business hours, pricing/specimen-submission logistics, correct Physician Portal URL, any verifiable stat-band numbers (years serving, cases read, turnaround days — do NOT publish unverified).
- Confirm there are no unlinked pages (privacy policy, careers, etc.) beyond the 4 in nav.

## Gotchas / verified facts
- Review the **HTML renders / screenshots**, not any mockup, for fidelity.
- Redesign content fidelity: Home & About rebuild uses ONLY the client-supplied docs + manifest brand facts — no invented copy/sections.
- Header/nav is inconsistent between Home and About Us (two mastheads) → unify the shell in redesign.
- Heading hierarchy is inconsistent site-wide (missing/duplicate `<h1>`s) → fix in redesign.
- Verified address / phone / fax / email: filled above from the live Contact Lab page.
