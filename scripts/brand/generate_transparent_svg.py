#!/usr/bin/env python3
"""Generate transparent SVG wrappers from the untouched original MACLE JPEG.

The source RGB channels are copied verbatim. Only alpha is derived from the
distance to white; there is deliberately no un-matting or RGB correction.
The SVG files embed the resulting PNG so consumers only need the SVG assets.
"""
from __future__ import annotations

import base64
import io
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "apps/workbench/assets/brand/macle-logo.jpeg"
BRAND_DIR = SOURCE.parent

image = Image.open(SOURCE).convert("RGB")
pixels = image.load()
width, height = image.size
transparent = Image.new("RGBA", image.size)
output = transparent.load()

for y in range(height):
    for x in range(width):
        red, green, blue = pixels[x, y]
        alpha = 255 - min(red, green, blue)
        if alpha <= 12:
            alpha = 0
        output[x, y] = (red, green, blue, alpha)

buffer = io.BytesIO()
transparent.save(buffer, format="PNG", optimize=True)
png_data = base64.b64encode(buffer.getvalue()).decode("ascii")

assets = {
    "macle-logo.svg": ("55 90 1260 620", 1260, 620, "MACLE"),
    "macle-crystal-transparent.svg": ("55 125 520 520", 520, 520, "Cristal MACLE"),
    "macle-wordmark-transparent.svg": ("560 180 800 360", 800, 360, "MACLE"),
    "macle-icon-transparent.svg": ("55 125 520 520", 520, 520, "MACLE"),
}

for filename, (view_box, svg_width, svg_height, title) in assets.items():
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{svg_width}" height="{svg_height}" viewBox="{view_box}" role="img" aria-labelledby="title">
<title id="title">{title}</title>
<image href="data:image/png;base64,{png_data}" x="0" y="0" width="{width}" height="{height}"/>
</svg>
'''
    destination = BRAND_DIR / filename
    destination.write_text(svg, encoding="utf-8")
    print(f"Generated {destination} ({svg_width}x{svg_height}, embedded transparent PNG)")

