#!/usr/bin/env python3
"""Re-process product PNGs: rembg + remove light/dark fringe halos."""

from __future__ import annotations

import io
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[1]
PRODUCTS = ROOT / "public" / "images" / "products"
MODEL = "isnet-general-use"

# Base files used to regenerate color variants after cleaning
BASE_PREFIXES = ["x1", "flow", "ridge", "lite"]
VARIANTS = [
    ("x1", [("#C6FF00", "blueprint"), ("#D9D9D9", "chalk")]),
    ("flow", [("#555555", "steel")]),
    ("ridge", [("#C6FF00", "hazard")]),
    ("lite", [("#D9D9D9", "chalk"), ("#C6FF00", "blueprint")]),
]


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    h = hex_color.lstrip("#")
    return int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)


def recolor_shoe(src: Path, dst: Path, target_hex: str, strength: float = 0.62) -> None:
    img = Image.open(src).convert("RGBA")
    data = np.array(img, dtype=np.float32)
    r, g, b, a = data[..., 0], data[..., 1], data[..., 2], data[..., 3]
    tr, tg, tb = hex_to_rgb(target_hex)
    luminance = 0.299 * r + 0.587 * g + 0.114 * b
    mask = (a > 24) & (luminance > 40) & (luminance < 235)
    tint_r = np.clip(luminance * (tr / 180), 0, 255)
    tint_g = np.clip(luminance * (tg / 180), 0, 255)
    tint_b = np.clip(luminance * (tb / 180), 0, 255)
    blend = strength * (0.35 + 0.65 * (luminance / 255))
    data[..., 0] = np.where(mask, r * (1 - blend) + tint_r * blend, r)
    data[..., 1] = np.where(mask, g * (1 - blend) + tint_g * blend, g)
    data[..., 2] = np.where(mask, b * (1 - blend) + tint_b * blend, b)
    Image.fromarray(np.clip(data, 0, 255).astype(np.uint8), "RGBA").save(dst, optimize=True)


def is_removable(r: int, g: int, b: int, a: int) -> bool:
    if a < 25:
        return True
    lum = (int(r) + int(g) + int(b)) / 3
    sat = max(r, g, b) - min(r, g, b)
    if lum < 65 and sat < 50:
        return True
    if lum > 210 and sat < 35:
        return True
    return False


def strip_box_background(img: Image.Image) -> Image.Image:
    data = np.array(img.convert("RGBA"), dtype=np.uint8)
    h, w = data.shape[:2]
    remove = np.zeros((h, w), dtype=bool)
    queue: deque[tuple[int, int]] = deque()

    for y in range(h):
        for x in range(w):
            if data[y, x, 3] < 25:
                remove[y, x] = True
                queue.append((y, x))

    for x in range(w):
        for y in (0, h - 1):
            if is_removable(*data[y, x]) and not remove[y, x]:
                remove[y, x] = True
                queue.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if is_removable(*data[y, x]) and not remove[y, x]:
                remove[y, x] = True
                queue.append((y, x))

    while queue:
        y, x = queue.popleft()
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < h and 0 <= nx < w and not remove[ny, nx]:
                if is_removable(*data[ny, nx]):
                    remove[ny, nx] = True
                    queue.append((ny, nx))

    data[remove] = [0, 0, 0, 0]
    return Image.fromarray(data, "RGBA")


def clean_fringe(img: Image.Image) -> Image.Image:
    data = np.array(img.convert("RGBA"), dtype=np.uint8)
    r, g, b, a = data[..., 0], data[..., 1], data[..., 2], data[..., 3]
    lum = 0.299 * r.astype(np.float32) + 0.587 * g + 0.114 * b
    sat = np.maximum.reduce([r, g, b], axis=0) - np.minimum.reduce([r, g, b], axis=0)

    remove_mask = np.zeros(a.shape, dtype=bool)

    # White / light gray background remnants
    remove_mask |= (a > 0) & (r > 228) & (g > 228) & (b > 228)
    remove_mask |= (a > 0) & (sat < 18) & (lum > 195)

    # Dark box halos (common rembg artifact)
    remove_mask |= (a > 0) & (lum < 22) & (sat < 25)

    data[remove_mask] = [0, 0, 0, 0]

    # Soften semi-opaque edge pixels
    edge = (a > 0) & (a < 245)
    data[edge, 3] = np.minimum(data[edge, 3], 220)

    return strip_box_background(Image.fromarray(data, "RGBA"))


def strip_and_clean(src: Path, session) -> None:
    raw = src.read_bytes()
    out = remove(raw, session=session)
    img = strip_box_background(clean_fringe(Image.open(io.BytesIO(out))))
    img.save(src, optimize=True)


def rebuild_angle_5() -> None:
    src = PRODUCTS / "x1-angle-3.png"
    dst = PRODUCTS / "x1-angle-5.png"
    if src.exists():
        Image.open(src).transpose(Image.Transpose.FLIP_LEFT_RIGHT).save(dst, optimize=True)


def regenerate_variants() -> None:
    for prefix, variants in VARIANTS:
        for view in ("front", "side"):
            base = PRODUCTS / f"{prefix}-{view}.png"
            if not base.exists():
                continue
            for target_hex, slug in variants:
                recolor_shoe(base, PRODUCTS / f"{prefix}-{slug}-{view}.png", target_hex)


def main() -> None:
    rebuild_angle_5()
    session = new_session(MODEL)

    # Clean all non-variant bases + accessories + angles first
    all_files = sorted(PRODUCTS.glob("*.png"))
    variant_suffixes = ("-blueprint-", "-chalk-", "-steel-", "-hazard-")
    bases = [p for p in all_files if not any(s in p.name for s in variant_suffixes)]

    print(f"Pass 1: rembg + fringe clean on {len(bases)} base images...")
    for path in bases:
        strip_and_clean(path, session)
        print(f"  {path.name}")

    print("Regenerating color variants from clean bases...")
    regenerate_variants()

    variants = [p for p in sorted(PRODUCTS.glob("*.png")) if any(s in p.name for s in variant_suffixes)]
    print(f"Pass 2: fringe clean on {len(variants)} variant images...")
    for path in variants:
        img = strip_box_background(clean_fringe(Image.open(path)))
        img.save(path, optimize=True)
        print(f"  {path.name}")

    print("Done.")


if __name__ == "__main__":
    main()
