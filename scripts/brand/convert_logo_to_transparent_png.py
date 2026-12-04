#!/usr/bin/env python3
"""Convert the original MACLE JPEG artwork to a true transparent PNG.

The JPEG is treated as the original source. White is removed by un-matting
against white, rather than thresholding the artwork into a jagged binary mask.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "apps/workbench/assets/brand/macle-logo.jpeg"
DESTINATION = ROOT / "apps/workbench/assets/brand/macle-logo-transparent.png"

image = Image.open(SOURCE).convert("RGB")
pixels = image.load()
width, height = image.size
result = Image.new("RGBA", image.size)
output = result.load()

for y in range(height):
    for x in range(width):
        red, green, blue = pixels[x, y]
        alpha = 255 - min(red, green, blue)
        if alpha <= 10:
            output[x, y] = (0, 0, 0, 0)
            continue
        # Remove the white matte from anti-aliased pixels without hard edges.
        matte = 255 - alpha
        output[x, y] = (
            min(255, max(0, round((red - matte) * 255 / alpha))),
            min(255, max(0, round((green - matte) * 255 / alpha))),
            min(255, max(0, round((blue - matte) * 255 / alpha))),
            alpha,
        )

result.save(DESTINATION, format="PNG", optimize=True)

# Produce independent cropped PNG assets. These are loaded directly by HTML,
# so browsers never need to resolve external resources from inside an SVG.
brand_dir = DESTINATION.parent
crops = {
    "macle-crystal-transparent.png": (55, 125, 575, 645),
    "macle-wordmark-transparent.png": (560, 180, 1360, 540),
    "macle-icon-transparent.png": (55, 125, 575, 645),
}
for filename, bounds in crops.items():
    cropped = result.crop(bounds)
    cropped.save(brand_dir / filename, format="PNG", optimize=True)
    print(f"Generated {brand_dir / filename}: {cropped.width}x{cropped.height}")

print(f"Generated {DESTINATION} from {SOURCE}: {width}x{height}")
