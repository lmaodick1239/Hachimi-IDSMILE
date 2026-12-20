// IDSMILE — Slice 1 (0:00.00–0:17.25): 「仮縫い / BASTING」 → Verse 1A → Silence Pocket
// Pure deterministic 2D / 2.5D Canvas cinematography locked to 171.01 BPM (0.35086 s/beat).
// Zero arbitrary camera shake, zero decorative particles, zero HUD clutter.

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";

export const SLICE1_DURATION = 17.25;

export const SHOTS = [
  { id: "K00", t0: -1.00, t1: 0.00,  label: "Pre-Roll: Thread Enters Needle Eye" },
  { id: "K01", t0: 0.00,  t1: 0.70,  label: "Beat 0 Whip: Macro Needle & Thread" },
  { id: "K02", t0: 0.70,  t1: 1.40,  label: "Eye Match-Cut & Blink" },
  { id: "K03", t0: 1.40,  t1: 2.10,  label: "4 Real Garment Patterns" },
  { id: "K04", t0: 2.10,  t1: 2.81,  label: "Hands Folding Concealment" },
  { id: "K05", t0: 2.81,  t1: 3.51,  label: "Carmine Impact & Heart Pin" },
  { id: "K06", t0: 3.51,  t1: 4.21,  label: "Pattern Tension Warp" },
  { id: "K07", t0: 4.21,  t1: 5.61,  label: "Hero Cover アイディスマイル" },
  { id: "K08", t0: 5.61,  t1: 6.35,  label: "Still Smile & Loose Thread" },
  { id: "K09", t0: 6.35,  t1: 9.15,  label: "交わる線と線" },
  { id: "K10", t0: 9.15,  t1: 13.40, label: "着飾る大好きな アレコレソレ" },
  { id: "K11", t0: 13.40, t1: 15.16, label: "そう いつだって (Env Wide)" },
  { id: "K12", t0: 15.16, t1: 16.50, label: "譲れないアイデンティティ" },
  { id: "SIL", t0: 16.50, t1: 17.25, label: "Silence Pocket" },
];

export const SLICE1_ASSETS = [
  "p0_macro_needle",
  "k02_macro_eye",
  "p0_four_patterns",
  "k04_macro_fold_hands",
  "p0_heart_pin",
  "k06_pattern_flat",
  "k06_pattern_warped",
  "k06_pin_cutout",
  "p0_title_wordmark",
  "p0_title_wordmark_light",
  "k07_editorial_profile",
  "k08_macro_smile_crop",
  "p1_k09_eye_threads",
  "k10_foreshortened_hand",
  "k11_env_wide_mizuki",
  "p1_k12_identity_portrait",
  "k12_silhouette",
  "pat_kanade_cobalt",
  "pat_mafuyu_cobalt",
  "pat_ena_cobalt",
  "pat_mizuki_cobalt",
];

const VERT_MAP = { "ー": "｜", "（": "︵", "）": "︶", "「": "﹁", "」": "﹂" };

function easeInOut2(x) {
  const u = clamp01(x);
  return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

function drawCover(ctx, img, w, h, scale = 1, dx = 0, dy = 0) {
  if (!img) return;
  const r = Math.max(w / img.width, h / img.height) * scale;
  const dw = img.width * r;
  const dh = img.height * r;
  ctx.drawImage(img, (w - dw) / 2 + dx, (h - dh) / 2 + dy, dw, dh);
}

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1) {
  if (!img || alpha <= 0) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  const dh = targetH;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - dw / 2, bottomY - dh, dw, dh);
  ctx.restore();
}

function drawRegCross(ctx, cx, cy, r = 50, color = PALETTE.VELLUM, lw = 3) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawVerticalChars(ctx, text, x, y, stepY, fontStr, color, revealedCount = Infinity, alpha = 1) {
  ctx.save();
  ctx.font = fontStr;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.globalAlpha = alpha;
  const chars = [...text];
  for (let i = 0; i < Math.min(chars.length, revealedCount); i++) {
    const ch = VERT_MAP[chars[i]] || chars[i];
    ctx.fillText(ch, x, y + i * stepY);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------
// K00 (-1.00–0.00s): 3-Beat Atelier Film-Leader Pre-Roll (171.01 BPM Anticipation!)
//   -1.00..-0.70s (Beat -3): Midnight atelier slate — 「25:00 // 仮縫い」 + sweeping Brass leader arc
//   -0.70..-0.35s (Beat -2): Aperture contracts smoothly onto the gleaming Brass needle eye (x=1360, y=540)
//                            while the Carmine silk thread whips cleanly through the eye!
//   -0.35.. 0.00s (Beat -1): Crisp Brass lock + 4-point metallic glint + rising taut Carmine tension line ->
//                            BOOM on 0.00s (Beat 0 downbeat) as K01 whips full-frame across 1920px!
// ---------------------------------------------------------------------
function drawK00(ctx, t, w, h, A) {
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  const eyeX = 1360;
  const eyeY = 540;
  const uAll = clamp01((t + 1.00) / 1.00);                           // 0..1 across full 1.0s pre-roll
  const beat2 = easeOut3(clamp01((t + 0.70) / 0.35));                // -0.70s -> -0.35s
  const beat1 = t >= -0.35 ? easeOut3(clamp01((t + 0.35) / 0.32)) : 0; // -0.35s -> 0.00s

  // 1. Subtle breathing Cobalt garment blueprint + corner brass crop-marks establishing the atelier world!
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.36, h * 0.50, 1080, 0.09 * (1 - beat1 * 0.5));
  }
  ctx.save();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 2;
  const m = 64, arm = 28;
  for (const [cx, cy, sx, sy] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * arm); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * arm, cy);
    ctx.stroke();
  }
  ctx.restore();

  // 2. Macro Brass Needle iris-reveal centered on (eyeX, eyeY), brightening & sharpening into Beat -1!
  const irisR = 110 + beat2 * 220 - beat1 * 45;
  ctx.save();
  ctx.globalAlpha = clamp01(0.20 + beat2 * 0.80);
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, irisR, 0, Math.PI * 2);
  ctx.clip();
  drawCover(ctx, A.p0_macro_needle, w, h, 1.08 - beat1 * 0.05);
  ctx.restore();

  // Soft radial feather around the needle iris so it glows out of Midnight
  const vg = ctx.createRadialGradient(eyeX, eyeY, irisR * 0.45, eyeX, eyeY, irisR + 24);
  vg.addColorStop(0, "rgba(18, 17, 26, 0)");
  vg.addColorStop(0.82, "rgba(18, 17, 26, 0.55)");
  vg.addColorStop(1, "rgba(18, 17, 26, 1)");
  ctx.fillStyle = vg;
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, irisR + 26, 0, Math.PI * 2);
  ctx.fill();

  // 3. Beat -3 -> Beat -2 Editorial Film-Leader Slate on the left (cleanly fades on Beat -1 lock!)
  const slateAlpha = clamp01((t + 1.00) / 0.14) * (1 - beat1 * 0.92);
  if (slateAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = slateAlpha;
    // Left vertical brass accent bar
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillRect(148, h * 0.50 - 78, 6, 156);
    ctx.fillStyle = PALETTE.BRASS;
    ctx.font = "700 22px 'EditorialBlack', monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("25:00 NIGHTCORD  //  ATELIER REEL 01", 174, h * 0.50 - 74);

    ctx.fillStyle = PALETTE.VELLUM;
    ctx.font = "900 92px 'EditorialSerif', serif";
    ctx.fillText("仮縫い", 172, h * 0.50 - 38);

    ctx.fillStyle = "rgba(244, 239, 230, 0.62)";
    ctx.font = "700 24px 'EditorialBlack', monospace";
    const beatNum = t < -0.70 ? "03" : (t < -0.35 ? "02" : "01");
    ctx.fillText(`BASTING  —  COUNT  ${beatNum}`, 174, h * 0.50 + 62);
    ctx.restore();
  }

  // 4. Sweeping Brass film-leader arc contracting smoothly onto the Brass needle eye!
  const ringR = 320 * (1 - beat2 * 0.56) - beat1 * 72;
  ctx.save();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, Math.max(42, ringR), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * uAll);
  ctx.stroke();
  ctx.globalAlpha = 0.24;
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.arc(eyeX, eyeY, Math.max(42, ringR) + 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 5. Beat -2 (-0.70s): Carmine silk thread whips cleanly from right edge THROUGH the needle's eye!
  if (beat2 > 0) {
    const startX = w + 40;
    const tipX = startX + (eyeX - 75 - startX) * beat2;
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 4.5 + beat1 * 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(startX, eyeY + 22 * (1 - beat1));
    ctx.quadraticCurveTo((startX + tipX) * 0.5, eyeY + 42 * (1 - beat1), tipX, eyeY);
    ctx.stroke();
    ctx.restore();
  }

  // 6. Beat -1 (-0.35s -> 0.00s): Tight Brass crosshair + 4-point metallic star glint + tension sightline!
  if (beat1 > 0) {
    const r = 82 - beat1 * 38;
    drawRegCross(ctx, eyeX, eyeY, r, PALETTE.BRASS, 2.4);

    // Rising horizontal Carmine tension sightline previewing K01's full-width whip!
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.globalAlpha = beat1 * 0.65;
    ctx.lineWidth = 2 + beat1 * 2;
    ctx.beginPath();
    ctx.moveTo(eyeX - beat1 * 1360, eyeY);
    ctx.lineTo(w, eyeY);
    ctx.stroke();

    // 4-point gleaming Brass/Vellum star glint right on the needle eye!
    const glint = Math.sin(beat1 * Math.PI);
    const gl = 28 + glint * 64;
    ctx.translate(eyeX, eyeY);
    ctx.globalAlpha = 0.35 + glint * 0.65;
    ctx.strokeStyle = PALETTE.VELLUM;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-gl, 0); ctx.lineTo(gl, 0);
    ctx.moveTo(0, -gl * 0.65); ctx.lineTo(0, gl * 0.65);
    ctx.stroke();
    ctx.restore();
  }
}

// ---------------------------------------------------------------------
// K01 (0:00.00–0:00.70): Beat 0 Downbeat Whip — Macro Brass Needle & Thread Snap
// ---------------------------------------------------------------------
function drawK01(ctx, t, w, h, A) {
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // Thread whips taut IMMEDIATELY on 0:00.00 downbeat + secondary chime pulse on 0:00.35 (Beat 1)!
  const pWhip = easeOut3(clamp01(t / 0.16));
  const imp = beatImpulse(t, 0.00, 0.24) + beatImpulse(t, 0.35, 0.18) * 0.6;
  const sc = 1.0 + imp * 0.036;

  ctx.save();
  ctx.beginPath();
  const span = w * pWhip;
  ctx.rect(Math.max(0, 1360 - span * 1.25), 0, span * 1.85 + 260, h);
  ctx.clip();
  drawCover(ctx, A.p0_macro_needle, w, h, sc);
  ctx.restore();
}

// ---------------------------------------------------------------------
// K02 (0:00.70–0:01.40): Match-Cut Macro Eye + Single Deliberate Blink
// ---------------------------------------------------------------------
function drawK02(ctx, t, w, h, A) {
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  const local = t - 0.70;
  const sc = 1.0 + 0.018 * clamp01(local / 0.70);
  drawCover(ctx, A.k02_macro_eye, w, h, sc);

  // Single crisp blink centered at t = 1.02s (duration ~0.16s: 80ms close, 80ms open)
  const blinkDt = Math.abs(t - 1.02);
  if (blinkDt < 0.085) {
    const close = 1 - clamp01(blinkDt / 0.085);
    const lidH = (h * 0.52) * close;
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, lidH);
    ctx.fillRect(0, h - lidH, w, lidH);
  }

  // White registration crosshairs snapping outward on cut
  const spread = 30 * (1 - easeOut3(local / 0.18));
  drawRegCross(ctx, 355 - spread, 540, 50, PALETTE.VELLUM, 3);
  drawRegCross(ctx, w - 355 + spread, 540, 50, PALETTE.VELLUM, 3);

  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 540); ctx.lineTo(275 - spread, 540);
  ctx.moveTo(w - 275 + spread, 540); ctx.lineTo(w, 540);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.VELLUM;
  ctx.lineWidth = 2;
  ctx.strokeRect(86, 72, w - 172, h - 144);
}

// ---------------------------------------------------------------------
// K03 (0:01.40–0:02.10): 4 Anatomically Real Garment Patterns Slamming In
// ---------------------------------------------------------------------
function drawK03(ctx, t, w, h, A) {
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Subtle cutting-mat reveal: 3 finished cobalt pieces snap on half-beats, 4th skewed piece drops off-register
  const local = t - 1.40;
  const cols = [
    { x0: 0,    x1: 560,  tIn: 0.00 },
    { x0: 560,  x1: 1000, tIn: 0.14 },
    { x0: 1000, x1: 1430, tIn: 0.28 },
    { x0: 1430, x1: 1920, tIn: 0.44 },
  ];
  for (let i = 0; i < cols.length; i++) {
    const c = cols[i];
    if (local < c.tIn) continue;
    const p = easeOut3((local - c.tIn) / 0.14);
    const dy = (1 - p) * (i === 3 ? -70 : 55);
    ctx.save();
    ctx.beginPath();
    ctx.rect(c.x0, 0, c.x1 - c.x0, h);
    ctx.clip();
    drawCover(ctx, A.p0_four_patterns, w, h, 1.0, 0, dy);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------
// K04 (0:02.10–0:02.81): Overhead Fingertips Folding Concealed Crease
// ---------------------------------------------------------------------
function drawK04(ctx, t, w, h, A) {
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  const local = t - 2.10;
  const pFold = easeOut3(local / 0.55);

  // Underlying real garment pattern markings softly visible through vellum
  if (A.pat_mizuki_cobalt) {
    ctx.save();
    ctx.translate(980, 560);
    ctx.rotate(-0.14);
    drawBlueprint(ctx, A.pat_mizuki_cobalt, 0, 0, 1440, 0.32);
    ctx.restore();
  }

  // Dark concealed mystery wedge shrinking slightly as paper folds over it
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.beginPath();
  ctx.moveTo(780, 415);
  ctx.lineTo(1470, 325);
  ctx.lineTo(1390, 610 - pFold * 45);
  ctx.closePath();
  ctx.fill();

  // Carmine thread slipping underneath the fold
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(220, 520);
  ctx.lineTo(620, 475);
  ctx.lineTo(960 + pFold * 40, 445);
  ctx.stroke();

  // Overhead hands pressing fold cleanly into place
  const dy = (1 - pFold) * 38;
  drawSprite(ctx, A.k04_macro_fold_hands, 965, h + 12 + dy, 1020);
}

// ---------------------------------------------------------------------
// K05 (0:02.81–0:03.51): 1/4-Beat Carmine Impact Flash -> Brass Heart Pin
// ---------------------------------------------------------------------
function drawK05(ctx, t, w, h, A) {
  const local = t - 2.81;
  // 88ms (1/4 beat) pure Carmine flash impact frame
  if (local < 0.088) {
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72); ctx.lineTo(w, h * 0.24);
    ctx.lineTo(w, h * 0.34); ctx.lineTo(0, h * 0.82);
    ctx.closePath();
    ctx.fill();
    return;
  }

  const imp = beatImpulse(t, 2.898, 0.24);
  const sc = 1.0 + imp * 0.045;
  drawCover(ctx, A.p0_heart_pin, w, h, sc);
}

// ---------------------------------------------------------------------
// K06 (0:03.51–0:04.21): Real Garment Pattern Physically Warping Into Brass Pin Bezel
// ---------------------------------------------------------------------
function drawK06(ctx, t, w, h, A) {
  const local = t - 3.51;
  const pTension = easeInOut2(local / 0.52);

  // Crisp Midnight ground + smooth crossfade from flat cobalt pattern to radially warped pattern
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  drawCover(ctx, A.k06_pattern_flat, w, h, 1.0);
  ctx.save();
  ctx.globalAlpha = pTension;
  drawCover(ctx, A.k06_pattern_warped, w, h, 1.0 + 0.025 * pTension);
  ctx.restore();

  // Subtle dark outer vignette to focus all attention onto the tension focal point (780, 540)
  const px = 780, py = 540;
  const vg = ctx.createRadialGradient(px, py, 200, px, py, w * 0.72);
  vg.addColorStop(0, "rgba(18, 17, 26, 0.08)");
  vg.addColorStop(1, "rgba(18, 17, 26, 0.78)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);

  // Taut Carmine threads with subtle depth shadow pulling from edges into the circular brass lens!
  const corners = [[0, 110], [w, 85], [0, h - 140], [w, h - 90], [w, 540], [0, 540]];
  const pullP = easeOut3(clamp01(local / 0.24));
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
  ctx.shadowBlur = 10;
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";
  for (const [cx, cy] of corners) {
    const ex = cx + (px - cx) * pullP;
    const ey = cy + (py - cy) * pullP;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(ex, ey);
    ctx.stroke();
  }
  ctx.restore();

  // Full-bleed illustrated p0_heart_pin framed inside a crisp circular Brass registration lens (ZERO crop edge!)
  const lensR = 250 * (0.94 + 0.08 * pTension);
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
  ctx.shadowBlur = 34;
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.beginPath();
  ctx.arc(px, py, lensR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(px, py, lensR, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(px - lensR, py - lensR, lensR * 2, lensR * 2);
  if (A.p0_heart_pin) {
    const sc = (lensR * 2.15) / Math.min(A.p0_heart_pin.width, A.p0_heart_pin.height);
    const dw = A.p0_heart_pin.width * sc;
    const dh = A.p0_heart_pin.height * sc;
    ctx.drawImage(A.p0_heart_pin, px - dw / 2, py - dh / 2, dw, dh);
  }
  // Soft inner lens rim vignette
  const lg = ctx.createRadialGradient(px, py, lensR * 0.62, px, py, lensR);
  lg.addColorStop(0, "rgba(18, 17, 26, 0)");
  lg.addColorStop(1, "rgba(18, 17, 26, 0.62)");
  ctx.fillStyle = lg;
  ctx.fillRect(px - lensR, py - lensR, lensR * 2, lensR * 2);
  ctx.restore();

  // Calibrated Brass double-ring bezel + dashed Carmine tension ring
  ctx.save();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(px, py, lensR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(198, 163, 92, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(px, py, lensR + 18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.arc(px, py, lensR + 34, pTension * 0.6, pTension * 0.6 + Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

// ---------------------------------------------------------------------
// K07 (0:04.21–0:05.61): Hero Title Poster Cover — アイディスマイル
// ---------------------------------------------------------------------
function drawK07(ctx, t, w, h, A) {
  const local = t - 4.21;
  const pSplit = easeOut3(local / 0.28);
  const pProf = easeOut3((local - 0.06) / 0.34);
  const pWord = easeOut3((local - 0.14) / 0.26);

  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Faint real garment pattern on Vellum right half
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, 1440, h * 0.50, 1160, 0.22);
  }

  // Midnight editorial left block wiping cleanly in from left
  const splitX = 840 * pSplit;
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, splitX, h);

  // Asymmetrical editorial profile gliding into right position, then holding still
  const profX = 1390 + (1 - pProf) * 70;
  drawSprite(ctx, A.k07_editorial_profile, profX, h + 20, 1090, clamp01(pProf * 2));

  // Optical multiply Cobalt pattern band across lower hem
  if (pProf > 0.1) {
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.globalAlpha = 0.62 * pProf;
    ctx.fillStyle = PALETTE.COBALT;
    ctx.fillRect(760, 720, 820 * pProf, 190);
    ctx.restore();
  }

  // Custom illustrated アイディスマイル wordmark split across Midnight (Vellum ink) & Vellum (Midnight ink)
  if (A.p0_title_wordmark && A.p0_title_wordmark_light && pWord > 0) {
    const wmW = 1040;
    const wmH = A.p0_title_wordmark.height * (wmW / A.p0_title_wordmark.width);
    const wx = 64;
    const wy = 210 + (1 - pWord) * 18;

    ctx.save();
    ctx.globalAlpha = pWord;
    ctx.beginPath(); ctx.rect(0, 0, splitX, h); ctx.clip();
    ctx.drawImage(A.p0_title_wordmark_light, wx, wy, wmW, wmH);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = pWord;
    ctx.beginPath(); ctx.rect(splitX, 0, w - splitX, h); ctx.clip();
    ctx.drawImage(A.p0_title_wordmark, wx, wy, wmW, wmH);
    ctx.restore();
  }

  // Editorial Heading Credits on the Midnight left column (cleanly framed above & below wordmark)
  const pCred = easeOut3(clamp01((local - 0.22) / 0.32));
  if (pCred > 0) {
    ctx.save();
    ctx.globalAlpha = pCred;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    // Top-left artist header
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillRect(78, 86, 42, 4);
    ctx.fillStyle = PALETTE.BRASS;
    ctx.font = "700 22px 'EditorialSerif', serif";
    ctx.fillText("25時、ナイトコードで。 × MEIKO", 136, 88);
    ctx.fillStyle = "rgba(244, 239, 230, 0.72)";
    ctx.font = "600 18px 'EditorialBlack', sans-serif";
    ctx.fillText("NIGHTCORD AT 25:00  /  IDSMILE", 136, 122);

    // Bottom-left music & lyrics credit block
    ctx.strokeStyle = "rgba(198, 163, 92, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(78, h - 168);
    ctx.lineTo(760 * pCred, h - 168);
    ctx.stroke();

    ctx.fillStyle = PALETTE.BRASS;
    ctx.font = "700 17px 'EditorialBlack', sans-serif";
    ctx.fillText("MUSIC & LYRICS", 78, h - 132);
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.font = "700 30px 'EditorialSerif', serif";
    ctx.fillText("とあ (Toa)", 256, h - 134);

    ctx.fillStyle = PALETTE.BRASS;
    ctx.font = "700 17px 'EditorialBlack', sans-serif";
    ctx.fillText("DIRECTION & MV", 78, h - 86);
    ctx.fillStyle = "rgba(244, 239, 230, 0.85)";
    ctx.font = "600 22px 'EditorialSerif', serif";
    ctx.fillText("HACHIMI ATELIER  —  FAN-MADE MV", 256, h - 88);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------
// K08 (0:05.61–0:06.35): Deliberate Stillness — Perfect Smile & Loose Thread
// ---------------------------------------------------------------------
function drawK08(ctx, t, w, h, A) {
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Completely motionless illustration (deliberate stillness!)
  drawSprite(ctx, A.k08_macro_smile_crop, 620, h + 10, 1070);

  // ONLY the single loose carmine thread unspools cleanly across negative space to reach x=1920 at exact 6.35s
  const pThread = easeInOut2((t - 5.65) / 0.68);
  const startX = 740;
  const curX = startX + (w - startX) * pThread;
  const y0 = 760;

  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(startX, y0);
  const steps = 24;
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    const x = startX + (curX - startX) * u;
    const y = y0 + Math.sin(u * Math.PI * 2.2) * (14 * (1 - pThread * 0.5));
    ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------
// K09 (0:06.35–0:09.15): 交わる線と線 — Triangulating Drafting Axes on Eye
// ---------------------------------------------------------------------
function drawK09(ctx, t, w, h, A) {
  const local = t - 6.35;
  const pPlate = easeOut3(clamp01(local / 0.22));
  const pLine = easeOut3(clamp01(local / 0.28));
  const hit2 = t >= 7.50 ? beatImpulse(t, 7.50, 0.22) : 0;
  const sc = 1.0 + 0.035 * clamp01(local / 2.80) + hit2 * 0.03;

  drawCover(ctx, A.p1_k09_eye_threads, w, h, sc);

  // Subtle dark editorial contrast vignette
  const vg = ctx.createRadialGradient(w * 0.62, h * 0.50, 180, w * 0.5, h * 0.5, w * 0.72);
  vg.addColorStop(0, "rgba(18, 17, 26, 0.0)");
  vg.addColorStop(1, "rgba(18, 17, 26, 0.62)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);

  // Editorial Vellum anchor plate upper-left with Brass border
  const plateW = 760 * pPlate;
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, plateW, 590);
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 590, plateW, 8);

  // Intersecting Carmine & Cobalt drafting axes triangulating onto Mizuki's eye!
  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 5 + hit2 * 3;
  ctx.beginPath();
  ctx.moveTo(0, 590);
  ctx.lineTo(w * pLine, 590 + (185 - 590) * pLine);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.COBALT;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(760, 0);
  ctx.lineTo(760, h * pLine);
  ctx.stroke();

  // Secondary diagonal golden drafting axis striking on 「線と線」 (7.50s)
  if (t >= 7.50) {
    const p2 = easeOut3(clamp01((t - 7.50) / 0.22));
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.moveTo(w, h * 0.85);
    ctx.lineTo(w - (w - 760) * p2, h * 0.85 - (h * 0.85 - 398) * p2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();

  if (pLine > 0.35) {
    drawRegCross(ctx, 760, 398, 36 + hit2 * 14, PALETTE.BRASS, 3);
  }

  // Beat-synced kinetic lyric strikes: 「交わる」 at 6.35s, 「線と線」 at 7.50s
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.font = "900 172px 'EditorialSerif', serif";
  if (t >= 6.32) {
    const p1 = easeOut3(clamp01((t - 6.32) / 0.14));
    ctx.save();
    ctx.globalAlpha = p1;
    ctx.translate(76, 130);
    ctx.scale(1 + (1 - p1) * 0.14, 1 + (1 - p1) * 0.14);
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillText("交わる", 0, 0);
    ctx.restore();
  }
  if (t >= 7.50) {
    const p2 = easeOut3(clamp01((t - 7.50) / 0.14));
    ctx.save();
    ctx.globalAlpha = p2;
    ctx.translate(76, 340);
    ctx.scale(1 + (1 - p2) * 0.18, 1 + (1 - p2) * 0.18);
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillText("線と線", 0, 0);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------
// K10 (0:09.15–0:13.40): 着飾る大好きな アレコレソレ — Hanging Garment Tags & Hand
// ---------------------------------------------------------------------
function drawK10(ctx, t, w, h, A) {
  const local = t - 9.15;
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural drafting cross-grid on Vellum
  ctx.save();
  ctx.strokeStyle = "rgba(44, 76, 138, 0.08)";
  ctx.lineWidth = 1;
  for (let gx = 96; gx < w; gx += 96) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
  }
  ctx.restore();

  // Background depth-layer real garment patterns with subtle 2.5D parallax drift (native aspect!)
  const drift = clamp01(local / 4.25) * 28;
  if (A.pat_ena_cobalt) {
    drawBlueprint(ctx, A.pat_ena_cobalt, 460 - drift * 0.5, 550, 1060, 0.30);
  }
  if (A.pat_kanade_cobalt) {
    drawBlueprint(ctx, A.pat_kanade_cobalt, 1520 + drift * 0.4, 520, 960, 0.18);
  }

  // Draped Serif lyric: 「着飾る」(9.15s) & 「大好きな」(10.15s)
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.font = "900 88px 'EditorialSerif', serif";
  if (t >= 9.12) {
    const p = easeOut3(clamp01((t - 9.12) / 0.16));
    ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillText("着飾る", 86, 780 + (1 - p) * 18);
    ctx.restore();
  }
  if (t >= 10.12) {
    const p = easeOut3(clamp01((t - 10.12) / 0.16));
    ctx.save(); ctx.globalAlpha = p; ctx.fillStyle = PALETTE.COBALT;
    ctx.fillText("大好きな", 140, 882 + (1 - p) * 18);
    ctx.restore();
  }

  // 3 Hanging Die-Cut Atelier Garment Tags tethered by Carmine strings to Mizuki's hand!
  const drawHangTag = (x, y, ang, tw, th, bg, fg, border, label, code, p) => {
    // Carmine hang-string extending from top brass eyelet toward Mizuki's reaching hand (1180, 560)
    ctx.save();
    ctx.globalAlpha = p;
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo((x + 1180) * 0.5, y - 40, 1180, 560);
    ctx.stroke();

    ctx.translate(x, y);
    ctx.rotate(ang + (1 - p) * 0.18);
    ctx.scale(0.86 + 0.14 * p, 0.86 + 0.14 * p);
    ctx.shadowColor = "rgba(18, 17, 26, 0.26)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 10;

    // Classic notched garment tag polygon
    ctx.beginPath();
    ctx.moveTo(0, -th / 2 + 24);
    ctx.lineTo(28, -th / 2);
    ctx.lineTo(tw, -th / 2);
    ctx.lineTo(tw, th / 2);
    ctx.lineTo(28, th / 2);
    ctx.lineTo(0, th / 2 - 24);
    ctx.closePath();
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = border;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Brass eyelet grommet
    ctx.beginPath();
    ctx.arc(34, 0, 12, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fill();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Micro garment code + bold staccato lyric
    ctx.fillStyle = PALETTE.BRASS;
    ctx.font = "700 18px 'EditorialBlack', monospace";
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText(code, 64, -th / 2 + 16);

    ctx.fillStyle = fg;
    ctx.font = "900 112px 'EditorialBlack', sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 64, 14);
    ctx.restore();
  };

  if (t >= 11.38) {
    drawHangTag(78, 170, -0.04, 420, 176, PALETTE.COBALT, PALETTE.VELLUM, PALETTE.BRASS, "アレ", "ITEM // 01", easeOut3(clamp01((t - 11.38) / 0.14)));
  }
  if (t >= 11.92) {
    drawHangTag(240, 390, -0.08, 420, 176, PALETTE.VELLUM, PALETTE.MIDNIGHT, PALETTE.MIDNIGHT, "コレ", "ITEM // 02", easeOut3(clamp01((t - 11.92) / 0.14)));
  }
  if (t >= 12.42) {
    drawHangTag(104, 610, 0.03, 455, 192, PALETTE.CARMINE, PALETTE.VELLUM, PALETTE.MIDNIGHT, "ソレ", "ITEM // 03", easeOut3(clamp01((t - 12.42) / 0.14)));
  }

  // Foreground foreshortened hand & carmine ribbon layered IN FRONT of tags with smooth 2.5D Z-push
  const zPush = 1.0 + 0.04 * clamp01(local / 4.25);
  drawSprite(ctx, A.k10_foreshortened_hand, 1255 + drift * 0.25, h + 12, 1050 * zPush);
}

// ---------------------------------------------------------------------
// K11 (0:13.40–0:15.16): 80% Midnight Environmental Wide — そう いつだって
// ---------------------------------------------------------------------
function drawK11(ctx, t, w, h, A) {
  const local = t - 13.40;
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // 3 barely-visible suspended real garment patterns (native aspect!) drifting imperceptibly
  const sway = Math.sin(local * 0.9) * 4;
  drawBlueprint(ctx, A.pat_kanade_cobalt, 880 + sway,  320, 680, 0.22);
  drawBlueprint(ctx, A.pat_mafuyu_cobalt, 1240 + sway, 340, 720, 0.20);
  drawBlueprint(ctx, A.pat_ena_cobalt,    1580 + sway, 310, 660, 0.18);

  // Stark diagonal Vellum light beam
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.beginPath();
  ctx.moveTo(140, 0); ctx.lineTo(620, 0);
  ctx.lineTo(880, h); ctx.lineTo(260, h);
  ctx.closePath();
  ctx.fill();

  // Long dramatic cast shadow stretching from Mizuki's feet across the light beam
  ctx.save();
  ctx.fillStyle = "rgba(18, 17, 26, 0.22)";
  ctx.beginPath();
  ctx.ellipse(620, h - 72, 165, 22, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Single taut carmine thread dropping from darkness past motionless Mizuki
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(540, 0); ctx.lineTo(540, h);
  ctx.stroke();

  // Completely motionless full-body Mizuki occupying ~20% height
  drawSprite(ctx, A.k11_env_wide_mizuki, 535, h - 70, 380);

  // Whisper-thin vertical 「そう いつだって」 stepping calmly across silence
  const count = Math.floor(clamp01(local / 1.15) * 8) + 1;
  drawVerticalChars(ctx, "そう いつだって", 1745, 220, 92, "200 58px 'EditorialThin', sans-serif", PALETTE.VELLUM, count, 0.92);
}

// ---------------------------------------------------------------------
// K12 (0:15.16–0:16.50): IDENTITY SYMBOLISM CLIMAX — 譲れないアイデンティティ!
//   - 3-Panel Dressmaker's Fitting Mirror (三面鏡):
//     * Left Wing (Carmine): Heavy vertical 「譲れない」 + Sewn-in Garment ID Label with
//       standard size boxes (S / M / L) slashed through in Carmine -> 「UNALTERABLE」!
//     * Center Mirror (Vellum + Blueprint): Chromatic Cobalt/Carmine double-exposure silhouette
//       splitting behind assertive direct-to-camera Mizuki as 「アイデンティティ」 slams on beat!
//     * Right Wing (Midnight): Concentric Identity Fingerprint/Compass emblem + brass crop marks!
// ---------------------------------------------------------------------
function drawK12(ctx, t, w, h, A) {
  const local = t - 15.16;
  const imp = beatImpulse(t, 15.16, 0.22);
  const flash = t >= 15.16 && t < 15.22;

  if (flash) {
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillRect(0, 0, w, h);
    return;
  }

  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Faint cobalt garment blueprint in center mirror panel
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, 1080, h * 0.50, 1140, 0.16);
  }

  // RIGHT FITTING-MIRROR WING (Midnight + Concentric Identity Fingerprint/Compass Arcs!)
  const rightW = 310 * easeOut3(clamp01(local / 0.18));
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(w - rightW, 0, rightW, h);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fillRect(w - rightW, 0, 5, h);

  // Concentric Identity Fingerprint / Tailor's Stamp arcs on the right Midnight wing
  ctx.save();
  ctx.beginPath(); ctx.rect(w - rightW, 0, rightW, h); ctx.clip();
  ctx.strokeStyle = "rgba(198, 163, 92, 0.34)";
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 9; i++) {
    const r = 46 + i * 28;
    ctx.beginPath();
    ctx.ellipse(w - rightW * 0.45, h * 0.52, r * 0.72, r * 1.18, 0.12, -Math.PI * 0.75, Math.PI * 0.65);
    ctx.stroke();
  }
  ctx.restore();

  // LEFT FITTING-MIRROR WING (Heavy Carmine slamming in!)
  const bandW = 500 * easeOut3(clamp01(local / 0.16));
  ctx.fillStyle = PALETTE.CARMINE;
  ctx.fillRect(0, 0, bandW, h);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fillRect(bandW - 5, 0, 5, h);

  // Massive wide-tracked 「アイデンティティ」 stamping across center mirror on syllables (15.55s+)
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.font = "900 226px 'EditorialBlack', sans-serif";
  const glyphs = [
    [530,  36,  "ア", PALETTE.MIDNIGHT, 15.55],
    [775,  36,  "イ", PALETTE.MIDNIGHT, 15.66],
    [1345, 36,  "デ", PALETTE.MIDNIGHT, 15.77],
    [530,  345, "ン", PALETTE.MIDNIGHT, 15.88],
    [1325, 345, "テ", PALETTE.MIDNIGHT, 15.99],
    [1495, 345, "ィ", PALETTE.CARMINE,  16.10],
    [530,  652, "テ", PALETTE.COBALT,   16.20],
    [1355, 652, "ィ", PALETTE.COBALT,   16.30],
  ];
  for (const [gx, gy, ch, col, gt] of glyphs) {
    if (t >= gt - 0.033) {
      const gp = easeOut3(clamp01((t - gt + 0.033) / 0.12));
      ctx.save();
      ctx.translate(gx, gy);
      ctx.scale(1 + (1 - gp) * 0.22, 1 + (1 - gp) * 0.22);
      ctx.fillStyle = col;
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    }
  }

  // CHROMATIC DOUBLE-EXPOSURE IDENTITY SILHOUETTE (Two shadows, ONE unyielding self!)
  const sc = 1.0 + imp * 0.035;
  const splitOff = 22 + imp * 26;
  ctx.save();
  ctx.globalAlpha = 0.42;
  drawSprite(ctx, A.k12_silhouette, 1065 - splitOff, h + 15, 1060 * sc);
  ctx.globalAlpha = 0.22;
  drawSprite(ctx, A.k12_silhouette, 1065 + splitOff, h + 15, 1060 * sc);
  ctx.restore();
  drawSprite(ctx, A.p1_k12_identity_portrait, 1065, h + 15, 1060 * sc);

  // Heavy vertical 「譲れない」 resisting displacement on Carmine left wing
  const rev = Math.floor(clamp01(local / 0.42) * 4) + 1;
  drawVerticalChars(ctx, "譲れない", 238, 86, 178, "900 146px 'EditorialSerif', serif", PALETTE.VELLUM, rev);

  // SEWN-IN GARMENT IDENTITY LABEL at lower-left: standard size boxes [S][M][L] slashed out -> UNALTERABLE!
  if (local >= 0.20) {
    const lp = easeOut3(clamp01((local - 0.20) / 0.22));
    ctx.save();
    ctx.globalAlpha = lp;
    ctx.translate(64, h - 224);
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, 368, 172);
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(8, 8, 352, 156);

    ctx.fillStyle = PALETTE.BRASS;
    ctx.font = "700 17px 'EditorialBlack', monospace";
    ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillText("GARMENT ID // LABEL", 24, 22);

    // Standard size boxes [S] [M] [L] with a bold Carmine X slashing through them!
    ctx.fillStyle = "rgba(244, 239, 230, 0.55)";
    ctx.font = "700 26px 'EditorialBlack', monospace";
    ctx.fillText("SIZE:  [ S ]  [ M ]  [ L ]", 24, 58);
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(106, 54); ctx.lineTo(340, 88);
    ctx.moveTo(340, 54); ctx.lineTo(106, 88);
    ctx.stroke();

    // Unyielding identity stamp underneath
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.font = "900 28px 'EditorialBlack', monospace";
    ctx.fillText("FIT :  UNALTERABLE", 24, 114);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------
// Master Deterministic Entry Point
// ---------------------------------------------------------------------
export function activeShotAt(t) {
  for (const s of SHOTS) {
    if (t >= s.t0 && t < s.t1) return s;
  }
  return SHOTS[SHOTS.length - 1];
}

export function drawSlice1(ctx, t, w = 1920, h = 1080, assets = {}) {
  if (t < 0.00)       return drawK00(ctx, t, w, h, assets);
  if (t < 0.70)       return drawK01(ctx, t, w, h, assets);
  if (t < 1.40)       return drawK02(ctx, t, w, h, assets);
  if (t < 2.10)       return drawK03(ctx, t, w, h, assets);
  if (t < 2.81)       return drawK04(ctx, t, w, h, assets);
  if (t < 3.51)       return drawK05(ctx, t, w, h, assets);
  if (t < 4.21)       return drawK06(ctx, t, w, h, assets);
  if (t < 5.61)       return drawK07(ctx, t, w, h, assets);
  if (t < 6.35)       return drawK08(ctx, t, w, h, assets);
  if (t < 9.15)       return drawK09(ctx, t, w, h, assets);
  if (t < 13.40)      return drawK10(ctx, t, w, h, assets);
  if (t < 15.16)      return drawK11(ctx, t, w, h, assets);
  if (t < 16.50)      return drawK12(ctx, t, w, h, assets);

  // 16.50–17.25: Exact FLAC -44.5 dB silence pocket — single razor Carmine thread & brass pinpoint holding breath!
  const pSil = clamp01((t - 16.50) / 0.75);
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 1 - pSil * 0.4;
  ctx.beginPath();
  ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
  ctx.stroke();
  ctx.fillStyle = PALETTE.BRASS;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 6 + pSil * 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
