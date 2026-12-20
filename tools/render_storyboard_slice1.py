#!/usr/bin/env python3
"""Render Slice 1 (0:00.00–0:16.50) 12-Keyframe Editorial Visual Storyboard & Contact Sheet.

Uses the locked 5 narrative-function colors:
  MIDNIGHT #12111A | VELLUM #F4EFE6 | CARMINE #DF2E66 | COBALT #2C4C8A | BRASS #C6A35C
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageOps

ROOT = Path(__file__).resolve().parents[1]
BAKED = ROOT / "art" / "baked"
OUT_DIR = ROOT / "work" / "storyboard_slice1"
OUT_DIR.mkdir(parents=True, exist_ok=True)

W, H = 1920, 1080

MIDNIGHT = (18, 17, 26)
VELLUM   = (244, 239, 230)
CARMINE  = (223, 46, 102)
COBALT   = (44, 76, 138)
BRASS    = (198, 163, 92)

FONT_SERIF_B = "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc"
FONT_SANS_B  = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
FONT_MPLUS_B = "/home/mizuki/.local/share/fonts/MPLUS1p-ExtraBold.ttf"
FONT_MONO    = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"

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
    """Optical Risograph-style multiply overprint rectangle."""
    x0, y0, x1, y1 = [max(0, int(v)) for v in box]
    x1, y1 = min(base.width, x1), min(base.height, y1)
    if x1 <= x0 or y1 <= y0:
        return
    region = base.crop((x0, y0, x1, y1)).convert("RGB")
    plate = Image.new("RGB", region.size, color_rgb)
    mult = ImageChops.multiply(region, plate)
    blended = Image.blend(region, mult, alpha)
    base.paste(blended, (x0, y0))

def draw_vertical_text(draw: ImageDraw.ImageDraw, text: str, x: int, y: int, fnt, fill, step_y: int):
    vmap = {"ー": "｜", "（": "︵", "）": "︶", "「": "﹁", "」": "﹂"}
    for i, ch in enumerate(text):
        g = vmap.get(ch, ch)
        bbox = draw.textbbox((0, 0), g, font=fnt)
        gw = bbox[2] - bbox[0]
        draw.text((x - gw // 2, y + i * step_y), g, font=fnt, fill=fill)

def draw_dashed_line(draw, p0, p1, fill, width=3, dash=18, gap=12):
    x0, y0 = p0; x1, y1 = p1
    dist = math.hypot(x1 - x0, y1 - y0)
    if dist < 1: return
    dx, dy = (x1 - x0) / dist, (y1 - y0) / dist
    cur = 0
    while cur < dist:
        nx = min(dist, cur + dash)
        draw.line([(x0 + dx * cur, y0 + dy * cur), (x0 + dx * nx, y0 + dy * nx)], fill=fill, width=width)
        cur += dash + gap

def draw_reg_cross(draw, cx, cy, r=28, fill=VELLUM, width=3):
    draw.line([(cx - r, cy), (cx + r, cy)], fill=fill, width=width)
    draw.line([(cx, cy - r), (cx, cy + r)], fill=fill, width=width)
    draw.ellipse([cx - r * 0.45, cy - r * 0.45, cx + r * 0.45, cy + r * 0.45], outline=fill, width=max(1, width - 1))

def draw_brass_heart_pin(draw, cx, cy, scale=1.0, angle_deg=0, color=BRASS, ink=MIDNIGHT):
    # Render on oversampled temp canvas and paste rotated
    S = int(420 * scale)
    tmp = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    td = ImageDraw.Draw(tmp)
    m = S // 2
    # Lower spine + upper needle
    td.line([(m - int(130*scale), m + int(16*scale)), (m + int(90*scale), m + int(16*scale))], fill=ink, width=int(18*scale))
    td.line([(m - int(130*scale), m + int(16*scale)), (m + int(90*scale), m + int(16*scale))], fill=color, width=int(10*scale))
    td.line([(m - int(130*scale), m - int(14*scale)), (m + int(90*scale), m - int(14*scale))], fill=ink, width=int(16*scale))
    td.line([(m - int(130*scale), m - int(14*scale)), (m + int(90*scale), m - int(14*scale))], fill=color, width=int(8*scale))
    # Coil
    r = int(24 * scale)
    td.ellipse([m - int(130*scale) - r, m - r, m - int(130*scale) + r, m + r], fill=color, outline=ink, width=int(5*scale))
    # Heart clasp polygon
    hx, hy = m + int(105 * scale), m + int(2 * scale)
    pts = []
    for deg in range(0, 360, 10):
        t = math.radians(deg)
        px = 16 * (math.sin(t) ** 3)
        py = -(13 * math.cos(t) - 5 * math.cos(2*t) - 2 * math.cos(3*t) - math.cos(4*t))
        pts.append((hx + px * 2.5 * scale, hy + py * 2.5 * scale))
    td.polygon(pts, fill=color, outline=ink)
    td.line(pts + [pts[0]], fill=ink, width=int(5*scale))
    rot = tmp.rotate(angle_deg, resample=Image.BICUBIC, expand=True)
    return rot

# =====================================================================
# KEYFRAMES K01 - K12 (0:00.00 - 0:16.50)
# =====================================================================

def make_k01():
    """K01 | 0:00.00-0:00.70 | MACRO | 95% Midnight — Brass needle eye & carmine thread snapping taut"""
    im = Image.new("RGB", (W, H), MIDNIGHT)
    d = ImageDraw.Draw(im)
    # Subtle dark cobalt drafting ticks along top/bottom
    for x in range(80, W - 80, 80):
        d.line([(x, 0), (x, 22 if x % 320 == 0 else 12)], fill=COBALT, width=2)
        d.line([(x, H), (x, H - (22 if x % 320 == 0 else 12))], fill=COBALT, width=2)
    # Oversized vertical brass needle silhouette at right-third (x=1320)
    nx = 1320
    d.polygon([(nx - 16, -20), (nx + 16, -20), (nx + 9, H + 20), (nx - 9, H + 20)], fill=BRASS, outline=VELLUM)
    # Needle eye cutout dead-center vertically (y=540)
    d.rounded_rectangle([nx - 7, 455, nx + 7, 625], radius=7, fill=MIDNIGHT, outline=VELLUM, width=2)
    # Brilliant carmine thread snapping dead-horizontal across entire screen through the eye
    d.line([(0, 540), (nx - 6, 540)], fill=CARMINE, width=9)
    d.line([(nx + 6, 540), (W, 540)], fill=CARMINE, width=9)
    # Tension micro-spark ticks at needle eye
    for dy in (-32, 32):
        d.line([(nx - 48, 540 + dy), (nx - 18, 540 + dy // 2)], fill=VELLUM, width=2)
        d.line([(nx + 18, 540 + dy // 2), (nx + 48, 540 + dy)], fill=VELLUM, width=2)
    return im

def make_k02():
    """K02 | 0:00.70-0:01.40 | MACRO | Match-cut from needle eye -> Mizuki extreme macro eye + registration marks"""
    im = Image.new("RGB", (W, H), MIDNIGHT)
    eye = load_baked("k02_macro_eye")
    eye_r = ImageOps.fit(eye.convert("RGB"), (W, H), Image.LANCZOS)
    im.paste(eye_r, (0, 0))
    d = ImageDraw.Draw(im)
    # Oversized crisp white registration crosshairs framing the eye on the exact y=540 axis
    draw_reg_cross(d, 360, 540, r=52, fill=VELLUM, width=4)
    draw_reg_cross(d, W - 360, 540, r=52, fill=VELLUM, width=4)
    # Thin horizontal Carmine alignment hairline
    d.line([(0, 540), (280, 540)], fill=CARMINE, width=4)
    d.line([(W - 280, 540), (W, 540)], fill=CARMINE, width=4)
    d.rectangle([90, 76, W - 90, H - 76], outline=VELLUM, width=2)
    return im

def make_k03():
    """K03 | 0:01.40-0:02.10 | OVERHEAD | 3 finished Cobalt pattern pieces + 4th piece skewed off-register"""
    im = Image.new("RGB", (W, H), VELLUM)
    d = ImageDraw.Draw(im)
    # Cutting mat faint Cobalt grid
    for x in range(0, W, 64):
        d.line([(x, 0), (x, H)], fill=(224, 222, 224), width=1)
    for y in range(0, H, 64):
        d.line([(0, y), (W, y)], fill=(224, 222, 224), width=1)

    # 3 finished aligned pattern pieces (Kanade, Mafuyu, Ena)
    pw, ph = 350, 720
    for i, num in enumerate(("01", "02", "03")):
        x0 = 110 + i * 410
        y0 = 180
        d.rectangle([x0 + 10, y0 + 12, x0 + pw + 10, y0 + ph + 12], fill=(210, 206, 202))
        d.rectangle([x0, y0, x0 + pw, y0 + ph], fill=(252, 249, 244), outline=COBALT, width=4)
        # Inner seam allowance + pattern curve
        d.rectangle([x0 + 22, y0 + 22, x0 + pw - 22, y0 + ph - 22], outline=COBALT, width=2)
        d.arc([x0 - 80, y0 + 80, x0 + 240, y0 + 440], -60, 60, fill=COBALT, width=3)
        d.text((x0 + 36, y0 + 40), f"No.{num}", font=font(FONT_SERIF_B, 34), fill=COBALT)

    # 4th piece (Mizuki) — skewed +7 deg off-register, with Carmine basting fold peeking out
    p4 = Image.new("RGBA", (480, 820), (0, 0, 0, 0))
    p4d = ImageDraw.Draw(p4)
    p4d.rectangle([70, 50, 420, 770], fill=(252, 249, 244, 255), outline=MIDNIGHT, width=4)
    draw_dashed_line(p4d, (96, 80), (394, 80), CARMINE, width=5)
    draw_dashed_line(p4d, (96, 740), (394, 740), CARMINE, width=5)
    # Concealed dark fold corner peeking underneath
    p4d.polygon([(310, 50), (420, 50), (420, 175)], fill=MIDNIGHT)
    p4d.text((100, 100), "No.04", font=font(FONT_SERIF_B, 34), fill=CARMINE)
    p4_rot = p4.rotate(-7, resample=Image.BICUBIC, expand=True)
    im.paste(p4_rot, (1320, 110), p4_rot)
    return im

def make_k04():
    """K04 | 0:02.10-0:02.81 | MACRO | Overhead fingertips folding something concealed underneath 4th pattern"""
    im = Image.new("RGB", (W, H), VELLUM)
    d = ImageDraw.Draw(im)
    # Overhead cutting-mat grid
    for x in range(0, W, 80):
        d.line([(x, 0), (x, H)], fill=(224, 220, 214), width=1)
    for y in range(0, H, 80):
        d.line([(0, y), (W, y)], fill=(224, 220, 214), width=1)
    # Dark concealed mystery wedge peeking right under the fold
    d.polygon([(840, 420), (1460, 340), (1380, 620)], fill=MIDNIGHT)
    # Baked overhead folding hands shifted slightly right
    hands = load_baked("k04_macro_fold_hands")
    paste_scaled(im, hands, 1080, H + 10, 990)
    # Stark Midnight editorial left strip + crisp cropped kanji "秘" cleanly on top of left margin
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 240, H], fill=MIDNIGHT)
    d.text((-22, 110), "秘", font=font(FONT_SERIF_B, 340), fill=COBALT)
    draw_dashed_line(d, (290, 175), (1760, 175), CARMINE, width=4)
    return im

def make_k05():
    """K05 | 0:02.81-0:03.51 | MACRO IMPACT | 90% Carmine impact frame — Brass heart pin piercing vellum"""
    im = Image.new("RGB", (W, H), CARMINE)
    d = ImageDraw.Draw(im)
    # Bold diagonal Midnight-ink folded crease cutting through frame
    d.polygon([(0, H * 0.72), (W, H * 0.24), (W, H * 0.36), (0, H * 0.84)], fill=MIDNIGHT)
    # Sharp Vellum flash burst streaks around puncture point
    cx, cy = 960, 540
    for deg in (-145, -110, -45, 25, 65, 140):
        rad = math.radians(deg)
        d.line([(cx + math.cos(rad)*110, cy + math.sin(rad)*110),
                (cx + math.cos(rad)*520, cy + math.sin(rad)*520)], fill=VELLUM, width=6)
    # Giant brass heart-clasp safety pin slamming straight across the crease
    pin = draw_brass_heart_pin(d, cx, cy, scale=2.2, angle_deg=-22, color=BRASS, ink=MIDNIGHT)
    im.paste(pin, (cx - pin.width // 2, cy - pin.height // 2), pin)
    return im

def make_k06():
    """K06 | 0:03.51-0:04.21 | OVERHEAD TENSION | Thread pulls tight; whole grid physically distorts toward pin"""
    im = Image.new("RGB", (W, H), MIDNIGHT)
    d = ImageDraw.Draw(im)
    px, py = 720, 540  # Pin focal anchor (asymmetric left-of-center)

    def warp(x, y):
        dx, dy = x - px, y - py
        dist = math.hypot(dx, dy) + 1e-3
        pull = 180.0 * math.exp(-dist / 420.0)
        return (x - dx / dist * pull, y - dy / dist * pull)

    # Warped drafting grid physically pinching toward the brass pin
    for gx in range(0, W + 1, 96):
        pts = [warp(gx, gy) for gy in range(0, H + 1, 36)]
        d.line(pts, fill=COBALT, width=2)
    for gy in range(0, H + 1, 96):
        pts = [warp(gx, gy) for gx in range(0, W + 1, 36)]
        d.line(pts, fill=COBALT, width=2)

    # Taut carmine threads yanking from all 4 corners directly into the pin
    for corner in [(0, 120), (W, 80), (0, H - 140), (W, H - 90), (W, 540)]:
        d.line([corner, (px, py)], fill=CARMINE, width=6)

    pin = draw_brass_heart_pin(d, px, py, scale=1.25, angle_deg=-15, color=BRASS, ink=MIDNIGHT)
    im.paste(pin, (px - pin.width // 2, py - pin.height // 2), pin)
    return im

def make_k07():
    """K07 | 0:04.21-0:05.61 | EDITORIAL HERO COVER | Massive アイディスマイル intersecting profile + multiply planes"""
    im = Image.new("RGB", (W, H), VELLUM)
    d = ImageDraw.Draw(im)
    # Asymmetric editorial split: Left 45% Midnight ink, Right 55% Vellum
    split_x = 860
    d.rectangle([0, 0, split_x, H], fill=MIDNIGHT)

    # Split-color editorial title: Vellum on Midnight left, Midnight on Vellum right (razor-sharp across split!)
    f_big = font(FONT_SERIF_B, 210)
    left_layer = Image.new("RGB", (W, H), MIDNIGHT)
    ImageDraw.Draw(left_layer).text((64, 175), "アイディ", font=f_big, fill=VELLUM)
    ImageDraw.Draw(left_layer).text((64, 430), "スマイル", font=f_big, fill=CARMINE)
    right_layer = Image.new("RGB", (W, H), VELLUM)
    ImageDraw.Draw(right_layer).text((64, 175), "アイディ", font=f_big, fill=MIDNIGHT)
    ImageDraw.Draw(right_layer).text((64, 430), "スマイル", font=f_big, fill=CARMINE)
    im.paste(left_layer.crop((0, 0, split_x, H)), (0, 0))
    im.paste(right_layer.crop((split_x, 0, W, H)), (split_x, 0))

    # Hero asymmetrical editorial profile of Mizuki overlapping the split & typography
    prof = load_baked("k07_editorial_profile")
    paste_scaled(im, prof, 1360, H + 20, 1080)

    # Optical multiply overprint Cobalt & Carmine pattern blocks physically intersecting portrait & title
    multiply_rect(im, (720, 660, 1520, 880), COBALT, alpha=0.68)
    multiply_rect(im, (1480, 120, 1840, 440), CARMINE, alpha=0.55)

    d = ImageDraw.Draw(im)
    draw_dashed_line(d, (split_x, 40), (split_x, H - 40), BRASS, width=3)
    return im

def make_k08():
    """K08 | 0:05.61-0:06.35 | MACRO STILLNESS | Perfect smile (eyes cropped above), 1 loose thread slipping right"""
    im = Image.new("RGB", (W, H), VELLUM)
    # Full-bleed left-weighted tight lower-face smile crop
    smile = load_baked("k08_macro_smile_crop")
    paste_scaled(im, smile, 620, H + 10, 1070)
    d = ImageDraw.Draw(im)
    # Generous quiet negative space on right; ONE loose carmine thread slips out from collar tag to right edge
    y_thread = 760
    pts = [(740, y_thread), (1020, y_thread + 18), (1360, y_thread - 8), (1680, y_thread + 4), (W, y_thread)]
    d.line(pts, fill=CARMINE, width=7)
    return im

def make_k09():
    """K09 | 0:06.35-0:09.15 | OVERHEAD -> EDITORIAL | 交わる線と線 — Loose thread becomes first intersecting line"""
    im = Image.new("RGB", (W, H), MIDNIGHT)
    d = ImageDraw.Draw(im)
    # Bold Mondrian-style asymmetric editorial split driven by the exact y=760 thread from K08
    vx = 1140
    hy = 760
    d.rectangle([0, 0, vx, hy], fill=VELLUM)
    d.rectangle([vx, hy, W, H], fill=VELLUM)
    # Cropped editorial detail of Mizuki's profile in upper-right dark quadrant
    prof = load_baked("k07_editorial_profile")
    crop_box = (0, 0, prof.width, int(prof.height * 0.58))
    prof_top = prof.crop(crop_box)
    paste_scaled(im, prof_top, 1530, hy, 700)

    # Intersecting lines: Carmine thread horizontal (continuing from K08!) x Cobalt drafting vertical
    d = ImageDraw.Draw(im)
    d.line([(0, hy), (W, hy)], fill=CARMINE, width=10)
    d.line([(vx, 0), (vx, H)], fill=COBALT, width=10)
    draw_reg_cross(d, vx, hy, r=44, fill=BRASS, width=4)

    # Oversized crisp typography "交わる線と線"
    d.text((96, 260), "交わる", font=font(FONT_SERIF_B, 175), fill=MIDNIGHT)
    d.text((96, 480), "線と線", font=font(FONT_SERIF_B, 175), fill=CARMINE)
    return im

def make_k10():
    """K10 | 0:09.15-0:13.40 | EDITORIAL SPREAD | 着飾る大好きな アレコレソレ — Foreshortened hand + multiply blocks"""
    im = Image.new("RGB", (W, H), VELLUM)
    # Bold Cobalt & Carmine editorial magazine blocks on left
    multiply_rect(im, (70, 90, 680, 560), COBALT, alpha=0.88)
    multiply_rect(im, (420, 420, 880, 980), CARMINE, alpha=0.82)

    # Foreshortened hand reaching toward camera on right/center
    fg = load_baked("k10_foreshortened_hand")
    paste_scaled(im, fg, 1290, H + 10, 1040)

    # Giant editorial katakana & clean unobstructed lyric on left margin
    d = ImageDraw.Draw(im)
    d.text((100, 120), "アレコレ", font=font(FONT_MPLUS_B, 132), fill=VELLUM)
    d.text((100, 280), "ソレ", font=font(FONT_MPLUS_B, 160), fill=BRASS)
    d.text((96, 610), "着飾る", font=font(FONT_SERIF_B, 78), fill=MIDNIGHT)
    d.text((96, 705), "大好きな", font=font(FONT_SERIF_B, 78), fill=MIDNIGHT)
    draw_dashed_line(d, (70, 980), (1850, 980), MIDNIGHT, width=3)
    return im

def make_k11():
    """K11 | 0:13.40-0:15.16 | ENVIRONMENTAL WIDE | 80% Midnight + diagonal Vellum beam, Mizuki 18% of frame"""
    im = Image.new("RGB", (W, H), MIDNIGHT)
    d = ImageDraw.Draw(im)
    # Vast architectural Cobalt blueprint pattern sheets hanging in the dark upper space
    for i, bx in enumerate([220, 640, 1080, 1480]):
        d.rectangle([bx, -20, bx + 280, 520 + (i % 2) * 90], outline=COBALT, width=3)
        draw_dashed_line(d, (bx + 24, 40), (bx + 256, 40), COBALT, width=2)
        d.arc([bx + 40, 140, bx + 240, 380], 0, 180, fill=COBALT, width=2)

    # One stark diagonal Vellum light beam cutting down to lower-left floor
    d.polygon([(140, 0), (620, 0), (880, H), (260, H)], fill=VELLUM)
    # Single taut Carmine thread dropping from upper darkness down past Mizuki
    d.line([(540, 0), (540, H)], fill=CARMINE, width=3)

    # Small, quiet full-body Mizuki occupying ~22% height inside the light beam
    wide_m = load_baked("k11_env_wide_mizuki")
    paste_scaled(im, wide_m, 535, H - 70, 380)

    # Sparse vertical lyric floating cleanly in vast Midnight negative space on right
    d = ImageDraw.Draw(im)
    draw_vertical_text(d, "そう いつだって", 1560, 220, font(FONT_SERIF_B, 64), VELLUM, 88)
    return im

def make_k12():
    """K12 | 0:15.16-0:16.50 | EDITORIAL CLIMAX -> SILENCE | 譲れないアイデンティティ — Risograph silhouette split"""
    im = Image.new("RGB", (W, H), CARMINE)
    d = ImageDraw.Draw(im)
    # Stark Vellum right half
    d.rectangle([980, 0, W, H], fill=VELLUM)

    # Mizuki silhouette plate in pure Midnight ink shifted left (risograph registration offset!)
    prof = load_baked("k07_editorial_profile")
    alpha = prof.split()[3]
    sil = Image.new("RGBA", prof.size, MIDNIGHT + (0,))
    sil.putalpha(alpha)
    paste_scaled(im, sil, 860, H + 20, 1120)
    # Full-color Mizuki plate shifted +65px right overlapping the Vellum edge
    paste_scaled(im, prof, 955, H + 20, 1120)

    # Giant vertical poster typography intersecting frame
    d = ImageDraw.Draw(im)
    draw_vertical_text(d, "譲れない", 220, 130, font(FONT_SERIF_B, 130), VELLUM, 165)
    draw_vertical_text(d, "アイデンティティ", 1720, 74, font(FONT_MPLUS_B, 92), MIDNIGHT, 114)
    return im

MAKERS = [
    ("K01", "0:00.00-0:00.70 | MACRO | Needle & Carmine Thread", make_k01),
    ("K02", "0:00.70-0:01.40 | MACRO | Eye Match-Cut", make_k02),
    ("K03", "0:01.40-0:02.10 | OVERHEAD | 4 Pattern Pieces (4th Skewed)", make_k03),
    ("K04", "0:02.10-0:02.81 | MACRO | Fingertips Folding Secret", make_k04),
    ("K05", "0:02.81-0:03.51 | IMPACT | Carmine Flash & Brass Heart Pin", make_k05),
    ("K06", "0:03.51-0:04.21 | TENSION | Grid Warping Toward Pin", make_k06),
    ("K07", "0:04.21-0:05.61 | EDITORIAL | Hero Cover アイディスマイル", make_k07),
    ("K08", "0:05.61-0:06.35 | MACRO | Still Smile & Loose Thread", make_k08),
    ("K09", "0:06.35-0:09.15 | EDITORIAL | 交わる線と線", make_k09),
    ("K10", "0:09.15-0:13.40 | EDITORIAL | 着飾る大好きな アレコレソレ", make_k10),
    ("K11", "0:13.40-0:15.16 | ENV WIDE | そう いつだって", make_k11),
    ("K12", "0:15.16-0:16.50 | CLIMAX | 譲れないアイデンティティ", make_k12),
]

def main():
    cols, rows = 3, 4
    tw, th = 640, 360
    pad_x, pad_y, label_h = 24, 24, 34
    header_h = 84
    sheet_w = cols * tw + (cols + 1) * pad_x
    sheet_h = header_h + rows * (th + label_h) + (rows + 1) * pad_y

    sheet = Image.new("RGB", (sheet_w, sheet_h), (14, 13, 20))
    sd = ImageDraw.Draw(sheet)
    sd.text((pad_x, 22), "IDSMILE — SLICE 1 VISUAL STORYBOARD (0:00.00–0:16.50) | 「仮縫い / BASTING」 → VERSE 1A",
            font=font(FONT_SANS_B, 30), fill=VELLUM)

    f_lbl = font(FONT_SANS_B, 17)
    for idx, (kid, desc, fn) in enumerate(MAKERS):
        frame = fn()
        frame.save(OUT_DIR / f"{kid}.png", "PNG")
        thumb = frame.resize((tw, th), Image.LANCZOS)

        c = idx % cols
        r = idx // cols
        ox = pad_x + c * (tw + pad_x)
        oy = header_h + pad_y + r * (th + label_h + pad_y)
        sheet.paste(thumb, (ox, oy))
        sd.rectangle([ox, oy, ox + tw, oy + th], outline=(80, 84, 100), width=1)
        sd.text((ox + 4, oy + th + 6), f"{kid}  {desc}", font=f_lbl, fill=BRASS if kid in ("K01","K05","K07","K11","K12") else VELLUM)
        print(f"Rendered {kid}.png")

    contact_path = ROOT / "work" / "storyboard_slice1_contact_sheet.png"
    sheet.save(contact_path, "PNG")
    print(f"Saved contact sheet: {contact_path} ({sheet.size})")

if __name__ == "__main__":
    main()
