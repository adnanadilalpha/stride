#!/usr/bin/env python3
"""Generate color-variant shoe PNGs from base product images."""

from __future__ import annotations

import os
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "images" / "products"

# prefix, base color slug (empty = default files), variants to generate
PRODUCTS = [
    ("x1", "", [("#C6FF00", "blueprint"), ("#D9D9D9", "chalk")]),
    ("flow", "", [("#555555", "steel")]),
    ("ridge", "", [("#C6FF00", "hazard")]),
    ("lite", "", [("#C6FF00", "blueprint")]),
]

COLORS = {
    "blueprint": "#C6FF00",
    "chalk": "#D9D9D9",
    "steel": "#555555",
    "hazard": "#C6FF00",
}


def hex_to_rgb(hex_color: str) -> tuple[float, float, float]:
    h = hex_color.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def recolor_shoe(src: Path, dst: Path, target_hex: str, strength: float = 0.62) -> None:
    img = Image.open(src).convert("RGBA")
    data = np.array(img, dtype=np.float32)
    r, g, b, a = data[..., 0], data[..., 1], data[..., 2], data[..., 3]

    tr, tg, tb = hex_to_rgb(target_hex)
    luminance = 0.299 * r + 0.587 * g + 0.114 * b

    # Tint upper/mid shoe body; preserve dark outsole and bright highlights
    mask = (a > 24) & (luminance > 40) & (luminance < 235)

    tint_r = np.clip(luminance * (tr / 180), 0, 255)
    tint_g = np.clip(luminance * (tg / 180), 0, 255)
    tint_b = np.clip(luminance * (tb / 180), 0, 255)

    blend = strength * (0.35 + 0.65 * (luminance / 255))

    data[..., 0] = np.where(mask, r * (1 - blend) + tint_r * blend, r)
    data[..., 1] = np.where(mask, g * (1 - blend) + tint_g * blend, g)
    data[..., 2] = np.where(mask, b * (1 - blend) + tint_b * blend, b)

    out = Image.fromarray(np.clip(data, 0, 255).astype(np.uint8), "RGBA")
    dst.parent.mkdir(parents=True, exist_ok=True)
    out.save(dst, optimize=True)
    print(f"  wrote {dst.relative_to(ROOT)}")


def main() -> None:
    for prefix, _base_slug, variants in PRODUCTS:
        for view in ("front", "side"):
            base_name = f"{prefix}-{view}.png"
            base_path = OUT_DIR / base_name
            if not base_path.exists():
                print(f"skip missing {base_name}")
                continue

            for target_hex, slug in variants:
                out_name = f"{prefix}-{slug}-{view}.png"
                recolor_shoe(base_path, OUT_DIR / out_name, target_hex)


if __name__ == "__main__":
    main()
