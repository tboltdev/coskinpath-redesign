# Colorado Skin Pathology — Site Color Codes

Extracted from the saved HTML/CSS of:
- About Us page
- Homepage

## Full Color Reference

| Color | Hex Code | Swatch Description | Used For |
|---|---|---|---|
| 🍷 | `#741b47` | Deep wine/maroon — **main brand color** | Active carousel dot borders/backgrounds, `.btn-theme` buttons, phone icon in header, hover states on nav links & post grids, price highlights, "call to action" / newsletter / search button backgrounds, page-loader spinner border |
| 🌸 | `#a64d79` | Muted mauve/plum (lighter tint of brand color) | Contact form background (inputs/select on `.section-contact`), gradient base/fallback on `.kc-css-702151 a` button |
| 🎀 | `#c17ba0` | Soft pink-mauve | Second stop in gradient on `.kc-css-702151 a` button: `linear-gradient(#a64d79, #c17ba0)` |
| 🧱 | `#7d1417` | Dark brick red | Hover text color for `.kc-css-702151 a:hover` (gradient button hover state) |
| 🍇 | `#63001b` | Very dark maroon | `h1` heading text color |
| ⚫ | `#424242` | Dark gray | Tab navigation text (`.kc_wrapper > ul.ui-tabs-nav > li > a`) |
| ⚫ | `#212121` | Near-black gray | General body/paragraph text |
| ⚪ | `#ffffff` | White | Text on `.kc-css-883837` (44px heading), `.kc-css-702151 a` button text (default state) |
| ⚫ | `#000000` | Pure black | Text color on `.kc-css-367927` and `.kc-css-437471` text blocks |
| 🖤 | `#0a0000` | Almost-black maroon | Background color of the breadcrumb section (`#apus-breadscrumb`) |

## Button Colors (Specific Breakdown)

### Standard Theme Buttons
Applies to: `.btn-theme`, call-to-action button, newsletter button, search button
- Background: `#741b47`
- Border: `#741b47`

### Gradient Button
Applies to: `.kc-css-702151 a` (page-builder button, likely homepage)
- Background: gradient `#a64d79` → `#c17ba0`
- Text (default): `#ffffff`
- Text (hover): `#7d1417`

## Notes for Brand Matching
- Core brand color is `#741b47` (wine) — verify against logo/letterhead.
- `#a64d79` and `#c17ba0` are tints of the wine tone, used specifically in the contact form and gradient button — confirm these are intentional vs. leftover theme defaults.
- `#63001b` and `#7d1417` are darker/redder variants — confirm these are deliberate choices rather than unused theme defaults.
