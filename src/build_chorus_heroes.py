#!/usr/bin/env python3
"""
Build the 6 finished 1920x1080 Chorus Hero Frames with unified editorial print treatment
and art-directed Japanese typography, plus an equal-resolution comparison sheet.
"""
import os
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter

ROOT = "/mnt/the_dick_disk/users/user/Documents/stuff/IDS/hachimi"
RAW = os.path.join(ROOT, "art/raw")
BAKED = os.path.join(ROOT, "art/baked")
OUT_DIR = os.path.join(ROOT, "work/chorus_heroes")
os.makedirs(OUT_DIR, exist_ok=True)

FONT_SERIF = os.path.join(ROOT, "web/fonts/NotoSerifCJK-Bold.ttc")
FONT_BLACK = os.path.join(ROOT, "web/fonts/MPLUS1p-Black.ttf")
FONT_THIN = os.path.join(ROOT, "web/fonts/MPLUS1p-Thin.ttf")

W, H = 1920, 1080

MIDNIGHT = (18, 17, 26)
VELLUM = (244, 239, 230)
CARMINE = (223, 46, 102)
COBALT = (44, 76, 138)
BRASS = (198, 163, 92)

VERT_MAP = {"ー": "｜", "（": "︵", "）": "︶", "「": "﹁", "」": "﹂"}


def load_cover(path, w=W, h=H):
    im = Image.open(path).convert("RGB")
    sw, sh = im.size
    sc = max(w / sw, h / sh)
    nw, nh = int(round(sw * sc)), int(round(sh * sc))
    im = im.resize((nw, nh), Image.LANCZOS)
    x0 = (nw - w) // 2
    y0 = (nh - h) // 2
    return im.crop((x0, y0, x0 + w, y0 + h))


def apply_unified_print_grade(im, mode="nocturnal", seed=42):
    """
    Unified editorial Risograph/anime-film finishing pass:
    - Subtle S-curve contrast & cohesive shadow tint (Midnight #12111A) / highlight tint (Vellum #F4EFE6)
    - Very fine tactile paper grain (luminance-only, deterministic)
    - Subtle edge vignette for cinematic focus
    """
    arr = np.asarray(im, dtype=np.float32) / 255.0

    # Gentle S-curve for print punch
    arr = np.clip(arr, 0.0, 1.0)
    arr = arr * 0.92 + (arr * arr * (3.0 - 2.0 * arr)) * 0.08

    if mode == "nocturnal":
        # Push deepest shadows slightly toward Midnight Cobalt, highlights toward warm Vellum
        shadow_mask = np.clip(1.0 - arr.mean(axis=2, keepdims=True) * 2.2, 0.0, 1.0)
        hi_mask = np.clip((arr.mean(axis=2, keepdims=True) - 0.55) * 1.6, 0.0, 1.0)
        arr = arr * (1.0 - 0.08 * shadow_mask) + np.array([0.07, 0.08, 0.14]) * (0.08 * shadow_mask)
        arr = arr * (1.0 - 0.05 * hi_mask) + np.array([0.96, 0.94, 0.90]) * (0.05 * hi_mask)
    elif mode == "sunlit":
        # Warm golden-vellum lift with slightly deeper espresso-midnight shadows
        shadow_mask = np.clip(1.0 - arr.mean(axis=2, keepdims=True) * 2.4, 0.0, 1.0)
        hi_mask = np.clip((arr.mean(axis=2, keepdims=True) - 0.50) * 1.4, 0.0, 1.0)
        arr = arr * (1.0 - 0.06 * shadow_mask) + np.array([0.10, 0.09, 0.14]) * (0.06 * shadow_mask)
        arr = arr * (1.0 - 0.07 * hi_mask) + np.array([0.98, 0.95, 0.89]) * (0.07 * hi_mask)

    # Subtle radial vignette
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    dx = (xx - W * 0.5) / (W * 0.55)
    dy = (yy - H * 0.5) / (H * 0.60)
    r2 = dx * dx + dy * dy
    vig = np.clip(1.0 - np.maximum(0.0, r2 - 0.45) * 0.22, 0.78, 1.0)[..., None]
    arr = arr * vig

    # Fine tactile paper tooth (monochrome grain, amplitude ~0.018)
    rng = np.random.default_rng(seed)
    grain = rng.normal(0.0, 0.016, size=(H, W, 1)).astype(np.float32)
    arr = np.clip(arr + grain, 0.0, 1.0)

    return Image.fromarray((arr * 255.0).astype(np.uint8), "RGB")


def draw_vert_text(draw, text, cx, y0, step, font, fill, shadow_fill=None):
    for i, ch in enumerate(text):
        c = VERT_MAP.get(ch, ch)
        bbox = draw.textbbox((0, 0), c, font=font)
        cw = bbox[2] - bbox[0]
        x = cx - cw // 2
        y = y0 + i * step
        if shadow_fill is not None:
            draw.text((x + 3, y + 3), c, font=font, fill=shadow_fill)
        draw.text((x, y), c, font=font, fill=fill)


def draw_reg_cross(draw, cx, cy, r, color, width=2):
    draw.line([(cx - r, cy), (cx + r, cy)], fill=color, width=width)
    draw.line([(cx, cy - r), (cx, cy + r)], fill=color, width=width)
    draw.ellipse([(cx - r * 0.55, cy - r * 0.55), (cx + r * 0.55, cy + r * 0.55)], outline=color, width=width)


def draw_anchored_bar(draw, text, x, y, font, bg_rgba, fg_rgba, accent_rgb=CARMINE, pad_x=34, pad_y=16, align="left"):
    """Draw a cleanly fitted editorial anchor bar measured strictly from textbbox() so text NEVER overflows."""
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    bw = tw + pad_x * 2 + 10
    bh = th + pad_y * 2
    bx0 = x if align == "left" else (x - bw)
    by0 = y
    draw.rectangle([bx0, by0, bx0 + bw, by0 + bh], fill=bg_rgba)
    if accent_rgb is not None:
        draw.rectangle([bx0, by0, bx0 + 10, by0 + bh], fill=accent_rgb)
    tx = bx0 + 10 + pad_x - bbox[0]
    ty = by0 + pad_y - bbox[1]
    draw.text((tx, ty), text, font=font, fill=fg_rgba)
    return (bx0, by0, bx0 + bw, by0 + bh)


def build_c1a():
    """C1-A (0:40): Elevated 4-Plate Risograph Lightbox Editorial Poster."""
    base = Image.new("RGB", (W, H), MIDNIGHT)
    draw = ImageDraw.Draw(base, "RGBA")

    margin = 34
    gap = 18
    col_w = (W - margin * 2 - gap * 3) // 4
    col_h = H - margin * 2

    plates = [
        ("c1_plate_kanade.png", COBALT),
        ("c1_plate_mafuyu.png", MIDNIGHT),
        ("c1_plate_ena.png",    BRASS),
        ("c1_plate_mizuki.png", CARMINE),
    ]

    for idx, (fname, accent) in enumerate(plates):
        x0 = margin + idx * (col_w + gap)
        y0 = margin
        draw.rectangle([x0, y0, x0 + col_w, y0 + col_h], fill=VELLUM)
        draw.rectangle([x0, y0, x0 + col_w, y0 + 10], fill=accent)
        draw.rectangle([x0, y0 + col_h - 10, x0 + col_w, y0 + col_h], fill=accent)
        draw.line([(x0 + col_w // 2, y0 + 24), (x0 + col_w // 2, y0 + col_h - 24)],
                  fill=(*accent, 45), width=2)

        plate = Image.open(os.path.join(BAKED, fname)).convert("RGBA")
        target_h = int(col_h * 0.94)
        sc = target_h / plate.height
        pw = int(plate.width * sc)
        ph = int(plate.height * sc)
        plate_r = plate.resize((pw, ph), Image.LANCZOS)

        col_layer = Image.new("RGBA", (col_w, col_h), (0, 0, 0, 0))
        px = (col_w - pw) // 2
        py = col_h - ph + 14
        col_layer.paste(plate_r, (px, py), plate_r)
        base.paste(col_layer, (x0, y0), col_layer)

        draw.rectangle([x0, y0, x0 + col_w, y0 + col_h], outline=(*accent, 210), width=3)
        draw_reg_cross(draw, x0 + 22, y0 + 32, 10, (*accent, 190), width=2)
        draw_reg_cross(draw, x0 + col_w - 22, y0 + col_h - 32, 10, (*accent, 190), width=2)

    # Continuous Carmine thread cutting cleanly across all 4 plates
    thread_y = int(H * 0.77)
    draw.line([(0, thread_y), (W, thread_y - 26)], fill=(*CARMINE, 235), width=5)

    # Auto-measured monumental editorial title bar (zero clipping!)
    f_main = ImageFont.truetype(FONT_SERIF, 72)
    f_sub = ImageFont.truetype(FONT_BLACK, 34)
    bx0, by0, bx1, by1 = draw_anchored_bar(
        draw, "惹かれあって　共鳴らせたなら", margin, int(H * 0.79),
        f_main, (*MIDNIGHT, 244), VELLUM, CARMINE, pad_x=38, pad_y=22
    )
    draw_anchored_bar(
        draw, "（ならせたなら）", bx1 + 16, by0 + 24,
        f_sub, (*VELLUM, 238), CARMINE, None, pad_x=18, pad_y=12
    )

    out = apply_unified_print_grade(base, mode="sunlit", seed=101)
    out.save(os.path.join(OUT_DIR, "C1_A_lightbox_lock.png"))
    return out


def build_c1b():
    """C1-B (0:51): Translucent Vellum Barrier (replaces pale legacy fallback)."""
    raw = load_cover(os.path.join(RAW, "hero_c1b.jpg"))
    raw.save(os.path.join(BAKED, "hero_c1b.png"))
    base = apply_unified_print_grade(raw, mode="nocturnal", seed=102)
    draw = ImageDraw.Draw(base, "RGBA")

    f_big = ImageFont.truetype(FONT_SERIF, 62)
    f_sec = ImageFont.truetype(FONT_SERIF, 42)

    draw_anchored_bar(
        draw, "淡い期待にとうせんぼ", 48, 44,
        f_big, (*MIDNIGHT, 224), VELLUM, CARMINE, pad_x=32, pad_y=18, align="left"
    )
    draw_anchored_bar(
        draw, "塞いで曖昧　知らん顔", W - 48, H - 118,
        f_sec, (*MIDNIGHT, 224), VELLUM, BRASS, pad_x=28, pad_y=14, align="right"
    )

    base.save(os.path.join(OUT_DIR, "C1_B_vellum_barrier.png"))
    return base


def build_c2a():
    """C2-A (1:27): Suspended Garment Labyrinth (Chorus 2 Pt 1)."""
    raw = load_cover(os.path.join(RAW, "hero_c2a.jpg"))
    raw.save(os.path.join(BAKED, "hero_c2a.png"))
    base = apply_unified_print_grade(raw, mode="nocturnal", seed=201)
    draw = ImageDraw.Draw(base, "RGBA")

    # Monumental vertical typography riding the dark foreground dress sleeves on left & right
    f_vert = ImageFont.truetype(FONT_SERIF, 82)
    draw_vert_text(draw, "隠れんぼ", 132, 130, 118, f_vert, VELLUM, shadow_fill=(18, 17, 26, 220))
    draw.line([(196, 136), (196, 596)], fill=(*CARMINE, 235), width=4)

    f_sub = ImageFont.truetype(FONT_SERIF, 44)
    draw_vert_text(draw, "巡り会って", W - 118, 120, 62, f_sub, (244, 239, 230, 238), shadow_fill=(18, 17, 26, 220))

    base.save(os.path.join(OUT_DIR, "C2_A_garment_labyrinth.png"))
    return base


def build_c2b():
    """C2-B (1:40): Midnight Sewing Table & Window Reflection (Chorus 2 Pt 2)."""
    raw = load_cover(os.path.join(RAW, "hero_c2b.jpg"))
    raw.save(os.path.join(BAKED, "hero_c2b.png"))
    base = apply_unified_print_grade(raw, mode="nocturnal", seed=202)
    draw = ImageDraw.Draw(base, "RGBA")

    f_black = ImageFont.truetype(FONT_BLACK, 78)
    f_sec = ImageFont.truetype(FONT_SERIF, 40)

    bx0, by0, bx1, by1 = draw_anchored_bar(
        draw, "メランコリー", 56, H - 156,
        f_black, (*COBALT, 236), VELLUM, CARMINE, pad_x=34, pad_y=16, align="left"
    )
    draw_anchored_bar(
        draw, "迷って　混在", 56, by0 - 68,
        f_sec, (*MIDNIGHT, 215), VELLUM, None, pad_x=20, pad_y=10, align="left"
    )

    base.save(os.path.join(OUT_DIR, "C2_B_melancholy_reflection.png"))
    return base


def build_c3a():
    """C3-A (2:33): Sunlit 25-ji Atelier Action (Final Chorus Pt 1)."""
    raw = load_cover(os.path.join(BAKED, "s5_panoramic_25ji.png"))
    base = apply_unified_print_grade(raw, mode="sunlit", seed=301)
    draw = ImageDraw.Draw(base, "RGBA")

    f_big = ImageFont.truetype(FONT_SERIF, 60)
    bx0, by0, bx1, by1 = draw_anchored_bar(
        draw, "想いあって　存在　映すセカイ", 48, 42,
        f_big, (*MIDNIGHT, 230), VELLUM, CARMINE, pad_x=34, pad_y=18, align="left"
    )
    draw.line([(bx0, by1 + 6), (bx1, by1 + 6)], fill=(*BRASS, 230), width=3)

    base.save(os.path.join(OUT_DIR, "C3_A_sunlit_atelier.png"))
    return base


def build_c3b():
    """C3-B (2:50): Four Hands & The Carmine Thread (Final Chorus Payoff)."""
    raw = load_cover(os.path.join(RAW, "hero_c3b.jpg"))
    raw.save(os.path.join(BAKED, "hero_c3b.png"))
    base = apply_unified_print_grade(raw, mode="sunlit", seed=302)
    draw = ImageDraw.Draw(base, "RGBA")

    pad = 26
    draw.rectangle([pad, pad, W - pad, H - pad], outline=(*VELLUM, 185), width=3)

    f_serif = ImageFont.truetype(FONT_SERIF, 52)
    draw_anchored_bar(
        draw, "こうやって繋いでいられるなら", W - 48, H - 134,
        f_serif, (*MIDNIGHT, 224), VELLUM, CARMINE, pad_x=32, pad_y=18, align="right"
    )

    base.save(os.path.join(OUT_DIR, "C3_B_four_hands_stitch.png"))
    return base


def build_contact_sheet(frames):
    """Build a crisp 3x2 high-res comparison sheet (same visual density as reference_1747.png)."""
    cw, ch = 800, 450
    label_h = 40
    pad = 16
    cols, rows = 2, 3
    sheet_w = cols * cw + (cols + 1) * pad
    sheet_h = rows * (ch + label_h) + (rows + 1) * pad
    sheet = Image.new("RGB", (sheet_w, sheet_h), (20, 20, 24))
    draw = ImageDraw.Draw(sheet)
    f_lbl = ImageFont.truetype(FONT_BLACK, 20)

    for idx, (label, im) in enumerate(frames):
        r = idx // cols
        c = idx % cols
        x = pad + c * (cw + pad)
        y = pad + r * (ch + label_h + pad)
        thumb = im.resize((cw, ch), Image.LANCZOS)
        sheet.paste(thumb, (x, y))
        draw.text((x + 6, y + ch + 8), label, font=f_lbl, fill=(230, 230, 235))

    out_path = os.path.join(ROOT, "work/chorus_6heroes_contact.png")
    sheet.save(out_path)
    print("Wrote:", out_path)


if __name__ == "__main__":
    frames = [
        ("C1-A (0:40) Lightbox 4-Plate Lock",           build_c1a()),
        ("C1-B (0:51) Translucent Vellum Barrier",      build_c1b()),
        ("C2-A (1:27) Suspended Garment Labyrinth",     build_c2a()),
        ("C2-B (1:40) Midnight Table & Reflection",     build_c2b()),
        ("C3-A (2:33) Sunlit 25-ji Atelier Action",     build_c3a()),
        ("C3-B (2:50) Four Hands & Carmine Thread",     build_c3b()),
    ]
    build_contact_sheet(frames)
    print("Done building all 6 chorus hero frames.")
