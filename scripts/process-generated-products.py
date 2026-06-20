#!/usr/bin/env python3
"""Process AI-generated product PNGs: rembg + keep main subject only."""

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

VARIANTS = [
    ("x1", [("#C6FF00", "blueprint"), ("#D9D9D9", "chalk")]),
    ("flow", [("#555555", "steel")]),
    ("ridge", [("#C6FF00", "hazard")]),
    ("lite", [("#C6FF00", "blueprint")]),
]
VARIANT_SUFFIXES = ("-blueprint-", "-chalk-", "-steel-", "-hazard-")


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


def _label_components(mask: np.ndarray) -> tuple[np.ndarray, int]:
    h, w = mask.shape
    labels = np.zeros((h, w), dtype=np.int32)
    current = 0
    for y in range(h):
        for x in range(w):
            if mask[y, x] and labels[y, x] == 0:
                current += 1
                queue: deque[tuple[int, int]] = deque([(y, x)])
                labels[y, x] = current
                while queue:
                    cy, cx = queue.popleft()
                    for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
                        ny, nx = cy + dy, cx + dx
                        if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and labels[ny, nx] == 0:
                            labels[ny, nx] = current
                            queue.append((ny, nx))
    return labels, current


def keep_main_subject(img: Image.Image) -> Image.Image:
    """Drop stray speckles / halftone debris; keep largest opaque region."""
    data = np.array(img.convert("RGBA"), dtype=np.uint8)
    a = data[:, :, 3]
    h, w = a.shape
    min_pixels = max(500, int(h * w * 0.002))

    # Solid + soft edge pixels belong to subject candidates
    subject = a >= 40
    labels, count = _label_components(subject)
    if count == 0:
        return img

    sizes = np.bincount(labels.ravel())
    sizes[0] = 0
    main_label = int(sizes.argmax())
    keep = labels == main_label

    # Remove tiny islands
    for label_id in range(1, count + 1):
        if label_id == main_label:
            continue
        if sizes[label_id] < min_pixels:
            keep[labels == label_id] = False

    data[~keep] = [0, 0, 0, 0]

    # Trim obvious white fringe pixels attached to subject
    r, g, b = data[..., 0], data[..., 1], data[..., 2]
    lum = 0.299 * r.astype(np.float32) + 0.587 * g + 0.114 * b
    fringe = keep & (a > 0) & (lum > 240) & (np.maximum.reduce([r, g, b]) - np.minimum.reduce([r, g, b]) < 20)
    data[fringe] = [0, 0, 0, 0]

    return Image.fromarray(data, "RGBA")


def strip_background(raw: bytes, session) -> Image.Image:
    out = remove(raw, session=session)
    return keep_main_subject(Image.open(io.BytesIO(out)).convert("RGBA"))


def regenerate_variants() -> None:
    for prefix, variants in VARIANTS:
        for view in ("front", "side"):
            base = PRODUCTS / f"{prefix}-{view}.png"
            if not base.exists():
                continue
            for target_hex, slug in variants:
                recolor_shoe(base, PRODUCTS / f"{prefix}-{slug}-{view}.png", target_hex)


def main() -> None:
    session = new_session(MODEL)
    all_files = sorted(PRODUCTS.glob("*.png"))
    bases = [p for p in all_files if not any(s in p.name for s in VARIANT_SUFFIXES)]

    print(f"Processing {len(bases)} base images...")
    for path in bases:
        img = strip_background(path.read_bytes(), session)
        img.save(path, optimize=True)
        opaque = (np.array(img)[:, :, 3] >= 128).mean() * 100
        print(f"  {path.name} ({opaque:.1f}% opaque)")

    print("Regenerating color variants...")
    regenerate_variants()

    variants = [p for p in sorted(PRODUCTS.glob("*.png")) if any(s in p.name for s in VARIANT_SUFFIXES)]
    print(f"Cleaning {len(variants)} variants...")
    for path in variants:
        img = keep_main_subject(Image.open(path))
        img.save(path, optimize=True)
        print(f"  {path.name}")

    print("Done.")


if __name__ == "__main__":
    main()
