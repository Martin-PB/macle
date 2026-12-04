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
def visible_crop(bounds, padding=4):
    region = result.crop(bounds)
    alpha = region.getchannel("A")
    mask = alpha.point(lambda value: 255 if value > 16 else 0)
    box = mask.getbbox()
    if box is None:
        raise RuntimeError(f"No visible artwork found in crop {bounds}")
    left, top, right, bottom = box
    left = max(0, left - padding)
    top = max(0, top - padding)
    right = min(region.width, right + padding)
    bottom = min(region.height, bottom + padding)
    return region.crop((left, top, right, bottom))

brand_dir = DESTINATION.parent
crystal_crop = visible_crop((0, 0, 620, height))
wordmark_crop = visible_crop((500, 0, width, height))
for filename, cropped in [
    ("macle-crystal-transparent.png", crystal_crop),
    ("macle-wordmark-transparent.png", wordmark_crop),
    ("macle-icon-transparent.png", crystal_crop),
]:
    cropped.save(brand_dir / filename, format="PNG", optimize=True)
    print(f"Generated {brand_dir / filename}: {cropped.width}x{cropped.height}")

print(f"Generated {DESTINATION} from {SOURCE}: {width}x{height}")
