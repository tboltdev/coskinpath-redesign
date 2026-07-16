# Site manifest — Colorado Skin Pathology (coskinpath.com)

**Captured:** 2026-07-08 · **Method:** Playwright browser render (navigate + computed-style DOM evaluate) per page. **Content = verbatim.**
This is the locked redesign source of truth. Content is captured, never regenerated. "Not found on site" = absent at capture.

## Platform (differs from intake)
- **WordPress**, no Divi markup found.
- Builder: **KingComposer-style** row/column classes.
- Login/Register/Lost-Password: an **Apus theme** modal widget present on every page.
- Slider: **Slider Revolution** on Home. Contact form: **Contact Form 7** on Contact Lab.
- Intake assumed WordPress + Divi; the real stack has no Divi.

## Pages (4 — confirmed via nav; sitemap.xml is a homepage-only stub)
| Nav label | URL | Title |
|---|---|---|
| Home | `/` | Colorado Skin Pathology – Dermatologic Skin Pathology Laboratory in Colorado |
| About us | `/about-us/` | About us – Colorado Skin Pathology |
| Our Services | `/our-services/` | Our Services – Colorado Skin Pathology |
| Contact / Contact Lab | `/contact-lab/` | Contact – Colorado Skin Pathology |

No meta descriptions on any page. Heading hierarchy is inconsistent site-wide (see Gotchas).

## Verbatim content

### Home
- Hero (Slider Revolution, rendered as `<p>`, no `<h1>` on page): **"Higher Level of Quality, Higher Level of Trust"**
- CTA: **Physician Portal** → `https://csp.ligolab.com:5001/LigoLabServer/connect/login` (LigoLab LIS)
- CAP certification badge image.

### About us
- Hero `<h2>`: "About Us". Page also has an `<h1>`: **"Laboratory"**.
- **Laboratory:** "High quality slides are produced using the latest equipment from Leica and Milestone. We were the first installation of the Leica Spectra Stainer in Colorado with precision agitation to ensure even reagent distribution. Our Leica Bond Max allows for precise and timely immunohistochemistry (IHC) staining as well as multi-plexing of antibody combinations. All special stains and IHC antibody staining has been validated and verified independently for exceptional quality."
- **Dermatopathologists:** "Dr. Hilary Sillik is a board-certified in dermatopathologist and pathologist. She completed her medical degree and anatomic and clinical pathology residency at the University of Colorado, followed by a surgical pathology fellowship at MD Anderson Cancer Center. She went on to pursue a dermatopathology fellowship at the University of Colorado, where she also began her academic career as a faculty member. For the past six years, Dr. Sillik has been an attending pathologist at Denver Health. Throughout her career she has been actively involved in teaching and research. She was recently named as one of the 5280 Top Doctors for pathology."
- **Executive Team:** Sarolta K. Szabo, MD — Laboratory Director · Hilary Sillik, MD — Board Certified Dermatopathologist & Technical Supervisor
- Images: Web-Image-13 (hero bg), Lab_Stainer_2019, SS_2019_A, HSillik-headshot (x2 sizes).

### Our Services
- Hero `<h2>`: "Our Services" over a background image (SOX-scaled.jpg). No `<h1>`.
- **Confirmed thin page:** total visible body text ≈139 characters — just the heading, hero image, and a Physician Portal link. No enumerated services in the rendered HTML.
- **Note:** this page's Physician Portal link points to `http://www.coskinpath.com/my-account/`, NOT the LigoLab LIS URL used on Home — a site inconsistency, preserved verbatim.

### Contact Lab
- Hero `<h2>`: "Contact Us". No `<h1>`.
- **Address:** 206 W County Line Road, Suite 245, Highlands Ranch, CO 80129, US
- **Phone:** 303.558.7090 · **Fax:** 303.997.2115 · **Email:** lab@coskinpath.com
- **Hours / pricing / specimen-submission / courier info: not found on site.**
- **Contact form** ("Contact Us", Contact Form 7): Your Name (required), Your Email (required), Your Message, "Are you human? (required)" math captcha (e.g. "0 plus 8 =").

## Global
- Nav: Home · About us · Our Services · Contact
- Logos: `CoSkinPath-Logo.png` (dark), `CoSkinPath-Logo-White.png`
- Social: [Facebook](https://www.facebook.com/CoSkinPath/) · [LinkedIn](https://www.linkedin.com/company/colorado-skin-path)
- Footer: "Colorado Skin Pathology © 2026 All Rights Reserved."
- Site-wide Login/Register/Lost-Password modal (Apus theme widget) on every page.

## Design tokens (computed via live DOM getComputedStyle)

| Role | Font | Size | Weight | Line-height | Color |
|---|---|---|---|---|---|
| Body | Raleway | 16px | 500 | 28.8px | `#424242` |
| H1 | Raleway | 41px | 700 | 61.5px | `#63001b` |
| H2 (hero, on image) | Raleway | 30px | 700 | 45px | `#ffffff` |
| H2 (Contact Us, on light bg) | Raleway | 34px | 800 | 51px | `#000000` |
| H3 | Raleway | 28px | 800 | 42px | `#000000` |
| Nav link | Lato | 12px | 700 | 28px | `#222222` |
| Body link | Lato | 12px | 700 | 28px | `#222222` |
| Button (primary) | Raleway | 12px | 700 | — | text `#ffffff` on bg `#f65b47`, radius 100px (pill), padding 8px 15px |

- **Color hex palette:** button/CTA `#f65b47` (coral/red, pill shape); H1 `#63001b` (dark red/maroon); body text `#424242`; nav/links `#222222`; headings-on-light `#000000`; white `#ffffff`. Supplementary plum-family hex values seen in declared stylesheet source (not confirmed on a live-rendered element this pass): `#741b47`, `#a64d79`, `#c17ba0`, `#7d1417`.
- **Fonts (Google):** `family=Lato:300,400,400i,700,900|Raleway:600,700,800,900|Roboto:400,700`. Body computes to Raleway at runtime; nav/links compute to Lato — verify final mapping visually against screenshots during redesign.
- **Container max-width:** 100% on sampled elements — no fixed container found (full-bleed builder rows). Recommend picking ~1200–1320px for the redesign.

## Gotchas
- Platform ≠ Divi (see above); confirm real stack before build.
- Heading hierarchy is inconsistent across pages (Home has no `<h1>`; About Us has both a hero `<h2>` and an `<h1>`; Our Services/Contact Lab have no `<h1>`, only hero `<h2>`s). Fix in redesign.
- Sitemap unusable (stub); page list from nav (4 pages, matches intake).
- Our Services page is nearly empty of copy — confirmed via full body-text capture (~139 chars).
- **Physician Portal CTA is inconsistent:** Home → real LigoLab LIS login; Our Services → different, likely-stale `/my-account/` URL. Confirm correct destination with client.
- **NAP hours, pricing, specimen-submission/courier details: not found on site.**
- Per-page verbatim detail JSON (headings, paragraphs, links, forms, images, computed tokens) lives at `assessment/extraction/pages/{home,about-us,our-services,contact-lab}.json`.
