# Website Redesign Prompt — Colorado Skin Pathology (coskinpath.com)

**Use:** Paste this into your build/design tool (Claude, Claude Code, Elementor AI, or a designer brief). It instructs the executor to preserve existing brand equity while rebuilding the site into a modern, conversion-focused, multi-audience dermatopathology marketing site benchmarked against the category leader.

---

## 1. Your Role & Objective

You are redesigning the website for **Colorado Skin Pathology** (coskinpath.com), an independent, CAP-accredited dermatopathology laboratory located just south of Denver in Highlands Ranch, CO. The lab serves referring physicians and dermatology practices with high-quality slides, special stains, IHC, and diagnostic reporting.

The current site is a dated, four-page WordPress brochure (built on Slider Revolution) with thin content and an empty Services page. Your objective is to rebuild it into a **modern, credible, conversion-focused site** that (a) preserves the existing brand identity, (b) closes the competitive gap against larger dermpath labs, and (c) clearly serves two audiences: **referring clinicians** and **patients**.

Do **not** invent a new brand. Extract and carry forward the real one, then elevate it.

---

## 2. MANDATORY FIRST STEP — Extract the Existing Brand Assets

Before designing anything, pull the real brand elements directly from the live site and its media library. Do not guess or approximate. Capture and document all of the following:

**Color palette**
- Inspect the live site's CSS (`:root` variables, computed styles) and logo files to extract exact **HEX values** for primary, secondary, accent, background, and text colors.
- Document the full palette as a design-token table (name, HEX, usage). Preserve the existing brand colors as the foundation; you may extend the palette with tints/shades and one supporting accent for CTAs if needed for contrast/accessibility.

**Typography**
- Identify the exact **font families, weights, and sizes** currently used for headings, body, and UI, from the site's CSS / font declarations.
- Reproduce the heading + body pairing faithfully. If a font is a poor web performer or licensing risk, propose the closest high-quality equivalent and flag it — don't silently swap.

**Logo & icon**
- Retrieve every logo variant from the media library and reuse them:
  - Full-color logo — `CoSkinPath-Logo.png`
  - White/reversed logo (for dark footers/headers) — `CoSkinPath-Logo-White.png`
  - Favicon / app icon — `cropped-CoSkinPath-Logo-icon-2` (270×270)
- Rebuild the header/footer around these. If any variant is low-resolution, request or recreate a crisp SVG version at the same proportions and colors.

**Imagery**
- Pull existing usable photography from the media library and reuse the strongest assets:
  - Lab equipment shot — `Lab_Stainer_2019` (Leica Spectra Stainer)
  - Team headshots — Dr. Hilary Sillik, Sarolta K. Szabo, MD
- Flag low-quality or dated images for replacement. Source or recommend new high-resolution imagery in the same visual register: real lab/microscopy/histology photography, clean and clinical, not generic stock. Maintain a consistent color grade across all photos.

**Trust marks & badges**
- Preserve and prominently display the **CAP accreditation badge** (`CAP_Cert_Large`). Add **CLIA** certification language if applicable.

**Deliverable for this step:** a short brand-asset appendix (palette tokens, type scale, logo inventory with file paths, image inventory) so the redesign is provably built on the real brand, not a lookalike.

---

## 3. Current Site — Audit Summary (what you're replacing)

**Structure:** Home · About Us · Our Services · Contact — that's it. Services page is effectively empty. No content depth, no patient path, no clear conversion architecture.

**Assets & facts to carry forward (do not lose these):**
- **Tagline:** "Higher Level of Quality, Higher Level of Trust"
- **Positioning:** "A premier dermatopathology laboratory, located just south of Denver, servicing physicians and medical practices."
- **NAP:**
  - Address: 206 W County Line Road, Suite 245, Highlands Ranch, CO 80129, US
  - Phone: 303.558.7090 · Fax: 303.997.2115 · Email: lab@coskinpath.com
- **Physician Portal:** LigoLab LIS login (`csp.ligolab.com`) — keep as a prominent header CTA.
- **Lab capabilities:** First installation of the **Leica Spectra Stainer** in Colorado (precision agitation, even reagent distribution); **Leica Bond Max** for precise IHC staining and antibody multiplexing; **Milestone** equipment; all special stains and IHC independently validated and verified.
- **Team:**
  - **Dr. Hilary Sillik** — board-certified dermatopathologist & pathologist; MD + AP/CP residency at University of Colorado; surgical pathology fellowship at MD Anderson; dermatopathology fellowship at University of Colorado; ~6 years attending at Denver Health; named a 5280 Top Doctor for pathology.
  - **Sarolta K. Szabo, MD** — Laboratory Director.
  - Dr. Sillik also serves as Technical Supervisor.
- **Social:** Facebook (`/CoSkinPath/`), LinkedIn (`/company/colorado-skin-path`).

**Weaknesses to fix:** no patient-facing path, no service detail, no requisition/supplies workflow, no turnaround-time messaging, no stat/credibility band, dated visual system, weak SEO/AEO footprint, thin internal linking.

---

## 4. Competitive Benchmark — Compass Dermatopathology (compassdermatopathology.com)

The strongest directly comparable competitor is **Compass Dermatopathology**, an independent, physician-owned dermpath lab with a modern, marketing-led site. Match or beat the following patterns they execute well:

**What Compass does that CoSkinPath currently lacks:**
- **Emotional, patient-centered hero line** ("We understand that behind every test is a patient waiting for their results.") paired with an autoplay lab/microscopy video background.
- **Dual-audience CTAs** in the hero: *For Clinicians* / *For Patients* — two distinct journeys.
- **Feature quadrant** under the hero: Fast Turnaround · Accurate Diagnoses · Nationwide/Regional Reach · Board-Certified.
- **Animated stat band** for instant credibility (e.g., cases diagnosed, years of combined experience).
- **Mission section** with scannable principle bullets.
- **Values row** (Focus / Approach / Commitment / Promise).
- **Founder / lead dermatopathologist spotlight** with credentials, lectures, and publications.
- **"Why Choose Us" trust list** (CAP + CLIA accredited, board-certified staff, rapid turnaround, licensed coverage).
- **Full team grid** with professional headshots and bio links.
- **Deep service pages:** Histology, Molecular Testing, Digital Pathology, Consultations.
- **Clinician tools:** Supplies/Requisition request. **Patient tools:** Make a Payment, second-opinion path.
- **Sticky phone CTA**, contact modal with a **request-type dropdown** (General / Billing / Practice needing lab services / Patient second opinion), newsletter signup, cookie consent, and a published **accessibility statement**.

**How to differentiate (don't just clone):** Lean into CoSkinPath's genuine advantages — **Colorado-local, boutique, physician-close service** (personal access to the dermatopathologist), first-in-Colorado Leica Spectra Stainer, and Denver-area presence. Where Compass is "nationwide and large," CoSkinPath is "local, precise, and personally accountable." Make that contrast a core message.

---

## 5. Strategic Goals for the Redesign

1. **Serve two audiences clearly** — referring clinicians (primary revenue) and patients (trust + second opinions) — with distinct paths from the hero down.
2. **Establish immediate credibility** — CAP/CLIA badges, board certifications, stat band, real lab imagery, named dermatopathologist.
3. **Drive the primary conversions** — Physician Portal login, "Become a Client / Request Supplies," and Contact.
4. **Own local + specialty search (SEO/AEO/GEO)** — Denver / Highlands Ranch / Colorado dermatopathology; structure content so it's citable by AI answer engines.
5. **Modernize the visual system** — clean, clinical, trustworthy; off the Slider Revolution stack onto a maintainable page builder.

---

## 6. Information Architecture (proposed sitemap)

- **Home**
- **About** — lab story, quality philosophy, accreditations, equipment/technology
  - Meet the Team (dermatopathologist + executive/lab leadership bios)
- **Services** (rebuild the empty page into a real hub)
  - Dermatopathology & Diagnostic Reporting
  - Histology & Special Stains
  - Immunohistochemistry (IHC) & Multiplexing
  - Consultations / Second Opinions
  - *(Add Molecular / Digital Pathology only if the lab offers them — do not fabricate services.)*
- **For Clinicians** — why partner, turnaround times, requisition & supplies request, Physician Portal, courier/logistics
- **For Patients** — what dermatopathology is, what to expect, billing/payment, second-opinion path
- **Contact** — NAP, map, hours, request-type contact form
- **Physician Portal** (persistent header CTA → LigoLab)

Keep the URL structure clean and preserve/redirect existing URLs (`/about-us/`, `/our-services/`, `/contact-lab/`) with 301s to avoid SEO loss.

---

## 7. Homepage Section Blueprint

1. **Header (sticky):** logo, primary nav, phone `303.558.7090` (click-to-call), and a high-contrast **Physician Portal** button.
2. **Hero:** brand-consistent lab/microscopy imagery or subtle video; headline built from the real tagline ("Higher Level of Quality, Higher Level of Trust") plus a patient-aware supporting line; dual CTAs — **For Clinicians** / **For Patients**.
3. **Feature quadrant:** Rapid Turnaround · Accurate Diagnoses · Colorado-Based & Personally Accountable · Board-Certified Dermatopathologist.
4. **Credibility stat band:** animated counters (e.g., years serving Colorado practices, cases read, turnaround time in days) — use only true, verifiable numbers.
5. **About preview:** boutique/local positioning + link to full About; CAP/CLIA badges.
6. **Technology & quality:** Leica Spectra Stainer (first in Colorado), Leica Bond Max IHC, validated special stains/IHC — with the real lab equipment photo.
7. **Meet your dermatopathologist:** Dr. Hilary Sillik spotlight (credentials, 5280 Top Doctor, personal-access message) + link to team.
8. **Why partner with us:** bulleted trust list contrasting boutique/local service vs. large national labs.
9. **Dual CTA block:** clinicians → Request Supplies / Become a Client; patients → Contact / Second Opinion.
10. **Footer:** white logo, NAP, hours, social (Facebook, LinkedIn), Physician Portal, quick links, accessibility statement, copyright.

---

## 8. Design System Direction

- **Aesthetic:** clean, clinical, precise, trustworthy — generous whitespace, strong typographic hierarchy, restrained use of the brand accent for CTAs and highlights.
- **Color:** built on the extracted brand palette (Section 2). Ensure all text/background pairs meet **WCAG AA** contrast.
- **Typography:** the extracted brand fonts, on a clear modular type scale (distinct display, heading, body, and caption sizes).
- **Components:** reusable cards (service, team, feature), stat counters, badge row, CTA banners, accordion for FAQs, sticky click-to-call.
- **Imagery treatment:** consistent color grade; real microscopy/lab/histology photography; no cartoonish or mismatched stock.
- **Motion:** subtle, professional (fade/slide on scroll, counter animations) — nothing gimmicky.
- **Fully responsive**, mobile-first, with fast-loading optimized assets (compress/serve WebP, lazy-load below the fold).

---

## 9. Technical / Build Requirements

- **Platform:** WordPress, rebuilt in **Elementor** using Flexbox/Grid Containers (retire Slider Revolution as the layout engine). Clean, DRY, template-based structure with reusable global widgets and global colors/fonts mapped to the extracted brand tokens.
- **Preserve integrations:** LigoLab Physician Portal link; existing contact form (rebuild with a request-type dropdown à la the competitor); Google Map embed for the Highlands Ranch address.
- **Performance:** target strong Core Web Vitals (LCP, CLS, INP) — optimize images, minimize render-blocking, lazy-load, and defer non-critical scripts.
- **Accessibility:** WCAG 2.1 AA — semantic headings, alt text on all images, keyboard-navigable menus/modals, visible focus states, and a published accessibility statement.
- **Redirects:** 301 old URLs to their new equivalents.

---

## 10. SEO / AEO / GEO Requirements

- **Local SEO:** optimize for "dermatopathology lab Denver / Highlands Ranch / Colorado," "skin pathology Colorado," "IHC staining lab Colorado," and referring-physician intent queries. Consistent NAP sitewide; embedded map; localized page copy.
- **Structured data (JSON-LD):** `MedicalBusiness`/`MedicalOrganization` (or `Diagnostic­Lab`), `LocalBusiness` with full NAP + geo + hours, `Physician`/`Person` schema for team members with credentials, `BreadcrumbList`, and `FAQPage` on relevant pages. Use `@graph` with `@id` cross-linking.
- **AEO/citability:** write clear, self-contained answer blocks (what dermatopathology is, turnaround times, how to become a client, how patients get a second opinion) so AI answer engines can extract and cite them. Add `speakable` markup where appropriate.
- **Content depth:** expand the currently thin pages into substantive, keyword-relevant content; add an FAQ; strong internal linking between services, team, and audience pages.
- **Metadata:** unique, optimized title tags and meta descriptions per page.

---

## 11. Content to Preserve vs. Create

**Preserve (verbatim facts):** tagline, positioning statement, full NAP, Physician Portal, all equipment/technology detail, both team bios and credentials, CAP accreditation, social links.

**Create (write new, on-brand copy):** patient-facing explainer content, per-service descriptions, clinician onboarding / "become a client" copy, turnaround-time messaging, "why choose us" trust list, FAQ, and any stat-band numbers (**only if verifiable — confirm with the lab before publishing**).

**Do not fabricate:** services the lab doesn't offer, certifications it doesn't hold, or statistics that can't be verified.

---

## 12. Deliverable

Produce a redesigned, responsive WordPress/Elementor site (or high-fidelity mockups + build spec, depending on phase) that:
- is built on the **extracted** CoSkinPath brand (palette, fonts, logo, imagery — documented in the brand appendix),
- matches or exceeds the competitive benchmark's structure and conversion architecture,
- clearly serves clinicians and patients,
- and meets the performance, accessibility, and SEO/AEO requirements above.

Include the **brand-asset appendix** from Section 2 as proof the redesign preserves brand equity.
