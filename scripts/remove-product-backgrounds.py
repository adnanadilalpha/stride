#!/usr/bin/env python3
"""Remove backgrounds from all product PNGs using rembg."""

from __future__ import annotations

import io
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
PRODUCTS = ROOT / "public" / "images" / "products"
MODEL = "isnet-general-use"


def strip_background(src: Path, session) -> None:
    raw = src.read_bytes()
    out = remove(raw, session=session)
    img = Image.open(io.BytesIO(out)).convert("RGBA")
    img.save(src, optimize=True)
    print(f"  processed {src.name} ({img.size[0]}x{img.size[1]})")


def fix_broken_angles() -> None:
    """x1-angle-5 is corrupted — rebuild from a mirrored sibling frame."""
    broken = PRODUCTS / "x1-angle-5.png"
    source = PRODUCTS / "x1-angle-3.png"
    if source.exists():
        img = Image.open(source).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        img.save(broken, optimize=True)
        print("  rebuilt x1-angle-5.png from x1-angle-3.png (mirrored)")


def main() -> None:
    fix_broken_angles()
    session = new_session(MODEL)
    files = sorted(PRODUCTS.glob("*.png"))
    print(f"Removing backgrounds from {len(files)} images...")
    for path in files:
        strip_background(path, session)
    print("Done.")


if __name__ == "__main__":
    main()
