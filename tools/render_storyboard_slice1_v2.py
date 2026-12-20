#!/usr/bin/env python3
"""Render Slice 1 v2 (0:00.00–0:16.50) Production-Design Storyboard & v1-vs-v2 Comparison Sheet.

Fixes the quality gap between character art and non-character art by integrating:
- p0_macro_needle.png (K01)
- p0_heart_pin.png (K05, K06)
- p0_four_patterns.png (K03 + cropped real garment patterns for K04, K06, K10, K11)
- p0_title_wordmark.png (K07 custom アイディスマイル wordmark)
- p1_k09_eye_threads.png (K09 differentiated from K07/K12)
- p1_k12_identity_portrait.png (K12 direct-to-camera identity portrait)
"""
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageOps, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
BAKED = ROOT / "art" / "baked"
V1_DIR = ROOT / "work" / "storyboard_slice1"
V2_DIR = ROOT / "work" / "storyboard_slice1_v2"
V2_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1920, 1080

MIDNIGHT = (18, 17, 26)
VELLUM   = (244, 239, 230)
CARMINE  = (223, 46, 102)
COBALT   = (44, 76, 138)
BRASS    = (198, 163, 92)

FONT_SERIF_B = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"
FONT_SERIF_R = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc"
FONT_MPLUS_T = "/home/mizuki/.local/share/fonts/MPLUS1p-Thin.ttf"
FONT_MPLUS_K = "/home/mizuki/.local/share/fonts/MPLUS1p-Black.ttf"
FONT_MPLUS_E = "/home/mizuki/.local/share/fonts/MPLUS1p-ExtraBold.ttf"
FONT_SANS_B  = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"

def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()

def load_baked(name):
    return Image.open(BAKED / f"{name}.png").convert("RGBA")

def paste_scaled(base: Image.Image, fg: Image.Image, cx: int, bottom_y: int, target_h: int, flip_x=False):
    im = fg.transpose(Image.FLIP_LEFT_RIGHT) if flip_x else fg
    scale = target_h / im.height
    nw, nh = int(im.width * scale), int(target_h)
    resized = im.resize((nw, nh), Image.LANCZOS)
    base.paste(resized, (int(cx - nw // 2), int(bottom_y - nh)), resized)
    return (int(cx - nw // 2), int(bottom_y - nh), nw, nh)

def multiply_rect(base: Image.Image, box, color_rgb, alpha=0.82):
    x0, y0, x1, y1 = [max(0, int(v)) for v in box]
    x1, y1 = min(base.width, x1), min(base.height, y1)
    if x1 <= x0 or y1 <= y0:
        return
    region = base.crop((x0, y0, x1, y1)).convert("RGB")
    plate = Image.new("RGB", region.size, color_rgb)
    mult = ImageChops.multiply(region, plate)
    base.paste(Image.blend(region, mult, alpha), (x0, y0))

def draw_vertical_text(draw: ImageDraw.ImageDraw, text: str, x: int, y: int, fnt, fill, step_y: int):
    vmap = {"ー": "｜", "（": "︵", "）": "︶", "「": "﹁", "」": "﹂"}
    for i, ch in enumerate(text):
        g = vmap.get(ch, ch)
        bbox = draw.textbbox((0, 0), g, font=fnt)
        gw = bbox[2] - bbox[0]
        draw.text((x - gw // 2, y + i * step_y), g, font=fnt, fill=fill)

def draw_reg_cross(draw, cx, cy, r=36, fill=VELLUM, width=3):
    draw.line([(cx - r, cy), (cx + r, cy)], fill=fill, width=width)
    draw.line([(cx, cy - r), (cx, cy + r)], fill=fill, width=width)
    draw.ellipse([cx - r * 0.45, cy - r * 0.45, cx + r * 0.45, cy + r * 0.45], outline=fill, width=max(1, width - 1))

def extract_pattern_crops():
    """Crop the 4 individual real garment patterns from p0_four_patterns.png (2720x1530)."""
    p = Image.open(BAKED / "p0_four_patterns.png").convert("RGB")
    pw, ph = p.size
    return {
        "kanade": p.crop((int(pw * 0.065), int(ph * 0.12), int(pw * 0.285), int(ph * 0.88))),
        "mafuyu": p.crop((int(pw * 0.295), int(ph * 0.12), int(pw * 0.515), int(ph * 0.88))),
        "ena":    p.crop((int(pw * 0.525), int(ph * 0.12), int(pw * 0.740), int(ph * 0.88))),
        "mizuki": p.crop((int(pw * 0.750), int(ph * 0.15), int(pw * 0.960), int(ph * 0.87))),
    }

PATTERNS = extract_pattern_crops()

def pattern_line_overlay(crop_rgb: Image.Image, target_size, tint_rgb, opacity=0.22):
    """Extract clean cobalt/dark drafting linework from a pattern sheet as an RGBA overlay."""
    im = crop_rgb.resize(target_size, Image.LANCZOS).convert("L")
    arr = np.asarray(im, dtype=np.float32)
    # Dark ink lines have lower luminance than cream paper (~235)
    ink = np.clip((228.0 - arr) / 145.0, 0.0, 1.0)
    alpha = (ink * 255.0 * opacity).astype(np.uint8)
    out = np.zeros((target_size[1], target_size[0], 4), dtype=np.uint8)
    out[:, :, 0] = tint_rgb[0]
    out[:, :, 1] = tint_rgb[1]
    out[:, :, 2] = tint_rgb[2]
    out[:, :, 3] = alpha
    return Image.fromarray(out, mode="RGBA")

def pinch_warp_image(src_rgb: Image.Image, px: float, py: float, strength: float = 165.0, radius: float = 420.0):
    """Physically warp a real garment pattern image radially toward the brass pin anchor."""
    arr = np.asarray(src_rgb, dtype=np.uint8)
    h, w, _ = arr.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dx = xx - px
    dy = yy - py
    dist = np.sqrt(dx * dx + dy * dy) + 1e-3
    # Inverse mapping: pull pixels outward from source so output pinches inward toward (px, py)
    pull = strength * np.exp(-dist / radius)
    sx = np.clip((xx + (dx / dist) * pull).astype(np.int32), 0, w - 1)
    sy = np.clip((yy + (dy / dist) * pull).astype(np.int32), 0, h - 1)
    return Image.fromarray(arr[sy, sx], mode="RGB")

# =====================================================================
# V2 KEYFRAMES K01 - K12 (0:00.00 - 0:16.50)
# =====================================================================

def make_k01():
    """K01 | Illustrated macro brass needle & twisted carmine silk thread against midnight black"""
    im = Image.open(BAKED / "p0_macro_needle.png").convert("RGB")
    return ImageOps.fit(im, (W, H), Image.LANCZOS)

def make_k02():
    """K02 | Match-cut macro eye + crisp white registration crosshairs (zero HUD labels)"""
    im = Image.new("RGB", (W, H), MIDNIGHT)
    eye = Image.open(BAKED / "k02_macro_eye.png").convert("RGB")
    im.paste(ImageOps.fit(eye, (W, H), Image.LANCZOS), (0, 0))
    d = ImageDraw.Draw(im)
    draw_reg_cross(d, 355, 540, r=50, fill=VELLUM, width=3)
    draw_reg_cross(d, W - 355, 540, r=50, fill=VELLUM, width=3)
    d.line([(0, 540), (275, 540)], fill=CARMINE, width=3)
    d.line([(W - 275, 540), (W, 540)], fill=CARMINE, width=3)
    d.rectangle([86, 72, W - 86, H - 72], outline=VELLUM, width=2)
    return im

def make_k03():
    """K03 | Illustrated overhead atelier cutting table with 4 anatomically real garment patterns"""
    im = Image.open(BAKED / "p0_four_patterns.png").convert("RGB")
    return ImageOps.fit(im, (W, H), Image.LANCZOS)

def make_k04():
    """K04 | Approved overhead folding hands — NO giant 秘, real translucent underlying pattern + carmine thread"""
    # Base: warm vellum cutting mat with real enlarged garment pattern markings faintly visible underneath
    im = Image.new("RGB", (W, H), VELLUM)
    under_pat = pattern_line_overlay(PATTERNS["mizuki"], (1320, 1480), COBALT, opacity=0.34)
    under_rot = under_pat.rotate(-8, resample=Image.BICUBIC, expand=True)
    im.paste(under_rot, (320, -140), under_rot)

    # Dark concealed mystery wedge & a single carmine thread disappearing underneath the fold
    d = ImageDraw.Draw(im)
    d.polygon([(780, 415), (1470, 325), (1390, 610)], fill=MIDNIGHT)
    d.line([(240, 520), (620, 475), (960, 445)], fill=CARMINE, width=5)

    # Directional soft shadow under the hands/paper fold
    hands = load_baked("k04_macro_fold_hands")
    h_alpha = hands.split()[3]
    shadow = Image.new("RGBA", hands.size, (18, 17, 26, 0))
    shadow.putalpha(h_alpha.point(lambda a: int(a * 0.16)))
    shadow = shadow.filter(ImageFilter.GaussianBlur(10))
    paste_scaled(im, shadow, 985, H + 32, 1020)

    # Baked overhead folding hands cleanly centered without left banner clutter
    paste_scaled(im, hands, 965, H + 12, 1020)
    return im

def make_k05():
    """K05 | Hero-prop illustrated antique brass heart-clasp safety pin piercing vellum on Carmine"""
    im = Image.open(BAKED / "p0_heart_pin.png").convert("RGB")
    return ImageOps.fit(im, (W, H), Image.LANCZOS)

def make_k06():
    """K06 | Real physical garment pattern sheet warped radially toward the hero brass pin"""
    # Build darkroom-inverted real garment pattern surface (Midnight ground + Cobalt real pattern lines)
    base = Image.new("RGB", (W, H), MIDNIGHT)
    # Tile 2 enlarged real pattern sheets across frame for authentic dressmaking texture
    ov1 = pattern_line_overlay(PATTERNS["mizuki"], (1100, 1280), COBALT, opacity=0.88)
    ov2 = pattern_line_overlay(PATTERNS["ena"], (1050, 1240), COBALT, opacity=0.62)
    base.paste(ov1, (140, -100), ov1)
    base.paste(ov2, (1080, -80), ov2)

    # Physically pinch-warp the actual garment pattern toward the pin anchor (px=780, py=540)
    px, py = 780, 540
    warped = pinch_warp_image(base, px, py, strength=190.0, radius=460.0)
    d = ImageDraw.Draw(warped)

    # Taut carmine basting threads yanking from frame edges straight into the pin
    for corner in [(0, 110), (W, 85), (0, H - 140), (W, H - 90), (W, 540), (0, 540)]:
        d.line([corner, (px, py)], fill=CARMINE, width=5)

    # Key out the solid Carmine (#DF2E66) background from p0_heart_pin so the real illustrated brass pin & folded vellum sit cleanly on the warped pattern
    pin_src = Image.open(BAKED / "p0_heart_pin.png").convert("RGB")
    pa = np.asarray(pin_src, dtype=np.int16)
    is_carmine = (pa[:, :, 0] > 180) & (pa[:, :, 1] < 75) & (pa[:, :, 2] > 70) & (pa[:, :, 2] < 135)
    p_alpha = np.where(is_carmine, 0, 255).astype(np.uint8)
    pin_rgba = Image.fromarray(np.dstack([pa.astype(np.uint8), p_alpha]), mode="RGBA")
    pin_rgba = pin_rgba.resize((860, 484), Image.LANCZOS)
    warped.paste(pin_rgba, (px - 430, py - 242), pin_rgba)
    return warped

def make_k07():
    """K07 | Definitive Hero Title Poster — Custom アイディスマイル wordmark + editorial profile + real pattern"""
    im = Image.new("RGB", (W, H), VELLUM)
    # Subtle real garment pattern lines printed faintly across the Vellum half
    ov = pattern_line_overlay(PATTERNS["mizuki"], (980, 1160), COBALT, opacity=0.22)
    im.paste(ov, (960, -40), ov)

    # Stark Midnight ink left block (44% width)
    split_x = 840
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, split_x, H], fill=MIDNIGHT)

    # Hero asymmetrical editorial profile of Mizuki on right, overlapping the split
    prof = load_baked("k07_editorial_profile")
    paste_scaled(im, prof, 1390, H + 20, 1090)

    # Optical multiply Cobalt pattern band across lower hem
    multiply_rect(im, (760, 720, 1580, 910), COBALT, alpha=0.62)

    # Custom illustrated アイディスマイル wordmark (white-inverted on Midnight left, crisp Midnight on Vellum right!)
    wm = load_baked("p0_title_wordmark")
    wm_w = 1040
    wm_h = int(wm.height * (wm_w / wm.width))
    wm_r = wm.resize((wm_w, wm_h), Image.LANCZOS)

    # Create a Vellum-inked version of the wordmark for high contrast on the dark left half
    arr = np.asarray(wm_r, dtype=np.uint8).copy()
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    dark_ink = (r < 90) & (g < 90) & (b < 100) & (a > 80)
    arr_light = arr.copy()
    arr_light[dark_ink, 0] = VELLUM[0]
    arr_light[dark_ink, 1] = VELLUM[1]
    arr_light[dark_ink, 2] = VELLUM[2]
    wm_light = Image.fromarray(arr_light, mode="RGBA")

    wx, wy = 64, 210
    # Left portion of wordmark (in Vellum + Carmine stitches) on Midnight, right portion (Midnight + Carmine) crossing onto Vellum & Mizuki!
    cut = max(0, min(wm_w, split_x - wx))
    im.paste(wm_light.crop((0, 0, cut, wm_h)), (wx, wy), wm_light.crop((0, 0, cut, wm_h)))
    im.paste(wm_r.crop((cut, 0, wm_w, wm_h)), (wx + cut, wy), wm_r.crop((cut, 0, wm_w, wm_h)))
    return im

def make_k08():
    """K08 | Dead-still lower-face smile crop + one loose carmine thread slipping out to right edge"""
    im = Image.new("RGB", (W, H), VELLUM)
    smile = load_baked("k08_macro_smile_crop")
    paste_scaled(im, smile, 620, H + 10, 1070)
    d = ImageDraw.Draw(im)
    y_thread = 760
    pts = [(740, y_thread), (1020, y_thread + 18), (1360, y_thread - 8), (1680, y_thread + 4), (W, y_thread)]
    d.line(pts, fill=CARMINE, width=7)
    return im

def make_k09():
    """K09 | Differentiated! Extreme eye-reflection threads (p1_k09_eye_threads) + 交わる線と線 extending into threads"""
    eye_th = Image.open(BAKED / "p1_k09_eye_threads.png").convert("RGB")
    im = ImageOps.fit(eye_th, (W, H), Image.LANCZOS)
    d = ImageDraw.Draw(im)

    # Editorial Vellum anchor plate on upper-left where threads originate
    d.rectangle([0, 0, 760, 590], fill=VELLUM)
    # Carmine & Cobalt drafting strokes extending directly from the typography into the illustrated threads!
    d.line([(0, 590), (1920, 185)], fill=CARMINE, width=5)
    d.line([(760, 0), (760, 1080)], fill=COBALT, width=5)
    draw_reg_cross(d, 760, 398, r=32, fill=BRASS, width=3)

    d.text((76, 135), "交わる", font=font(FONT_SERIF_B, 170), fill=MIDNIGHT)
    d.text((76, 345), "線と線", font=font(FONT_SERIF_B, 170), fill=CARMINE)
    return im

def make_k10():
    """K10 | Approved foreshortened hand — redesigned surroundings with real pattern fragments & 3 depth fashion labels"""
    im = Image.new("RGB", (W, H), VELLUM)

    # Background depth layer: cropped real garment pattern sheets (Kanade & Ena) printed in Cobalt & warm grey
    p_bg1 = pattern_line_overlay(PATTERNS["ena"], (860, 1060), COBALT, opacity=0.35)
    p_bg2 = pattern_line_overlay(PATTERNS["kanade"], (760, 960), MIDNIGHT, opacity=0.18)
    im.paste(p_bg1, (40, 20), p_bg1)
    im.paste(p_bg2, (1160, 40), p_bg2)

    # Depth-layered individually designed fashion labels for アレ / コレ / ソレ
    d = ImageDraw.Draw(im)

    # Tag 1 (Deepest, upper-left): Cobalt woven garment label 「アレ」
    d.rectangle([82, 86, 488, 266], fill=COBALT)
    d.rectangle([96, 100, 474, 252], outline=VELLUM, width=2)
    d.text((132, 114), "アレ", font=font(FONT_MPLUS_K, 110), fill=VELLUM)

    # Tag 2 (Mid-depth, tilted cream hang-tag with brass grommet): 「コレ」
    t2 = Image.new("RGBA", (420, 200), (0, 0, 0, 0))
    t2d = ImageDraw.Draw(t2)
    t2d.polygon([(36, 14), (398, 14), (398, 184), (36, 184), (8, 99)], fill=VELLUM + (255,), outline=MIDNIGHT)
    t2d.line([(36, 14), (398, 14), (398, 184), (36, 184), (8, 99), (36, 14)], fill=MIDNIGHT, width=4)
    t2d.ellipse([32, 85, 60, 113], fill=BRASS, outline=MIDNIGHT, width=3)
    t2d.text((92, 34), "コレ", font=font(FONT_MPLUS_K, 108), fill=MIDNIGHT)
    t2_rot = t2.rotate(-6, resample=Image.BICUBIC, expand=True)
    im.paste(t2_rot, (240, 285), t2_rot)

    # Tag 3 (Mid-front, Carmine die-cut fabric swatch behind her hand): 「ソレ」
    d = ImageDraw.Draw(im)
    d.rectangle([130, 525, 585, 735], fill=CARMINE)
    d.text((168, 548), "ソレ", font=font(FONT_MPLUS_K, 128), fill=VELLUM)

    # Draped Serif lyric 「着飾る / 大好きな」 cleanly anchored bottom-left
    d.text((92, 785), "着飾る", font=font(FONT_SERIF_B, 82), fill=MIDNIGHT)
    d.text((140, 885), "大好きな", font=font(FONT_SERIF_B, 82), fill=COBALT)

    # Approved foreshortened hand + ribbon illustration layered IN FRONT of the tags so hand & ribbon weave over them!
    fg = load_baked("k10_foreshortened_hand")
    paste_scaled(im, fg, 1255, H + 12, 1050)
    return im

def make_k11():
    """K11 | Approved 80% Midnight wide — 3 placeholder boxes replaced by real suspended 25-ji garment patterns"""
    im = Image.new("RGB", (W, H), MIDNIGHT)

    # Barely-visible, oversized suspended real garment patterns belonging to Kanade, Mafuyu, and Ena
    suspended = [
        ("kanade", 690,  -30, 350, 620, 0.24),
        ("mafuyu", 1070, -10, 350, 660, 0.22),
        ("ena",    1445, -35, 340, 590, 0.20),
    ]
    for key, sx, sy, sw, sh, op in suspended:
        pat_ov = pattern_line_overlay(PATTERNS[key], (sw, sh), COBALT, opacity=op)
        im.paste(pat_ov, (sx, sy), pat_ov)

    d = ImageDraw.Draw(im)
    # Subtle hanging threads holding the 3 silent patterns in the darkness
    for hx in (865, 1245, 1615):
        d.line([(hx, 0), (hx, 40)], fill=(44, 76, 138), width=1)

    # Stark diagonal Vellum light beam cutting down to lower-left floor (preserved!)
    d.polygon([(140, 0), (620, 0), (880, H), (260, H)], fill=VELLUM)
    d.line([(540, 0), (540, H)], fill=CARMINE, width=3)

    # Quiet small full-body Mizuki inside the light beam
    wide_m = load_baked("k11_env_wide_mizuki")
    paste_scaled(im, wide_m, 535, H - 70, 380)

    # Whisper-thin, distant vertical lettering surrounded by silence (MPLUS1p-Thin!)
    d = ImageDraw.Draw(im)
    draw_vertical_text(d, "そう いつだって", 1745, 220, font(FONT_MPLUS_T, 58), VELLUM, 92)
    return im

def make_k12():
    """K12 | Brand-new direct-to-camera assertive portrait physically interrupting oversized アイデンティティ"""
    im = Image.new("RGB", (W, H), VELLUM)
    d = ImageDraw.Draw(im)

    # Bold Carmine left band — heavy 「譲れない」 resisting displacement
    d.rectangle([0, 0, 500, H], fill=CARMINE)

    # Massive oversized background 「アイデンティティ」 spanning full right 74% with wide editorial tracking
    # so Mizuki physically interrupts the center while every character remains unmistakable!
    f_huge = font(FONT_MPLUS_K, 230)
    rows = [
        (540,  42,  "ア", MIDNIGHT), (790,  42,  "イ", MIDNIGHT), (1380, 42,  "デ", MIDNIGHT),
        (540,  345, "ン", MIDNIGHT), (1360, 345, "テ", MIDNIGHT), (1620, 345, "ィ", MIDNIGHT),
        (540,  648, "テ", COBALT),   (1480, 648, "ィ", COBALT),
    ]
    for rx, ry, ch, col in rows:
        d.text((rx, ry), ch, font=f_huge, fill=col)

    # Crisp risograph silhouette offset + NEW direct-facing assertive Mizuki portrait interrupting the type
    port = load_baked("p1_k12_identity_portrait")
    alpha = port.split()[3]
    sil = Image.new("RGBA", port.size, MIDNIGHT + (0,))
    sil.putalpha(alpha)
    paste_scaled(im, sil, 1075, H + 15, 1060)
    paste_scaled(im, port, 1112, H + 15, 1060)

    # Heavy vertical 「譲れない」 anchored firmly on Carmine left
    d = ImageDraw.Draw(im)
    draw_vertical_text(d, "譲れない", 245, 125, font(FONT_SERIF_B, 148), VELLUM, 200)
    return im

MAKERS = [
    ("K01", "0:00.00-0:00.70 | MACRO | Illustrated Brass Needle & Silk Thread", make_k01),
    ("K02", "0:00.70-0:01.40 | MACRO | Eye Match-Cut", make_k02),
    ("K03", "0:01.40-0:02.10 | OVERHEAD | 4 Real Garment Patterns", make_k03),
    ("K04", "0:02.10-0:02.81 | MACRO | Hands Folding Over Real Pattern", make_k04),
    ("K05", "0:02.81-0:03.51 | IMPACT | Hero Brass Heart Pin Piercing Vellum", make_k05),
    ("K06", "0:03.51-0:04.21 | TENSION | Real Garment Pattern Warped to Pin", make_k06),
    ("K07", "0:04.21-0:05.61 | COVER | Custom アイディスマイル Wordmark", make_k07),
    ("K08", "0:05.61-0:06.35 | MACRO | Still Smile & Loose Thread", make_k08),
    ("K09", "0:06.35-0:09.15 | MACRO | Eye-Reflection Threads 交わる線と線", make_k09),
    ("K10", "0:09.15-0:13.40 | EDITORIAL | Pattern Fragments & Depth Tags", make_k10),
    ("K11", "0:13.40-0:15.16 | ENV WIDE | 3 Suspended 25-ji Patterns", make_k11),
    ("K12", "0:15.16-0:16.50 | CLIMAX | Direct Portrait 譲れないアイデンティティ", make_k12),
]

def main():
    cols, rows = 3, 4
    tw, th = 640, 360
    pad_x, pad_y, label_h, header_h = 24, 24, 34, 84
    sheet_w = cols * tw + (cols + 1) * pad_x
    sheet_h = header_h + rows * (th + label_h) + (rows + 1) * pad_y

    sheet = Image.new("RGB", (sheet_w, sheet_h), (14, 13, 20))
    sd = ImageDraw.Draw(sheet)
    sd.text((pad_x, 22), "IDSMILE — SLICE 1 STORYBOARD v2 (PRODUCTION DESIGN UPGRADE) | 0:00.00–0:16.50",
            font=font(FONT_SANS_B, 30), fill=VELLUM)

    f_lbl = font(FONT_SANS_B, 17)
    v2_frames = {}
    for idx, (kid, desc, fn) in enumerate(MAKERS):
        frame = fn()
        frame.save(V2_DIR / f"{kid}.png", "PNG")
        v2_frames[kid] = frame
        thumb = frame.resize((tw, th), Image.LANCZOS)

        c, r = idx % cols, idx // cols
        ox = pad_x + c * (tw + pad_x)
        oy = header_h + pad_y + r * (th + label_h + pad_y)
        sheet.paste(thumb, (ox, oy))
        sd.rectangle([ox, oy, ox + tw, oy + th], outline=(80, 84, 100), width=1)
        sd.text((ox + 4, oy + th + 6), f"{kid}  {desc}", font=f_lbl,
                fill=BRASS if kid in ("K01", "K03", "K05", "K07", "K09", "K10", "K12") else VELLUM)
        print(f"Rendered v2/{kid}.png")

    v2_contact = ROOT / "work" / "storyboard_slice1_v2_contact_sheet.png"
    sheet.save(v2_contact, "PNG")

    # Build direct side-by-side v1 vs v2 comparison sheet for the 6 prioritized frames
    prio = ["K01", "K03", "K05", "K07", "K10", "K12"]
    cw, ch = 640, 360
    comp_w = 2 * cw + 3 * pad_x
    comp_h = header_h + len(prio) * (ch + label_h + 18) + pad_y
    comp = Image.new("RGB", (comp_w, comp_h), (14, 13, 20))
    cd = ImageDraw.Draw(comp)
    cd.text((pad_x, 22), "DIRECT COMPARISON: v1 (LEFT) vs v2 PRODUCTION DESIGN (RIGHT) — K01, K03, K05, K07, K10, K12",
            font=font(FONT_SANS_B, 25), fill=VELLUM)
    for row, kid in enumerate(prio):
        y = header_h + row * (ch + label_h + 18)
        v1_im = Image.open(V1_DIR / f"{kid}.png").convert("RGB").resize((cw, ch), Image.LANCZOS)
        v2_im = v2_frames[kid].resize((cw, ch), Image.LANCZOS)
        comp.paste(v1_im, (pad_x, y))
        comp.paste(v2_im, (2 * pad_x + cw, y))
        cd.rectangle([pad_x, y, pad_x + cw, y + ch], outline=(90, 90, 105), width=1)
        cd.rectangle([2 * pad_x + cw, y, 2 * pad_x + 2 * cw, y + ch], outline=BRASS, width=2)
        cd.text((pad_x, y + ch + 4), f"{kid} — v1 (Primitive Vector)", font=f_lbl, fill=(170, 170, 180))
        cd.text((2 * pad_x + cw, y + ch + 4), f"{kid} — v2 (Production Design)", font=f_lbl, fill=BRASS)

    comp_path = ROOT / "work" / "storyboard_slice1_v1_vs_v2_compare.png"
    comp.save(comp_path, "PNG")
    print(f"Saved {v2_contact} and {comp_path}")

if __name__ == "__main__":
    main()
