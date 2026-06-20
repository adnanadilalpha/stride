#!/usr/bin/env python3
"""Remove dark/light box backgrounds left inside product PNGs."""

from __future__ import annotations

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PRODUCTS = ROOT / "public" / "images" / "products"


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


def stats(name: str) -> None:
    a = np.array(Image.open(PRODUCTS / name).convert("RGBA"))
    rgb = a[:, :, :3].astype(float)
    alpha = a[:, :, 3]
    lum = rgb.mean(axis=2)
    sat = np.max(rgb, 2) - np.min(rgb, 2)
    opaque = alpha > 128
    dark = opaque & (lum < 65) & (sat < 50)
    light = opaque & (lum > 210) & (sat < 35)
    print(
        f"  {name:25} transp={(alpha < 20).mean() * 100:5.1f}% "
        f"dark={dark.mean() * 100:5.2f}% light={light.mean() * 100:5.2f}%"
    )


def main() -> None:
    files = sorted(PRODUCTS.glob("*.png"))
    print(f"Stripping box backgrounds from {len(files)} images...")
    for path in files:
        cleaned = strip_box_background(Image.open(path))
        cleaned.save(path, optimize=True)

    print("\nAfter cleanup:")
    for name in [
        "x1-front.png",
        "x1-side.png",
        "flow-front.png",
        "flow-side.png",
        "ridge-front.png",
        "ridge-side.png",
        "lite-chalk-front.png",
    ]:
        stats(name)
    print("Done.")


if __name__ == "__main__":
    main()
