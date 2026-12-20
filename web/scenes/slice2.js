// IDSMILE — Priority Slice 2 (1:56.00–2:05.50): Bridge Pt 2 — 「切り取って 笑って / 距離とって 笑えるけど / 笑えてるけど」
// Rebuilt with darkroom tailor's cutting-mat cinematography, our Google Flow illustrated shears (outro_shears),
// pinned photo-strip slicing, 2.5D caliper chasm, and dramatic breaking-smile thread snap!

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";
import { getHideCharacters, drawPrintGrain } from "../lib/svg_mg.js";
import { drawSlamWord, drawPopLine, drawVerticalPop } from "../lib/kinetic_type.js";

export const SLICE2_START = 116.00;
export const SLICE2_END = 125.50;

export const SLICE2_SHOTS = [
  { id: "S2-A", t0: 116.00, t1: 117.37, label: "Cutting Mat & Crop Line" },
  { id: "S2-B", t0: 117.37, t1: 119.51, label: "切り取って 笑って (Shears Slice)" },
  { id: "S2-C", t0: 119.51, t1: 123.82, label: "距離とって 笑えるけど (Caliper Chasm)" },
  { id: "S2-D", t0: 123.82, t1: 125.50, label: "笑えてるけど (Thread Snaps)" },
];

export const SLICE2_ASSETS = [
  "s2_smile_bright",
  "s2_smile_strained",
  "s2_smile_breaking",
  "pat_mizuki_cobalt",
  "outro_shears",
];

function drawCuttingMatBackground(ctx, w, h, alpha = 1) {
  ctx.save();
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // Precision darkroom tailor's cutting-mat grid
  ctx.strokeStyle = "rgba(44, 76, 138, 0.28)";
  ctx.lineWidth = 1.2;
  for (let x = 0; x <= w; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += 64) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  // Major Brass cutting-mat ruler crosses
  ctx.strokeStyle = `rgba(198, 163, 92, ${0.32 * alpha})`;
  ctx.lineWidth = 1.6;
  for (let x = 192; x < w; x += 384) {
    for (let y = 180; y < h; y += 360) {
      ctx.beginPath();
      ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y);
      ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Draw one half of the pinned Vellum portrait card (side = -1 left, +1 right) */
function drawCutCardHalf(ctx, side, shiftX, tiltRad, w, h, portraitImg, patImg) {
  const cardW = 860;
  const cardH = 920;
  const halfW = cardW / 2;
  const topY = (h - cardH) / 2;

  ctx.save();
  ctx.translate(w / 2 + shiftX, h / 2);
  ctx.rotate(tiltRad);
  ctx.translate(-w / 2, -h / 2);

  const rx = side < 0 ? w / 2 - halfW : w / 2;

  // Cast shadow onto dark cutting mat
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
  ctx.shadowBlur = 28;
  ctx.shadowOffsetX = side < 0 ? -10 : 10;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(rx, topY, halfW, cardH);
  ctx.restore();

  // Clip to this half of the portrait card
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, topY, halfW, cardH);
  ctx.clip();

  if (patImg) {
    drawBlueprint(ctx, patImg, w / 2, topY + cardH / 2, 1100, 0.22);
  }

  if (portraitImg && !getHideCharacters()) {
    const targetH = cardH * 0.98;
    const sc = targetH / portraitImg.height;
    const dw = portraitImg.width * sc;
    ctx.drawImage(portraitImg, w / 2 - dw / 2, topY + cardH + 14 - targetH, dw, targetH);
  }

  // Raw Carmine cut edge along the sliced center seam
  ctx.fillStyle = PALETTE.CARMINE;
  ctx.fillRect(side < 0 ? w / 2 - 4 : w / 2, topY, 4, cardH);
  ctx.restore();

  // Crisp outer brass border
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(rx, topY, halfW, cardH);
  ctx.restore();
}

export function activeSlice2ShotAt(t) {
  for (const s of SLICE2_SHOTS) {
    if (t >= s.t0 && t < s.t1) return s;
  }
  return SLICE2_SHOTS[SLICE2_SHOTS.length - 1];
}

export function drawSlice2(ctx, t, w = 1920, h = 1080, A = {}) {
  // === S2-D (123.82–125.50s): 笑えてるけど — STARK BREAKING-SMILE CLOSE-UP & THREAD SNAP ===
  if (t >= 123.82) {
    const local = t - 123.82;
    const snap = t >= 124.95 ? easeOut3((t - 124.95) / 0.22) : 0;
    const flash = t >= 124.95 && t < 125.03;

    ctx.fillStyle = flash ? PALETTE.CARMINE : PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Narrow illuminated vertical aperture focusing on Mizuki's breaking smile
    const apW = 720 - snap * 220;
    ctx.save();
    ctx.beginPath();
    ctx.rect(w / 2 - apW / 2, 0, apW, h);
    ctx.clip();
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(w / 2 - apW / 2, 0, apW, h);
    if (A.s2_smile_breaking && !getHideCharacters()) {
      const targetH = 1140 + local * 25;
      const sc = targetH / A.s2_smile_breaking.height;
      const dw = A.s2_smile_breaking.width * sc;
      ctx.drawImage(A.s2_smile_breaking, w / 2 - dw / 2, h + 40 - targetH, dw, targetH);
    }
    ctx.restore();

    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 3;
    ctx.strokeRect(w / 2 - apW / 2, 0, apW, h);

    // Single razor-taut Carmine thread pulling across the frame -> SNAPS into two recoiling halves!
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 6;
    if (snap === 0) {
      const vib = Math.sin(local * 70) * 3;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.54);
      ctx.quadraticCurveTo(w * 0.5, h * 0.54 + vib, w, h * 0.54);
      ctx.stroke();
    } else {
      const recoil = snap * 540;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.54);
      ctx.quadraticCurveTo(w * 0.25, h * 0.54 + snap * 65, Math.max(0, w * 0.5 - recoil), h * 0.54 + snap * 28);
      ctx.moveTo(w, h * 0.54);
      ctx.quadraticCurveTo(w * 0.75, h * 0.54 - snap * 55, Math.min(w, w * 0.5 + recoil), h * 0.54 - snap * 22);
      ctx.stroke();
    }
    ctx.restore();

    drawVerticalPop(ctx, "笑えてるけど", t, 123.82, 240, 140, 128, {
      font: "700 92px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.045,
    });
    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === S2-A / S2-B / S2-C (116.00–123.82s): DARKROOM CUTTING MAT + ILLUSTRATED SHEARS SLICE ===
  drawCuttingMatBackground(ctx, w, h);

  const cutP = t >= 117.37 ? easeOut3(clamp01((t - 117.37) / 0.62)) : 0;
  const splitP = t >= 119.51 ? easeOut3(clamp01((t - 119.51) / 3.60)) : 0;
  const shift = cutP * 24 + splitP * 380;
  const tilt = splitP * 0.045;
  const portrait = t < 119.51 ? A.s2_smile_bright : A.s2_smile_strained;

  // 1-frame Carmine cut flash right when shears slice on 117.37s
  if (t >= 117.37 && t < 117.45) {
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.fillRect(0, 0, w, h);
  }

  // Two cut halves of the pinned Vellum portrait card sliding apart over the cutting mat
  drawCutCardHalf(ctx, -1, -shift, -tilt, w, h, portrait, A.pat_mizuki_cobalt);
  drawCutCardHalf(ctx, +1, +shift, +tilt, w, h, portrait, A.pat_mizuki_cobalt);

  // Red dashed crop line before the cut completes
  if (t < 118.20) {
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 4;
    ctx.setLineDash([18, 12]);
    ctx.beginPath();
    ctx.moveTo(w / 2, 40);
    ctx.lineTo(w / 2, h - 40);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // REAL ILLUSTRATED GOOGLE FLOW SHEARS (outro_shears.png) slicing upward along x = w/2!
  if (A.outro_shears && t < 119.65) {
    const enterP = easeOut3(clamp01((t - 116.15) / 0.85));
    const sy = h + 260 - enterP * 440 - cutP * 1160;
    const sw = 720;
    const sh = A.outro_shears.height * (sw / A.outro_shears.width);
    ctx.save();
    ctx.translate(w / 2, sy);
    ctx.rotate(Math.PI / 2); // outro_shears blades point LEFT (-X), so +90deg CW points blades UP (-Y)!
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 22;
    ctx.drawImage(A.outro_shears, -sw * 0.52, -sh * 0.50, sw, sh);
    ctx.restore();
  }

  // Live Brass Tailor's Caliper measuring the growing chasm in S2-C (119.51–123.82s)
  if (splitP > 0.02) {
    const leftEdge = w / 2 - shift;
    const rightEdge = w / 2 + shift;
    const cy = h * 0.50;
    ctx.save();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(leftEdge, cy); ctx.lineTo(rightEdge, cy);
    ctx.moveTo(leftEdge, cy - 36); ctx.lineTo(leftEdge, cy + 36);
    ctx.moveTo(rightEdge, cy - 36); ctx.lineTo(rightEdge, cy + 36);
    ctx.stroke();

    // Ticks along caliper bar
    for (let tx = leftEdge + 20; tx < rightEdge - 10; tx += 20) {
      ctx.beginPath();
      ctx.moveTo(tx, cy - 10); ctx.lineTo(tx, cy + 10);
      ctx.stroke();
    }

    // Distance numeric readout centered inside the dark chasm
    const cm = (splitP * 42.0).toFixed(1);
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(w / 2 - 96, cy - 28, 192, 56);
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 2;
    ctx.strokeRect(w / 2 - 96, cy - 28, 192, 56);
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.font = "700 28px 'EditorialBlack', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${cm} cm`, w / 2, cy + 1);
    ctx.restore();
  }

  // Kinetic Typography
  if (t >= 117.37 && t < 119.51) {
    drawSlamWord(ctx, "切り取って", t, 117.37, 240, 260, {
      font: "900 84px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      scaleFrom: 1.38,
    });
    if (t >= 118.25) {
      drawSlamWord(ctx, "笑って", t, 118.25, w - 290, h - 240, {
        font: "900 108px 'EditorialSerif', serif",
        color: PALETTE.CARMINE,
        scaleFrom: 1.42,
      });
    }
  } else if (t >= 119.51) {
    drawPopLine(ctx, "距離とって", t, 119.51, w / 2, 118, {
      font: "700 68px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.04,
    });
    if (t >= 121.05) {
      drawPopLine(ctx, "笑えるけど", t, 121.05, w / 2, h - 118, {
        font: "700 68px 'EditorialSerif', serif",
        color: PALETTE.CARMINE,
        stagger: 0.045,
      });
    }
  }

  drawPrintGrain(ctx, w, h, 0.045);
}
