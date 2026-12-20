#!/usr/bin/env python3
"""Pink-safe #FF00FF chroma-matte extractor and card baker for Design A.

Because Mizuki has pale sakura-pink hair (#F9DCE3) and carmine ribbons (#B8385E),
global magenta keying can erode pink highlights. Instead, this baker uses:
1. Border-seeded BFS flood-fill for exterior magenta pixels (high R & B, low G).
2. A 2-pixel fringe despill pass strictly along the exterior boundary, shifting
   residual magenta spill toward neighboring dark ink (#1B1924) or interior color.
3. Tight alpha-cropped PNG output + JSON manifest (art/baked/manifest.json) with
   dimensions and baseline anchors.
"""
import argparse, json, sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = ROOT / "art" / "raw"
BAKED_DIR = ROOT / "art" / "baked"
BAKED_DIR.mkdir(parents=True, exist_ok=True)


def is_magenta_bg(r, g, b):
    """True for vivid magenta matte pixels (#FF00FF +/- JPEG compression tolerance)."""
    return (r > 180) & (b > 165) & (g < 115) & ((np.minimum(r, b) - g) > 95)


def extract_magenta_matte(img_path: Path, out_path: Path, pad: int = 8) -> dict:
    im = Image.open(img_path).convert("RGB")
    arr = np.asarray(im, dtype=np.int16)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    cand = is_magenta_bg(r, g, b)
    bg = np.zeros((h, w), dtype=bool)

    # Seed BFS from all 4 image edges (plus any large enclosed background holes if needed)
    q = deque()
    for x in range(w):
        if cand[0, x]:
            bg[0, x] = True; q.append((0, x))
        if cand[h - 1, x]:
            bg[h - 1, x] = True; q.append((h - 1, x))
    for y in range(h):
        if cand[y, 0] and not bg[y, 0]:
            bg[y, 0] = True; q.append((y, 0))
        if cand[y, w - 1] and not bg[y, w - 1]:
            bg[y, w - 1] = True; q.append((y, w - 1))

    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and cand[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    # Also clear interior pure-magenta holes (e.g., between arm and torso, crinoline hoops)
    # Require stricter magenta threshold so sakura hair / carmine ribbon are never touched
    strict_mag = (r > 215) & (b > 205) & (g < 75) & ((np.minimum(r, b) - g) > 155)
    bg |= strict_mag

    alpha = np.where(bg, 0, 255).astype(np.uint8)
    out_rgb = arr.astype(np.uint8).copy()

    # 2-pass edge fringe softening & magenta despill strictly on pixels touching bg
    for _ in range(2):
        bg_pad = np.pad(alpha == 0, 1, mode="constant", constant_values=True)
        touches_bg = (
            bg_pad[:-2, 1:-1] | bg_pad[2:, 1:-1] | bg_pad[1:-1, :-2] | bg_pad[1:-1, 2:]
        ) & (alpha > 0)
        ys, xs = np.where(touches_bg)
        for y, x in zip(ys, xs):
            pr, pg, pb = int(out_rgb[y, x, 0]), int(out_rgb[y, x, 1]), int(out_rgb[y, x, 2])
            mag_excess = min(pr, pb) - pg
            if mag_excess > 35:
                # Feather alpha proportionally to residual magenta spill and clamp spill
                new_a = max(0, int(alpha[y, x] * max(0.0, 1.0 - (mag_excess - 35) / 140.0)))
                alpha[y, x] = new_a
                # Despill R/B toward neutral dark ink or G
                out_rgb[y, x, 0] = min(pr, pg + 28)
                out_rgb[y, x, 2] = min(pb, pg + 28)

    rgba = np.dstack([out_rgb, alpha])

    # Tight bounding box crop with small padding
    nz_y, nz_x = np.where(alpha > 12)
    if len(nz_y) == 0:
        raise RuntimeError(f"Empty alpha after keying {img_path}")
    y0 = max(0, int(nz_y.min()) - pad)
    y1 = min(h, int(nz_y.max()) + 1 + pad)
    x0 = max(0, int(nz_x.min()) - pad)
    x1 = min(w, int(nz_x.max()) + 1 + pad)

    cropped = Image.fromarray(rgba[y0:y1, x0:x1], mode="RGBA")
    cropped.save(out_path, "PNG")
    return {
        "file": out_path.name,
        "width": int(x1 - x0),
        "height": int(y1 - y0),
        "src_size": [int(w), int(h)],
        "crop_box": [int(x0), int(y0), int(x1), int(y1)],
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="*", help="Raw #FF00FF image paths (default: all in art/raw/)")
    args = ap.parse_args()

    paths = [Path(p) for p in args.inputs] if args.inputs else sorted(
        list(RAW_DIR.glob("*.png")) + list(RAW_DIR.glob("*.jpg")) + list(RAW_DIR.glob("*.jpeg"))
    )
    if not paths:
        print("No input images found in art/raw/.")
        return

    manifest_path = BAKED_DIR / "manifest.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {}

    for p in paths:
        out_name = p.stem + ".png"
        out_path = BAKED_DIR / out_name
        info = extract_magenta_matte(p, out_path)
        manifest[p.stem] = info
        print(f"Baked {p.name} -> {out_path.name} ({info['width']}x{info['height']})")

    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
