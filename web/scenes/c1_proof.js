// IDSMILE — Chorus 1: 「重なる / THE REGISTRATION MACHINE」 (0:35.75–1:01.50)
// Rebuilt strictly around MY_MV_DESIGN_FLOW.md & exact measured FLAC onsets:
//   35.75–38.35s (外せない 秘め事): Hold close on the brass clasp + still fingers; Carmine thread
//                passes under her fingertips and straightens from gravity sag to taut horizontal,
//                dragging the punched registration hole onto exact (w/2, h/2) at 38.25s (-29.1 dB).
//   38.35–38.95s (2-hit pickup): Camera physically zooms THROUGH the punched hole (outgoing paper
//                scales outward around (w/2, h/2)), flipping the hole's r=34 bore into the exact
//                inner bore of the Registration Machine's center hub (zero flash, zero shake!).
//   38.95–42.05s (-4.0 dB release -> 惹かれあって存在 映すセカイ): Continuous lockP (0.55->1.00,
//                zero jump!) locks all 4 plates around the hub at 39.50s, dropping interior borders
//                so the 5TH IMAGE (one complete atelier dress) snaps unmistakably into view. HOLD.
//   42.05–42.56s (-3.6 dB snag at 42.30s): A snag lifts Plate IV's bottom-right corner, breaking
//                the print — and at 42.56s (M4) that exact snag PHYSICALLY TEARS the top & bottom
//                plates apart along the waist seam so 「共鳴らせたなら」 emerges inside the tear!

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3 } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";
import { drawBastingStitch } from "../lib/pattern.js";
import { getHideCharacters, drawPrintGrain, getGlyphVector } from "../lib/svg_mg.js";
import { drawPopLine, drawSlamWord, drawVerticalPop } from "../lib/kinetic_type.js";
import {
  drawRegistrationWheel,
  drawSprocketRail,
  drawBrassClamp,
  drawRegTarget,
  drawVectorBodiceDiagram,
  drawStillClaspFingers,
  drawCompleteGarmentPart,
  drawCurledCorner,
} from "../vectors/registration_machine.js";

export const C1_START = 35.75;
export const C1_END = 61.50;

export const C1_SHOTS = [
  { id: "M1", t0: 35.75, t1: 38.35, label: "Clasp & Fingers -> Hole Drags Center" },
  { id: "M2", t0: 38.35, t1: 38.95, label: "Camera Passes Through Punched Hole" },
  { id: "M3", t0: 38.95, t1: 42.56, label: "4 Plates Lock -> 5th Dress -> Snag" },
  { id: "M4", t0: 42.56, t1: 45.06, label: "Snag Tears Plates -> 共鳴らせたなら" },
  { id: "M5", t0: 45.06, t1: 51.05, label: "Clamp Pops Open -> Plate IV Slips" },
  { id: "M6", t0: 51.05, t1: 56.50, label: "Slipped Plate Becomes Vellum Shutter" },
  { id: "M7", t0: 56.50, t1: 61.50, label: "Thread Bridges the 4 Plates" },
];

export const C1_ASSETS = [
  "p0_heart_pin",
  "mizuki_pin_hesitate",
  "c1_plate_kanade",
  "c1_plate_mafuyu",
  "c1_plate_ena",
  "c1_plate_mizuki",
  "s2_smile_bright",
  "s2_smile_strained",
];

const VERT_MAP = { "ー": "｜", "（": "︵", "）": "︶", "「": "﹁", "」": "﹂" };
const HOLE_R = 34; // Exact shared radius between M1's punched hole and M2/M3's hub inner bore!

function easeInOut3(x) {
  const u = clamp01(x);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

/**
 * Single continuous lock progress across M2 -> M3 so there is ZERO jump at 38.95s!
 * - 38.35..38.95s: 0.00 -> 0.55
 * - 38.95..39.50s: 0.55 -> 1.00 (locks cleanly on the 39.50s -3.4 dB snare!)
 * - >= 39.50s:     1.00 (pure HOLD)
 */
function computeLockP(t) {
  if (t <= 38.35) return 0;
  if (t < 38.95) return easeInOut3((t - 38.35) / 0.60) * 0.55;
  if (t < 39.50) return 0.55 + easeOut3((t - 38.95) / 0.55) * 0.45;
  return 1.0;
}

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1, flipX = false) {
  if (!img || alpha <= 0 || getHideCharacters()) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  ctx.save();
  ctx.globalAlpha = alpha;
  if (flipX) {
    ctx.translate(cx, bottomY);
    ctx.scale(-1, 1);
    ctx.drawImage(img, -dw / 2, -targetH, dw, targetH);
  } else {
    ctx.drawImage(img, cx - dw / 2, bottomY - targetH, dw, targetH);
  }
  ctx.restore();
}

function drawVerticalChars(ctx, text, x, y, stepY, fontStr, color, alpha = 1) {
  ctx.save();
  ctx.font = fontStr;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.globalAlpha = alpha;
  const chars = [...text];
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(VERT_MAP[chars[i]] || chars[i], x, y + i * stepY);
  }
  ctx.restore();
}

function drawAnchoredBar(ctx, text, x, y, fontStr, bg, fg, accent = PALETTE.CARMINE, align = "left") {
  ctx.save();
  ctx.font = fontStr;
  const m = ctx.measureText(text);
  const padX = 30;
  const h = 76;
  const w = m.width + padX * 2 + 12;
  const bx = align === "center" ? x - w / 2 : (align === "right" ? x - w : x);
  ctx.fillStyle = bg;
  ctx.fillRect(bx, y, w, h);
  if (accent) {
    ctx.fillStyle = accent;
    ctx.fillRect(bx, y, 10, h);
  }
  ctx.fillStyle = fg;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, bx + 10 + padX, y + h / 2);
  ctx.restore();
}

/**
 * Draw Pre-Chorus 1 (M1, 35.75–38.35s): CRYSTAL-CLEAR CLASP TENSION!
 *   - Opens on a crisp, dramatic close-up of Mizuki hesitating over her chest clasp (35.75–36.75s)
 *     cross-dissolving cleanly onto the brightly lit, unmistakable Brass Heart Clasp (p0_heart_pin).
 *   - 3 colored threads representing her 3 friends (Cobalt, Vellum, Brass) pull taut from the frame
 *     edges straight into the Carmine-threaded heart clasp — building clear visual tension until
 *     the center brass eyelet locks at (w/2, h/2) and opens directly into M2's Registration Machine!
 */
function drawClaspHoldScene(ctx, t, w, h, A, holeX, holeY, showLyric = true) {
  const u = clamp01((t - 35.75) / 2.50);
  const taut = easeInOut3(u);
  const pinReveal = easeInOut3(clamp01((t - 36.15) / 0.85));

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // 1. Opening beat (35.75–36.90s): Mizuki hesitating over the clasp in warm spotlight
  if (pinReveal < 0.99 && A.mizuki_pin_hesitate && !getHideCharacters()) {
    ctx.save();
    const sc = 1.05 + u * 0.25;
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(-w * 0.5, -h * 0.5);
    drawSprite(ctx, A.mizuki_pin_hesitate, w * 0.50, h + 40, 1120, (1 - pinReveal) * 0.92);
    ctx.restore();
  }

  // 2. Brightly lit, razor-sharp illustrated Brass Heart Clasp on folded vellum!
  if (A.p0_heart_pin && !getHideCharacters()) {
    ctx.save();
    const sc = Math.max(w / A.p0_heart_pin.width, h / A.p0_heart_pin.height) * (1.02 + taut * 0.14);
    const dw = A.p0_heart_pin.width * sc;
    const dh = A.p0_heart_pin.height * sc;
    ctx.globalAlpha = 0.28 + pinReveal * 0.70;
    ctx.drawImage(A.p0_heart_pin, (w - dw) / 2, (h - dh) / 2, dw, dh);
    // Gentle outer edge vignette ONLY (keeps center brass clasp bright & 100% readable!)
    const vg = ctx.createRadialGradient(w / 2, h / 2, 280, w / 2, h / 2, w * 0.62);
    vg.addColorStop(0, "rgba(18, 17, 26, 0.0)");
    vg.addColorStop(1, "rgba(18, 17, 26, 0.82)");
    ctx.globalAlpha = 1;
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // 3. Official Niigo member threads (Kanade #BB6588, Mafuyu #8889CC, Ena #CCAA87, Mizuki #E4A8CA) pulling taut!
  const cx = w * 0.50;
  const cy = h * 0.50;
  const sag = (1 - taut) * 110;
  const threads = [
    { x0: -20,    y0: h * 0.22, col: PALETTE.NIIGO_KANADE, tIn: 36.20 },
    { x0: w + 20, y0: h * 0.22, col: PALETTE.NIIGO_MAFUYU, tIn: 36.55 },
    { x0: -20,    y0: h * 0.78, col: PALETTE.NIIGO_ENA,    tIn: 36.90 },
    { x0: w + 20, y0: h * 0.78, col: PALETTE.NIIGO_MIZUKI, tIn: 35.75 },
  ];

  ctx.save();
  ctx.lineCap = "round";
  for (const th of threads) {
    if (t < th.tIn) continue;
    const p = easeOut3(clamp01((t - th.tIn) / 0.55));
    const ex = th.x0 + (cx - th.x0) * p;
    const ey = th.y0 + (cy - th.y0) * p;
    const mx = (th.x0 + ex) * 0.5;
    const my = (th.y0 + ey) * 0.5 + sag * (1 - p * 0.3);
    ctx.strokeStyle = th.col;
    ctx.lineWidth = th.col === PALETTE.CARMINE ? 5.5 : 3.5;
    ctx.beginPath();
    ctx.moveTo(th.x0, th.y0);
    ctx.quadraticCurveTo(mx, my, ex, ey);
    ctx.stroke();
  }
  ctx.restore();

  // 4. Crisp brass aperture ring locking onto center (w/2, h/2) right before M2 zooms through!
  const ringP = easeOut3(clamp01((t - 37.35) / 0.90));
  if (ringP > 0.01) {
    const r = HOLE_R + (1 - ringP) * 90;
    ctx.save();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 3.5;
    ctx.globalAlpha = ringP;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, HOLE_R * ringP, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Quiet pop-in lyric for 外せない 秘め事 — fades completely before M2 starts!
  if (showLyric && t >= 36.02 && t < 38.30) {
    drawPopLine(ctx, "外せない　秘め事", t, 36.02, w / 2, h - 104, {
      font: "700 54px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.055,
      tEnd: 37.95,
      exitDur: 0.35,
    });
  }
}

/**
 * Giant Registration Machine (used continuously across M2 -> M3 -> M4!):
 * - lockP: 0..1 plates converging onto center hub (w/2, h/2)
 * - locked01: 0..1 unified 5th-image gestalt snap (bold dress fill + interior borders dissolve!)
 * - snagP: 0..1 bottom-right corner of Plate IV curls up & lifts on 42.30s
 * - tearSplit: 0..1 (in M4) snag rips top & bottom plates apart so 共鳴らせたなら emerges in the tear!
 */
function drawRegistrationWorld(ctx, t, w, h, A, opts = {}) {
  const { lockP = 1, locked01 = 0, snagP = 0, tearSplit = 0 } = opts;
  const hubX = w * 0.50;
  const hubY = h * 0.50;
  const railH = 38;

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // Subtle low-contrast sprocket rails so they frame quietly without competing with the 4 plates
  ctx.save();
  ctx.globalAlpha = 0.48;
  drawSprocketRail(ctx, 0, 0, w, railH, (t - 38.35) * 48);
  drawSprocketRail(ctx, 0, h - railH, w, railH, -(t - 38.35) * 48);
  ctx.restore();

  const padX = 56;
  const topY = railH + 16;
  const totalW = w - padX * 2;
  const totalH = h - railH * 2 - 32;
  const qw = totalW / 2;
  const qh = totalH / 2;

  const travel = 1 - lockP;
  const sepX = travel * 360;
  const sepY = travel * 220;

  // Horizontal tear opening in M4 caused directly by Plate IV's snag!
  const tearY = tearSplit * 88;
  const snagShiftX = snagP * 18 + tearSplit * 22;
  const snagShiftY = snagP * 14 + tearSplit * 18;
  const snagCurl = snagP * 155 * (1 - tearSplit * 0.35);

  const quadrants = [
    {
      id: "TL", x: padX - sepX, y: topY - sepY - tearY, col: PALETTE.NIIGO_KANADE, tint: "#F6ECEF",
      pat: A.pat_kanade_cobalt, img: A.kanade_reaching_soft || A.c1_plate_kanade,
      imgX: 0.24, targetH: qh * 1.24, bottomOff: qh * 0.34, flipX: true, vIdx: 0,
    },
    {
      id: "TR", x: padX + qw + sepX, y: topY - sepY - tearY, col: PALETTE.NIIGO_MAFUYU, tint: "#ECECF8",
      pat: A.pat_mafuyu_cobalt, img: A.mafuyu_gentle_side || A.c1_plate_mafuyu,
      imgX: 0.76, targetH: qh * 1.26, bottomOff: qh * 0.34, flipX: false, vIdx: 1,
    },
    {
      id: "BL", x: padX - sepX, y: topY + qh + sepY + tearY, col: PALETTE.NIIGO_ENA, tint: "#F7F1E8",
      pat: A.pat_ena_cobalt, img: A.cast_ena || A.c1_plate_ena,
      imgX: 0.24, targetH: qh * 1.78, bottomOff: qh * 0.86, flipX: false, vIdx: 2,
    },
    {
      id: "BR", x: padX + qw + sepX + snagShiftX, y: topY + qh + sepY + tearY + snagShiftY, col: PALETTE.NIIGO_MIZUKI, tint: "#FAF0F5",
      pat: A.pat_mizuki_cobalt, img: A.mizuki_v1b_reach_forward || A.c1_plate_mizuki,
      imgX: 0.76, targetH: qh * 1.28, bottomOff: qh * 0.34, flipX: false, vIdx: 3, isMizuki: true,
    },
  ];

  // Brass rail tracks behind moving plates
  ctx.save();
  ctx.strokeStyle = "rgba(198, 163, 92, 0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, hubY); ctx.lineTo(w - padX, hubY);
  ctx.moveTo(hubX, topY); ctx.lineTo(hubX, h - topY);
  ctx.stroke();
  ctx.restore();

  for (const q of quadrants) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(q.x, q.y, qw, qh);
    ctx.clip();

    // Color-tinted luminous vellum plate (brightens warmly when locked01 ignites the lightbox!)
    ctx.fillStyle = q.tint;
    ctx.fillRect(q.x, q.y, qw, qh);

    // Real baked cobalt garment blueprint printed directly onto each plate!
    if (q.pat) {
      ctx.save();
      ctx.globalAlpha = 0.22 + locked01 * 0.08;
      const psc = Math.max(qw / q.pat.width, qh / q.pat.height) * 0.92;
      const pw = q.pat.width * psc, ph = q.pat.height * psc;
      ctx.drawImage(q.pat, q.x + (qw - pw) / 2, q.y + (qh - ph) / 2, pw, ph);
      ctx.restore();
    }

    // Outer wing content: Unified paper-embedded cast poses (consistent contact shadow + print warmth!)
    if (q.img && !getHideCharacters()) {
      const sc = q.targetH / q.img.height;
      const dw = q.img.width * sc;
      const cx = q.x + qw * q.imgX;
      const by = q.y + qh + q.bottomOff;
      ctx.save();
      ctx.globalAlpha = 0.90;
      ctx.shadowColor = "rgba(18, 17, 26, 0.22)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetX = q.id.endsWith("L") ? 5 : -5;
      ctx.shadowOffsetY = 6;
      if (q.flipX) {
        ctx.translate(cx, by);
        ctx.scale(-1, 1);
        ctx.drawImage(q.img, -dw / 2, -q.targetH, dw, q.targetH);
      } else {
        ctx.drawImage(q.img, cx - dw / 2, by - q.targetH, dw, q.targetH);
      }
      ctx.restore();

      // Unified vellum paper-print multiply wash so character whitepoints match the paper & blueprint!
      ctx.save();
      ctx.globalCompositeOperation = "multiply";
      ctx.globalAlpha = 0.26;
      ctx.fillStyle = q.tint;
      ctx.fillRect(q.x, q.y, qw, qh);
      ctx.restore();
    } else {
      const wingX = q.id.endsWith("L") ? q.x + 24 : q.x + qw - 340;
      drawVectorBodiceDiagram(ctx, wingX, q.y + 16, 316, qh - 32, q.col, q.vIdx);
    }

    // Warm lightbox radial glow igniting from the center hub when locked01 -> 1!
    const localHubX = q.id.endsWith("L") ? q.x + qw : q.x;
    const localHubY = q.id.startsWith("T") ? q.y + qh : q.y;
    if (locked01 > 0.02) {
      const lg = ctx.createRadialGradient(localHubX, localHubY, 18, localHubX, localHubY, 520);
      lg.addColorStop(0, `rgba(255, 244, 218, ${0.72 * locked01})`);
      lg.addColorStop(0.55, `rgba(223, 46, 102, ${0.14 * locked01})`);
      lg.addColorStop(1, "rgba(255, 240, 212, 0)");
      ctx.fillStyle = lg;
      ctx.fillRect(q.x, q.y, qw, qh);
    }

    // Subtle architectural dress-form embroidery lines (no cartoonish solid vector dress!)
    ctx.save();
    ctx.globalAlpha = 0.24 + locked01 * 0.22;
    drawCompleteGarmentPart(ctx, localHubX, localHubY, 1.18, q.col, 0.55, locked01 * 0.35 * (1 - tearSplit * 0.6));
    ctx.restore();

    // Clean outer perimeter color-coded registration bar
    ctx.fillStyle = q.col;
    ctx.fillRect(q.x, q.id.startsWith("T") ? q.y : q.y + qh - 8, qw, 8);
    ctx.restore();

    // Crisp stained-glass seam divider: softens on lock, flashes Carmine on Mizuki's snag!
    const borderAlpha = Math.max(0.18, 1 - locked01 * 0.72 + snagP * 0.80 + tearSplit * 0.88);
    ctx.save();
    ctx.globalAlpha = Math.min(1, borderAlpha);
    ctx.strokeStyle = (q.isMizuki && snagP > 0.1) ? PALETTE.CARMINE : q.col;
    ctx.lineWidth = (q.isMizuki && snagP > 0.1) ? 5 : 2.5;
    ctx.strokeRect(q.x, q.y, qw, qh);
    ctx.restore();

    // Physical curled/lifted bottom-right corner on Mizuki's plate!
    if (q.isMizuki && snagCurl > 1) {
      drawCurledCorner(ctx, q.x + qw, q.y + qh, snagCurl * 1.15, PALETTE.COBALT);
      ctx.save();
      ctx.strokeStyle = PALETTE.CARMINE;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(q.x + qw - snagCurl * 1.0, q.y + qh - snagCurl * 1.0);
      ctx.lineTo(w + 20, q.y + qh - snagCurl * 1.60);
      ctx.stroke();
      ctx.restore();
    }
  }

  // CENTER HUB WHEEL — inner bore matches HOLE_R = 34px on entry, then settles cleanly into waist clasp!
  // (Removed competing outer dashed halo rings so the 5th-image dress itself is the sole hero on lock!)
  if (tearSplit < 0.85) {
    const hubR = 45 - locked01 * 7; // 45 * 0.76 = 34.2px exact bore match to HOLE_R = 34 on M2 entry!
    const hubSpin = (1 - lockP) * 0.9 - snagP * 0.35;
    drawRegistrationWheel(ctx, hubX, hubY, hubR, hubSpin, {
      teeth: 18,
      ink: PALETTE.BRASS,
      darkInk: PALETTE.MIDNIGHT,
      accent: PALETTE.CARMINE,
      alpha: (1 - tearSplit) * 0.96,
    });
  }

  // Only keep the story-driving bottom-right clamp (pops open on the 42.30s snag so the cause is unmistakable!)
  const clampOpen = 1 - easeOut3(clamp01((lockP - 0.65) / 0.35));
  drawBrassClamp(ctx, w - padX - 8, h - topY - 22 + tearY, Math.max(clampOpen, snagP, tearSplit), -1, 0.95);
}

// ---------------------------------------------------------------------------
// M1 (0:35.75–0:38.35): Still Fingers on Clasp -> Thread Drags Hole to Center
// ---------------------------------------------------------------------------
function drawM1(ctx, t, w, h, A) {
  const u = clamp01((t - 35.75) / 2.50);
  const p = easeInOut3(u);
  const holeX = w * 0.18 + (w * 0.50 - w * 0.18) * p;
  drawClaspHoldScene(ctx, t, w, h, A, holeX, h * 0.50, true);
}

// ---------------------------------------------------------------------------
// M2 (0:38.35–0:38.95): REAL CAMERA-THROUGH-HOLE MATCH-CUT!
// Outgoing clasp+paper scales OUTWARD around (w/2, h/2) so the punched hole rim
// physically rushes past the camera lens, flipping into the Registration Hub!
// ---------------------------------------------------------------------------
function drawM2(ctx, t, w, h, A) {
  const u = clamp01((t - 38.35) / 0.60);
  // True camera zoom-through factor: 1.0 -> ~36x so HOLE_R (34px) expands cleanly past corners!
  const zoom = 1 + Math.pow(u, 2.3) * 35;
  const apertureR = HOLE_R * zoom;

  // 1. Incoming Registration Machine rendered live INSIDE the fixed-center hole (continuous lockP!)
  const lockP = computeLockP(t);
  drawRegistrationWorld(ctx, t, w, h, A, { lockP, locked01: 0, snagP: 0, tearSplit: 0 });

  // 2. Outgoing Clasp+Fingers+Vellum layer punched with an even-odd hole & SCALED OUTWARD past the lens!
  if (apertureR < Math.hypot(w / 2, h / 2) + 80) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.arc(w / 2, h / 2, apertureR, 0, Math.PI * 2, true);
    ctx.clip("evenodd");

    ctx.translate(w / 2, h / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-w / 2, -h / 2);
    drawClaspHoldScene(ctx, 38.35, w, h, A, w / 2, h / 2, false);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// M3 (0:38.95–0:42.56): Continuous Lock (0.55->1.00) -> 5th Dress HOLD -> 42.30s Snag!
// ---------------------------------------------------------------------------
function drawM3(ctx, t, w, h, A) {
  const lockP = computeLockP(t);
  // 5th-image gestalt snaps cleanly on the 39.50s (-3.4 dB) snare hit!
  const locked01 = t >= 39.42 ? easeOut3(clamp01((t - 39.42) / 0.22)) : 0;
  // On 42.30s (-3.6 dB), snag lifts Plate IV's bottom-right corner!
  const snagP = t >= 42.05 ? easeOut3(clamp01((t - 42.05) / 0.48)) : 0;

  drawRegistrationWorld(ctx, t, w, h, A, { lockP, locked01, snagP, tearSplit: 0 });

  if (t >= 39.21) {
    drawPopLine(ctx, "惹かれあって　存在　映すセカイ", t, 39.21, w * 0.50, h - 94, {
      font: "700 56px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.04,
      accentBar: { bg: "rgba(18, 17, 26, 0.92)", accent: PALETTE.CARMINE, padX: 44, padY: 16 },
    });
  }
}

// ---------------------------------------------------------------------------
// M4 (0:42.56–0:45.06): DIRECT CONSEQUENCE OF THE SNAG!
// Plate IV's snag rips the top & bottom plates wide open along the waist seam so
// 「共鳴らせたなら」 slams across the torn Midnight void with live racing stitches!
// ---------------------------------------------------------------------------
function drawM4(ctx, t, w, h, A) {
  const local = t - 42.56;
  const tearSplit = easeOut3(clamp01(local / 0.34));

  drawRegistrationWorld(ctx, t, w, h, A, {
    lockP: 1.0,
    locked01: 1.0 - tearSplit * 0.7,
    snagP: 1.0,
    tearSplit,
  });

  // Wide torn horizontal waist seam reveals Midnight void, racing stitches & counter-rotating brass gears!
  const bandH = tearSplit * 168;
  if (bandH > 2) {
    const midY = h / 2 - bandH / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, midY, w, bandH);
    ctx.clip();

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, midY, w, bandH);
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillRect(0, midY, w, 4);
    ctx.fillRect(0, midY + bandH - 4, w, 4);

    // Live horizontal Brass basting stitches racing across top & bottom of the torn seam (clean — no extra gears!)
    drawBastingStitch(ctx, 0, midY + 18, w, midY + 18, easeOut3(clamp01(local / 0.65)), PALETTE.BRASS);
    drawBastingStitch(ctx, w, midY + bandH - 18, 0, midY + bandH - 18, easeOut3(clamp01(local / 0.65)), PALETTE.BRASS);

    drawSlamWord(ctx, "共鳴らせたなら", t, 42.56, w / 2 - 40, h / 2, {
      font: "900 76px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      scaleFrom: 1.36,
    });
    if (t >= 43.65) {
      drawPopLine(ctx, "（ならせたなら）", t, 43.65, w / 2 + 410, h / 2 + 4, {
        font: "900 34px 'EditorialBlack', sans-serif",
        color: PALETTE.CARMINE,
        stagger: 0.035,
      });
    }
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// M5 (0:45.06–0:51.05): CLEAR EMOTIONAL SEPARATION — 「このままで 居られるかな」
//   - Left half: The 3 friends (Kanade, Mafuyu, Ena) clearly visible in warm Cobalt-Vellum light!
//   - Right half: Mizuki's sunlit plate physically SLIPPING AWAY from them across a widening Midnight gap!
//   - A taut Carmine thread stretches across the growing gap; at 48.20s (居られるかな) her smile
//     snaps to strained as a cool shadow sweeps across her eyes.
// ---------------------------------------------------------------------------
function drawM5(ctx, t, w, h, A) {
  const local = t - 45.06;
  const slip = easeInOut3(clamp01((local - 0.35) / 3.6));
  const popP = t >= 48.20 ? easeOut3(clamp01((t - 48.20) / 0.45)) : 0;
  const settle = t >= 50.30 ? easeInOut3((t - 50.30) / 0.75) : 0;
  const rot = (slip * 0.042 + popP * 0.018) * (1 - settle);

  const railH = 44;

  // Deep Midnight studio void behind the two separating halves
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // 1. LEFT HALF: Warm Cobalt-illuminated atelier panel with the 3 friends CLEARLY visible!
  const leftW = 860 - slip * 42 * (1 - settle);
  ctx.save();
  ctx.beginPath();
  ctx.rect(36, railH + 16, leftW - 36, h - railH * 2 - 32);
  ctx.clip();

  const bgL = ctx.createLinearGradient(0, railH, leftW, h - railH);
  bgL.addColorStop(0, "#1D2B4F");
  bgL.addColorStop(0.6, "#25365E");
  bgL.addColorStop(1, "#161E38");
  ctx.fillStyle = bgL;
  ctx.fillRect(36, railH + 16, leftW - 36, h - railH * 2 - 32);

  if (A.pat_kanade_cobalt) {
    drawBlueprint(ctx, A.pat_kanade_cobalt, leftW * 0.5, h * 0.50, h - railH * 2, 0.18);
  }

  // All 3 friends clearly readable (not muddy ghosts!), drifting slightly left as the gap widens
  const friendAlpha = 0.88 - popP * 0.14;
  const drift = slip * 26 * (1 - settle);
  drawSprite(ctx, A.kanade_reaching_soft || A.cast_kanade, 195 - drift, h - railH + 55, 680, friendAlpha, true);
  drawSprite(ctx, A.mafuyu_gentle_side || A.cast_mafuyu,   445 - drift * 0.6, h - railH + 55, 690, friendAlpha);
  drawSprite(ctx, A.cast_ena,                              690 - drift * 0.3, h - railH + 340, 1020, friendAlpha);

  // Clean top vignette ONLY behind the lyric bar so the friends stay bright & legible
  const topV = ctx.createLinearGradient(0, railH + 16, 0, railH + 220);
  topV.addColorStop(0, "rgba(18, 17, 26, 0.72)");
  topV.addColorStop(1, "rgba(18, 17, 26, 0)");
  ctx.fillStyle = topV;
  ctx.fillRect(36, railH + 16, leftW - 36, 220);
  ctx.restore();

  // Brass trim framing the 3 friends' panel
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(36, railH + 16, leftW - 36, h - railH * 2 - 32);

  // Subtle sprocket rails (low-contrast framing)
  ctx.save();
  ctx.globalAlpha = 0.45;
  drawSprocketRail(ctx, 0, 0, w, railH, (t - 38.35) * 48);
  drawSprocketRail(ctx, 0, h - railH, w, railH, -(t - 38.35) * 48);
  ctx.restore();

  // 2. RIGHT HALF: Mizuki's sunlit plate physically slipping rightward & tilting away across the widening gap!
  const cx = 1320 + (slip * 68 + popP * 22) * (1 - settle);
  const cy = h * 0.50 + slip * 18 * (1 - settle);
  const pw = 860, ph = h - railH * 2 - 28;

  // Taut Carmine thread stretching visibly across the widening dark gap between the 3 friends and Mizuki!
  const leftEdgeX = leftW;
  const rightEdgeX = cx - pw / 2;
  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 4.5 + popP * 2;
  ctx.beginPath();
  ctx.moveTo(leftEdgeX - 40, h * 0.54);
  ctx.lineTo(rightEdgeX + 40, h * 0.52);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.62)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetX = -14;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
  ctx.restore();

  ctx.beginPath();
  ctx.rect(-pw / 2, -ph / 2, pw, ph);
  ctx.clip();

  const plateGrad = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2);
  plateGrad.addColorStop(0, popP > 0.2 ? "#EFE8EE" : "#FAF3EA");
  plateGrad.addColorStop(1, popP > 0.2 ? "#E5DCE6" : "#F3E6E9");
  ctx.fillStyle = plateGrad;
  ctx.fillRect(-pw / 2, -ph / 2, pw, ph);

  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, 0, 0, ph * 1.02, 0.26);
  }

  // Mizuki expression shifts cleanly on 48.20s (「居られるかな」)
  const expr = t < 48.20 ? A.s2_smile_bright : A.s2_smile_strained;
  drawSprite(ctx, expr, 0, ph / 2 + 24, ph * 1.02, 1.0);

  if (popP > 0.01) {
    const sg = ctx.createLinearGradient(0, -ph / 2, 0, ph * 0.15);
    sg.addColorStop(0, `rgba(24, 28, 52, ${0.34 * popP})`);
    sg.addColorStop(1, "rgba(24, 28, 52, 0)");
    ctx.fillStyle = sg;
    ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
  }
  ctx.restore();

  // Outer Carmine border
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 4;
  ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);
  ctx.restore();

  // High-contrast Editorial Lyrics anchored cleanly across the top-left of the friends panel
  drawPopLine(ctx, "このままで", t, 45.06, 280, 128, {
    font: "700 72px 'EditorialSerif', serif",
    color: PALETTE.VELLUM,
    stagger: 0.055,
    accentBar: { bg: "rgba(18, 17, 26, 0.88)", accent: PALETTE.NIIGO_MIZUKI, padX: 30, padY: 14 },
  });
  if (t >= 47.60) {
    drawPopLine(ctx, "居られるかな", t, 47.60, 445, 224, {
      font: "700 62px 'EditorialSerif', serif",
      color: PALETTE.CARMINE,
      stagger: 0.05,
      accentBar: { bg: "rgba(18, 17, 26, 0.90)", accent: PALETTE.CARMINE, padX: 30, padY: 14 },
    });
  }
}

// ---------------------------------------------------------------------------
// M6 (0:51.05–0:56.50): UNMISTAKABLE 「とうせんぼ」 VELLUM BARRIER SWEEP!
//   - On 「淡い期待にとうせんぼ」 (51.05s): Mizuki's frosted vellum pattern barrier SWEEPS boldly
//     from right to left (x = 960 -> 460), physically BLOCKING the 3 friends behind translucent paper!
//   - On 「塞いで曖昧 知らん顔」 (53.61s): A bold Carmine basting-stitch seal locks the barrier edge
//     while Mizuki holds her strained fake smile on the sunlit front side.
// ---------------------------------------------------------------------------
function drawM6(ctx, t, w, h, A) {
  const local = t - 51.05;
  const sweep = easeInOut3(clamp01(local / 1.35));
  const secondLine = t >= 53.61;
  const sealP = secondLine ? easeOut3(clamp01((t - 53.61) / 0.55)) : 0;

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  const railH = 44;
  ctx.save();
  ctx.globalAlpha = 0.45;
  drawSprocketRail(ctx, 0, 0, w, railH, (t - 38.35) * 48);
  drawSprocketRail(ctx, 0, h - railH, w, railH, -(t - 38.35) * 48);
  ctx.restore();

  // 1. REAR ATELIER STAGE: The 3 friends standing together in Cobalt-tinted light (progressively occluded!)
  const stageY = railH + 14;
  const stageH = h - railH * 2 - 28;
  ctx.save();
  ctx.beginPath();
  ctx.rect(40, stageY, w - 80, stageH);
  ctx.clip();

  const bgRear = ctx.createLinearGradient(0, stageY, w, stageY + stageH);
  bgRear.addColorStop(0, "#1E2D52");
  bgRear.addColorStop(1, "#141A2E");
  ctx.fillStyle = bgRear;
  ctx.fillRect(40, stageY, w - 80, stageH);

  drawSprite(ctx, A.kanade_reaching_soft || A.cast_kanade, 260, stageY + stageH + 45, stageH * 0.90, 0.92, true);
  drawSprite(ctx, A.mafuyu_gentle_side || A.cast_mafuyu,   610, stageY + stageH + 45, stageH * 0.91, 0.92);
  drawSprite(ctx, A.cast_ena,                              975, stageY + stageH + 390, stageH * 1.34, 0.94);

  // 2. FROSTED VELLUM 「とうせんぼ」 BARRIER SWEEPING BOLDLY LEFTWARD ACROSS THE FRIENDS!
  const barrierX = 1120 - sweep * 640; // Sweeps from x=1120 -> x=480 (visibly crossing over Ena & Mafuyu!)
  const barrierW = w - 40 - barrierX;

  // Deep cast shadow on the friends right ahead of the sliding paper wall
  const sh = ctx.createLinearGradient(barrierX - 54, 0, barrierX, 0);
  sh.addColorStop(0, "rgba(18, 17, 26, 0)");
  sh.addColorStop(1, "rgba(18, 17, 26, 0.62)");
  ctx.fillStyle = sh;
  ctx.fillRect(barrierX - 54, stageY, 54, stageH);

  // Semi-translucent frosted tracing-paper sheet so the blocked friends are softly visible through it!
  ctx.save();
  ctx.beginPath();
  ctx.rect(barrierX, stageY, barrierW, stageH);
  ctx.clip();

  ctx.fillStyle = "rgba(244, 239, 230, 0.86)";
  ctx.fillRect(barrierX, stageY, barrierW, stageH);
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, barrierX + barrierW * 0.52, stageY + stageH * 0.50, stageH * 1.04, 0.26);
  }
  // Mizuki on the front of the barrier with her strained fake smile!
  drawSprite(ctx, A.s2_smile_strained, barrierX + barrierW * 0.62, stageY + stageH + 24, stageH * 1.02, 0.98);
  ctx.restore();

  // Crisp Brass leading edge + vertical Carmine basting-stitch seal locking the barrier shut!
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fillRect(barrierX, stageY, 10, stageH);
  drawBastingStitch(ctx, barrierX + 26, stageY, barrierX + 26, stageY + stageH, Math.max(sweep * 0.6, sealP), PALETTE.CARMINE);
  ctx.restore();

  // Outer brass stage border
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(40, stageY, w - 80, stageH);

  // High-contrast kinetic lyrics cleanly positioned in the upper-left open zone!
  if (!secondLine) {
    drawPopLine(ctx, "淡い期待にとうせんぼ", t, 51.05, 420, 128, {
      font: "700 62px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.042,
      accentBar: { bg: "rgba(18, 17, 26, 0.92)", accent: PALETTE.CARMINE, padX: 34, padY: 16 },
    });
  } else {
    drawPopLine(ctx, "塞いで曖昧　知らん顔", t, 53.61, 420, 128, {
      font: "700 62px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.042,
      accentBar: { bg: "rgba(18, 17, 26, 0.92)", accent: PALETTE.BRASS, padX: 34, padY: 16 },
    });
  }
}

// ---------------------------------------------------------------------------
// M7 (0:56.50–1:01.50): DYNAMIC PANORAMIC 4-PLATE THREAD WEAVE -> SEAMLESS HANDOFF TO 「居たい」!
// ---------------------------------------------------------------------------
function drawM7(ctx, t, w, h, A) {
  const local = t - 56.50;
  const u = clamp01(local / 5.0);
  const camZoom = 1.0 + u * 0.055; // Gentle continuous cinematic push-in!

  // Warm sunlit Vellum ground matching Chorus 1 Tag's Vellum entry!
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#F7F2E8");
  bg.addColorStop(1, "#EFE6DA");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.48);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-w * 0.5, -h * 0.48);

  const cols = [
    { img: A.kanade_reaching_soft || A.cast_kanade, pat: A.pat_kanade_cobalt, col: PALETTE.NIIGO_KANADE, x: 100,  y: 104, th: 0.96, dy: 28 },
    { img: A.mafuyu_gentle_side || A.cast_mafuyu,   pat: A.pat_mafuyu_cobalt, col: PALETTE.NIIGO_MAFUYU, x: 535,  y: 138, th: 0.96, dy: 28 },
    { img: A.cast_ena,                              pat: A.pat_ena_cobalt,    col: PALETTE.NIIGO_ENA,    x: 970,  y: 104, th: 1.40, dy: 295 },
    { img: A.mizuki_v1a_smile || A.mizuki_fc_embrace_warm, pat: A.pat_mizuki_cobalt, col: PALETTE.NIIGO_MIZUKI, x: 1405, y: 138, th: 0.98, dy: 28 },
  ];
  const cw = 405, ch = 685;

  // Background Brass ribbon weaving BEHIND the 4 plates
  const weaveP = easeOut3(clamp01(u * 1.45));
  ctx.save();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(40, h * 0.46);
  ctx.bezierCurveTo(w * 0.34, h * 0.34, w * 0.66, h * 0.58, 40 + (w - 80) * weaveP, h * 0.44);
  ctx.stroke();
  ctx.restore();

  cols.forEach((c, i) => {
    const enterP = easeOut3(clamp01((local - i * 0.08) / 0.30));
    const lift = (1 - enterP) * 42;
    ctx.save();
    ctx.shadowColor = "rgba(18, 17, 26, 0.16)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 12;
    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(c.x, c.y + lift, cw, ch);
    ctx.restore();

    ctx.save();
    ctx.beginPath(); ctx.rect(c.x, c.y + lift, cw, ch); ctx.clip();
    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(c.x, c.y + lift, cw, ch);
    ctx.fillStyle = c.col;
    ctx.globalAlpha = 0.14;
    ctx.fillRect(c.x, c.y + lift, cw, ch);
    ctx.globalAlpha = 1;
    if (c.pat) {
      drawBlueprint(ctx, c.pat, c.x + cw / 2, c.y + lift + ch / 2, ch * 0.98, 0.28);
    }
    drawSprite(ctx, c.img, c.x + cw / 2, c.y + lift + ch + c.dy, ch * c.th, 0.98);
    ctx.fillStyle = c.col;
    ctx.fillRect(c.x, c.y + lift, cw, 8);
    ctx.restore();
    ctx.strokeStyle = c.col;
    ctx.lineWidth = 3.5;
    ctx.strokeRect(c.x, c.y + lift, cw, ch);
  });

  // Foreground luminous Carmine ribbon + white basting-stitch dash weaving IN FRONT of all 4 plates!
  const endX = 60 + (w - 120) * weaveP;
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 7;
  ctx.beginPath();
  for (let s = 0; s <= 40; s++) {
    const f = s / 40;
    const x = 60 + (endX - 60) * f;
    const y = h * 0.56 + Math.sin(f * Math.PI * 2.5 + local * 2.2) * 26;
    if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.strokeStyle = PALETTE.VELLUM;
  ctx.globalAlpha = 0.78;
  ctx.lineWidth = 2.2;
  ctx.setLineDash([12, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.restore();

  drawPopLine(ctx, "こうやって繋いでいられるなら", t, 56.77, w / 2, h - 92, {
    font: "700 54px 'EditorialSerif', serif",
    color: PALETTE.VELLUM,
    stagger: 0.045,
    accentBar: { bg: PALETTE.MIDNIGHT, accent: PALETTE.CARMINE, padX: 36, padY: 16 },
  });
}

export function activeC1ShotAt(t) {
  for (const s of C1_SHOTS) {
    if (t >= s.t0 && t < s.t1) return s;
  }
  return C1_SHOTS[C1_SHOTS.length - 1];
}

export function drawC1Proof(ctx, t, w = 1920, h = 1080, A = {}) {
  if (t < 38.35) drawM1(ctx, t, w, h, A);
  else if (t < 38.95) drawM2(ctx, t, w, h, A);
  else if (t < 42.56) drawM3(ctx, t, w, h, A);
  else if (t < 45.06) drawM4(ctx, t, w, h, A);
  else if (t < 51.05) drawM5(ctx, t, w, h, A);
  else if (t < 56.50) drawM6(ctx, t, w, h, A);
  else drawM7(ctx, t, w, h, A);

  drawPrintGrain(ctx, w, h, 0.045);
}
