#!/usr/bin/env python3
"""Rasterise the CoSkinPath favicon from public/favicon.svg's geometry.

Browsers that support SVG favicons use favicon.svg directly; this only exists to
produce the raster fallbacks (Safari, older Edge, and the apple-touch-icon, which
iOS will not take as SVG).

The polygons below are traced from public/assets/CoSkinPath-Logo.png and MUST stay
in sync with favicon.svg -- if you change one, change the other. Run:

    python3 scripts/make-favicon.py
"""
from PIL import Image, ImageDraw

# Three identical parallelograms: 45 wide, 100 tall, slanting 58 right over their
# height, stepping down-right by (21.5, 63). Mark is 146 x 226 units.
MARK_W, MARK_H = 146, 226
SHAPES = [
    ((0x74, 0x1B, 0x47), [(58, 0), (103, 0), (45, 100), (0, 100)]),          # wine
    ((0xA6, 0x4D, 0x79), [(79.5, 63), (124.5, 63), (66.5, 163), (21.5, 163)]),  # mauve
    ((0xC1, 0x7B, 0xA0), [(101, 126), (146, 126), (88, 226), (43, 226)]),    # blush
]

SS = 8  # supersample factor; PIL's polygon fill has no antialiasing of its own


def render(size, pad_ratio, background=None):
    """Draw the mark centred in a `size` square, scaled to fill 1-2*pad_ratio of it."""
    px = size * SS
    img = Image.new("RGBA", (px, px), (*background, 255) if background else (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    inner = px * (1 - 2 * pad_ratio)
    scale = inner / MARK_H              # height-constrained: the mark is taller than wide
    tx = (px - MARK_W * scale) / 2
    ty = (px - MARK_H * scale) / 2

    for colour, poly in SHAPES:
        draw.polygon([(tx + x * scale, ty + y * scale) for x, y in poly], fill=(*colour, 255))

    return img.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    import os
    out = os.path.join(os.path.dirname(__file__), "..", "public")

    # Standard favicons: transparent, minimal padding so the bars survive 16px.
    # 48 is not written standalone -- it only exists inside the .ico below.
    for s in (16, 32):
        render(s, 0.03).save(os.path.join(out, f"favicon-{s}.png"))

    # Multi-resolution .ico for legacy browsers and Windows pinned sites.
    render(48, 0.03).save(
        os.path.join(out, "favicon.ico"),
        sizes=[(16, 16), (32, 32), (48, 48)],
    )

    # iOS home-screen icon: must be opaque (iOS composites transparency on black)
    # and needs generous padding because the OS applies its own rounded mask.
    render(180, 0.16, background=(0xFF, 0xFF, 0xFF)).save(
        os.path.join(out, "apple-touch-icon.png")
    )

    print("wrote favicon-16/32/48.png, favicon.ico, apple-touch-icon.png")
