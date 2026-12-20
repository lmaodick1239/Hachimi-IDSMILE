#!/usr/bin/env python3
"""Generate measured grey orthographic geometry guides and Stage 1 prompt text files."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[3]
BOARD = ROOT / "art" / "design" / "board"
PROMPTS = ROOT / "art" / "design" / "prompts"
BOARD.mkdir(parents=True, exist_ok=True)
PROMPTS.mkdir(parents=True, exist_ok=True)

BG = (244, 239, 230)      # #F4EFE6
GRID = (220, 215, 206)
LINE = (130, 136, 150)
ACCENT = (184, 56, 94)

def draw_grid(draw, w, h, step=64):
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=GRID, width=1)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=GRID, width=1)

# 1. guide_props_atelier.png (1536x864 — 16:9 orthographic prop layout)
W, H = 1536, 864
im = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(im)
draw_grid(d, W, H, 64)

# Box 1 (Top-Left): Dressmaker shears (24cm long, closed horizontal)
d.rectangle([64, 64, 704, 384], outline=LINE, width=2)
# Blades (left) + pivot + asymmetric handles (right)
d.polygon([(110, 224), (430, 198), (430, 250)], outline=LINE, width=3)
d.ellipse([418, 212, 442, 236], outline=ACCENT, width=3)  # brass pivot
d.ellipse([470, 130, 650, 215], outline=LINE, width=3)    # large finger bow
d.ellipse([480, 235, 595, 315], outline=LINE, width=3)    # thumb bow

# Box 2 (Bottom-Left): Brass heart-clasp safety pin (closed & open) + spool/needle
d.rectangle([64, 448, 704, 800], outline=LINE, width=2)
# Closed pin
d.line([(120, 540), (360, 540)], fill=LINE, width=3)
d.line([(120, 565), (360, 565)], fill=LINE, width=3)
d.ellipse([105, 535, 135, 570], outline=LINE, width=3)    # spring coil
d.polygon([(355, 530), (390, 530), (402, 552), (372, 582), (345, 552)], outline=ACCENT, width=3)  # heart clasp
# Open pin (25 deg spring)
d.line([(120, 690), (360, 690)], fill=LINE, width=3)
d.line([(120, 690), (355, 625)], fill=ACCENT, width=3)
d.ellipse([105, 675, 135, 705], outline=LINE, width=3)
# Thread spool (right side of Box 2)
d.rectangle([490, 520, 630, 545], outline=LINE, width=3)
d.rectangle([508, 545, 612, 710], outline=ACCENT, width=3)
d.rectangle([490, 710, 630, 735], outline=LINE, width=3)
d.line([(460, 750), (655, 510)], fill=LINE, width=2)      # needle diagonal

# Box 3 (Right): Exposed wire crinoline dress-form (front elevation, 1:1 proportion)
d.rectangle([768, 64, 1472, 800], outline=LINE, width=2)
cx = 1120
# Neck finial + torso
d.rectangle([cx - 22, 100, cx + 22, 140], outline=LINE, width=3)
d.polygon([(cx - 85, 165), (cx + 85, 165), (cx + 60, 320), (cx - 60, 320)], outline=LINE, width=3)
# Crinoline wire cage hoops (5 horizontal ellipses + 5 vertical ribs)
for i, (y, rx) in enumerate([(345, 90), (420, 145), (500, 200), (585, 245), (675, 275)]):
    d.ellipse([cx - rx, y - 16, cx + rx, y + 16], outline=LINE, width=2)
for frac in (-1.0, -0.5, 0.0, 0.5, 1.0):
    d.line([(cx + int(60 * frac), 320), (cx + int(275 * frac), 675)], fill=LINE, width=2)
# Center stand pole & tripod base
d.line([(cx, 320), (cx, 760)], fill=LINE, width=4)
d.line([(cx - 90, 775), (cx + 90, 775)], fill=LINE, width=3)

im.save(BOARD / "guide_props_atelier.png")

# 2. guide_hands_atelier.png (1536x864 — 4 equal panels for calibrated teen hands)
im2 = Image.new("RGB", (W, H), BG)
d2 = ImageDraw.Draw(im2)
draw_grid(d2, W, H, 64)
panels = [
    (64, 64, 736, 400),
    (800, 64, 1472, 400),
    (64, 464, 736, 800),
    (800, 464, 1472, 800),
]
for (x0, y0, x1, y1) in panels:
    d2.rectangle([x0, y0, x1, y1], outline=LINE, width=2)
    # Wrist cuff anchor & palm proportion box (hand length ~16cm, cuff width ~6.5cm)
    d2.rectangle([x1 - 150, y0 + 110, x1 - 40, y0 + 230], outline=LINE, width=2)
    d2.ellipse([x0 + 180, y0 + 95, x1 - 150, y0 + 255], outline=ACCENT, width=2)

im2.save(BOARD / "guide_hands_atelier.png")

# Write ready-to-run Stage 1 prompt files
prompts = {
    "p02_25ji_vellum_cast.txt": """Generate a 16:9 landscape monochrome vellum-ink anime supporting-cast sheet:
Three distinct teenage girls standing side-by-side on one shared horizontal baseline at accurate relative heights:
1. LEFT — KANADE (~154 cm, shortest): slight slim posture, long straight pale-slate hair falling forward past her shoulders, oversized knit cardigan over plain dress, calm downcast eyes.
2. CENTER — MAFUYU (~162 cm, tallest): poised upright posture, dark-slate high ponytail swept back cleanly, neat crisp collar sweater and pleated skirt, composed level gaze.
3. RIGHT — ENA (~158 cm, medium): slim lively posture, short layered slate bob with one small side hair clip, stylish cropped jacket/blouse and skirt, expressive raised brow, holding a slim sketchbook.
STRICT PALETTE: ONLY carbon-ink (#1B1924) outlines, warm vellum-cream (#F4EFE6) light fills, and cool tailor's slate (#6E778C) flat cel shadows. ZERO color saturation, zero pink, zero glow.
BACKGROUND: flat uniform warm vellum cream (#F4EFE6), zero text, zero labels, zero ground shadows.""",
    "p03_hands_atelier.txt": """Attach ref_mizuki_turnaround.png FIRST and art/design/board/guide_hands_atelier.png SECOND.
Generate a 16:9 four-panel close-up hand reference sheet of the same teenage girl (Mizuki) matching her dark-charcoal cardigan cuffs and cream ruffled blouse sleeves:
- Top-left: right hand threading/holding a fine brass sewing needle (#D6B46C) with a single carmine thread (#B8385E).
- Top-right: right hand holding carbon-black and brass dressmaker shears (#1B1924 / #D6B46C) ready to snip.
- Bottom-left: thumb and forefinger pinching/unfastening a small brass heart-clasp safety pin (#D6B46C).
- Bottom-right: open slender hand gently pressing down the corner of a cream pattern sheet.
HANDS: slim teenage hands, narrow palm, four slender fingers and one thumb with simple rounded tips; no palm creases, no knuckle lines, no veins, at most one hard-edged flat shadow (#E5CDD0).
BACKGROUND: flat uniform warm vellum cream (#F4EFE6), zero text, zero labels.""",
    "p04_props_atelier.txt": """Attach art/design/board/guide_props_atelier.png as the exact orthographic geometry guide.
Generate a 16:9 clean flat-cel prop reference sheet matching the layout and proportions of the guide:
- Top-left: horizontal dressmaker shears (carbon-black #1B1924 asymmetric loop handles, matte pale-slate blades, one brass #D6B46C pivot screw).
- Bottom-left: small brass heart-clasp safety pin (#D6B46C, shown both closed and sprung open at 25 degrees) beside a wooden spool wound with carmine basting thread (#B8385E) and a fine brass needle.
- Right: standing vintage dressmaker mannequin torso with an exposed carbon-ink (#1B1924) wire crinoline hoop skirt cage over pale vellum (#F4EFE6).
STYLE: crisp even #1B1924 ink outlines, flat cel fills, ONE hard-edged #6E778C shadow per form, zero gradients, zero 3D metallic glow, zero text.
BACKGROUND: flat uniform warm vellum cream (#F4EFE6).""",
}
for name, body in prompts.items():
    (PROMPTS / name).write_text(body.strip() + "\n", encoding="utf-8")

print("Generated guide_props_atelier.png, guide_hands_atelier.png, and 3 Stage 1 prompt files.")
