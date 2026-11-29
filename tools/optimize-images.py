#!/usr/bin/env python3
"""Swap a downloaded photo (e.g. from Pexels) into a placeholder slot.

Usage:
    python3 tools/optimize-images.py ~/Downloads/pexels-photo-123.jpg hvac-technician-outdoor-unit.webp

The source is centre-cropped to the slot's existing aspect ratio, resized to the
slot's existing width/height (so the HTML width/height attributes stay correct),
and saved as compressed WebP into public/images/. Requires Pillow (pip install Pillow).
Remember to update IMAGE-SOURCES.md and the image's alt text afterwards.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "public" / "images"


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, slot = Path(sys.argv[1]), IMG / sys.argv[2]
    if not slot.exists():
        sys.exit(f"Unknown slot: {slot.name}. See IMAGE-SOURCES.md for slot names.")
    with Image.open(slot) as ph:
        size = ph.size
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im = ImageOps.fit(im, size, Image.LANCZOS, centering=(0.5, 0.5))
        im.save(slot, "WEBP", quality=78, method=6)
    print(f"Saved {slot.relative_to(ROOT)} at {size[0]}x{size[1]} ({slot.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
