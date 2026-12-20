// IDSMILE — Phase 4: 25:00 Lightbox Optical Registration Choruses
// Covers Chorus 1 (0:38.75–1:01.50), Chorus 2 (1:25.75–1:48.50), and Final Chorus Climax (2:32.25–2:56.25).
// Uses extracted 25-ji monochrome cast + Mizuki hero/relief cards + real garment patterns + multiply Venn registration.

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse, beatAt } from "../lib/score.js";
import { drawBastingStitch } from "../lib/pattern.js";
import { smoothPan } from "../lib/camera.js";

export const SLICE4_ASSETS = [
  "cast_kanade",
  "cast_mafuyu",
  "cast_ena",
  "mizuki_v1a_smile",
  "mizuki_pin_hesitate",
  "s5_final_relief_smile",
  "pat_kanade_cobalt",
  "pat_mafuyu_cobalt",
  "pat_ena_cobalt",
  "pat_mizuki_cobalt",
];

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1) {
  if (!img || alpha <= 0) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - dw / 2, bottomY - targetH, dw, targetH);
  ctx.restore();
}

/** Draw deterministic paper-cut cherry petals (019-06 "Same Cherry Blossoms" callback in Final Chorus) */
function drawPaperPetals(ctx, t, t0, w, h) {
  const dt = t - t0;
  if (dt < 0 || dt > 12) return;
  const seeds = [
    { x0: 240,  y0: -60, vx: 62, vy: 82, rot0: 0.4, vr: 0.9, sc: 1.0, col: PALETTE.CARMINE },
    { x0: 680,  y0: -120, vx: 54, vy: 74, rot0: 1.8, vr: -0.7, sc: 0.85, col: "#E3B8C6" },
    { x0: 1120, y0: -40, vx: 48, vy: 88, rot0: 2.5, vr: 1.1, sc: 1.1, col: PALETTE.CARMINE },
    { x0: 1460, y0: -180, vx: 40, vy: 70, rot0: 0.9, vr: -0.8, sc: 0.9, col: PALETTE.VELLUM },
    { x0: 880,  y0: -260, vx: 58, vy: 78, rot0: 3.1, vr: 0.6, sc: 0.95, col: PALETTE.CARMINE },
  ];
  ctx.save();
  for (const s of seeds) {
    const px = s.x0 + dt * s.vx + Math.sin(dt * 2.1 + s.rot0) * 32;
    const py = s.y0 + dt * s.vy;
    if (py < -80 || py > h + 80) continue;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(s.rot0 + dt * s.vr);
    ctx.scale(s.sc, s.sc);
    ctx.fillStyle = s.col;
    ctx.strokeStyle = PALETTE.MIDNIGHT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.bezierCurveTo(16, -12, 18, 12, 0, 20);
    ctx.bezierCurveTo(-18, 12, -16, -12, 0, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

/** Shared Lightbox Stage for Chorus 1 (mode=1), Chorus 2 (mode=2), and Final Chorus (mode=3) */
function drawChorusStage(ctx, t, tStart, tMid, tEnd, mode, w, h, A, lyricLines) {
  const local = t - tStart;
  const hit = beatImpulse(t, tStart, 0.28);

  // Base Vellum Lightbox
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Final Chorus keeps a permanent soft carmine watercolor stain from the C-Section ink bleed
  if (mode === 3) {
    ctx.save();
    ctx.globalAlpha = 0.14;
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.56, 620, 220, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Background real garment patterns (Kanade, Mafuyu, Ena) drifting gently in 2.5D parallax
  const pan = smoothPan(t, tStart, tEnd, -90, 90);
  const bgPats = [
    { img: A.pat_kanade_cobalt, x: 120 - pan * 0.4,  y: 20,  op: 0.18 },
    { img: A.pat_mafuyu_cobalt, x: 760 - pan * 0.2,  y: -10, op: 0.16 },
    { img: A.pat_ena_cobalt,    x: 1360 - pan * 0.35, y: 30, op: 0.18 },
  ];
  for (const bp of bgPats) {
    if (!bp.img) continue;
    ctx.save();
    ctx.globalAlpha = bp.op;
    ctx.drawImage(bp.img, bp.x, bp.y, 480, 820);
    ctx.restore();
  }

  if (t < tMid) {
    // PART A: 4-Member Lightbox Optical Registration
    const b = beatAt(t);
    const pulse = 1 + 0.012 * Math.sin(b * Math.PI * 2);
    const regOffset = mode === 3 ? 0 : (mode === 2 ? 24 : 42) * (1 - easeOut3(local / 1.4));

    // Optical multiply Cobalt & Carmine registration circles locking together
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.fillStyle = PALETTE.COBALT;
    ctx.globalAlpha = mode === 3 ? 0.24 : 0.18;
    ctx.beginPath();
    ctx.arc(w * 0.42 - regOffset, h * 0.50, 340 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.CARMINE;
    ctx.globalAlpha = mode === 3 ? 0.26 : 0.18;
    ctx.beginPath();
    ctx.arc(w * 0.58 + regOffset, h * 0.50, 340 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3 Supporting 25-ji Cast Members (Kanade, Mafuyu, Ena) in monochrome vellum behind translucent sheet
    const castAlpha = mode === 3 ? 0.92 : (mode === 2 ? 0.72 : 0.62);
    drawSprite(ctx, A.cast_kanade, 310 - pan * 0.3, h + 10, 840, castAlpha);
    drawSprite(ctx, A.cast_mafuyu, 1590 - pan * 0.25, h + 10, 910, castAlpha);
    drawSprite(ctx, A.cast_ena,    1280 - pan * 0.15, h + 15, 865, castAlpha);

    // Translucent vellum curtain separating Mizuki from the 3 in C1/C2 (parted open in Final Chorus!)
    if (mode !== 3) {
      ctx.save();
      ctx.fillStyle = "rgba(244, 239, 230, 0.42)";
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Focal Mizuki in foreground (honest tear-bright relief smile in Final Chorus!)
    const mizukiImg = mode === 3 ? (A.s5_final_relief_smile || A.mizuki_v1a_smile) : A.mizuki_v1a_smile;
    drawSprite(ctx, mizukiImg, 780 + pan * 0.2, h + 20, (980 + hit * 24), 1);

    // Unbroken carmine basting stitch weaving across all 4 silhouettes in Final Chorus
    if (mode === 3) {
      drawBastingStitch(ctx, 120, h * 0.78, w - 120, h * 0.78, easeOut3(local / 2.4), PALETTE.CARMINE);
      drawPaperPetals(ctx, t, tStart + 0.4, w, h);
    }
  } else {
    // PART B: Translucent Vellum Barrier ("とうせんぼ / 知らん顔 / 隠れんぼ")
    const sub = t - tMid;
    const pVeil = easeOut3(sub / 0.65);

    const mizukiImg = mode === 3 ? (A.s5_final_relief_smile || A.mizuki_pin_hesitate) : A.mizuki_pin_hesitate;
    drawSprite(ctx, mizukiImg, w * 0.54, h + 18, 990, 1);

    if (mode === 1) {
      // C1: Polite vellum shutter drops across eyes ("淡い期待にとうせんぼ / 知らん顔")
      const veilH = h * 0.48 * pVeil;
      ctx.fillStyle = "rgba(244, 239, 230, 0.86)";
      ctx.fillRect(72, 56, w - 144, veilH);
      ctx.strokeStyle = PALETTE.MIDNIGHT;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(72, 56, w - 144, veilH);
      drawBastingStitch(ctx, 110, 56 + veilH, w - 110, 56 + veilH, clamp01((sub - 3.5) / 3.0), PALETTE.CARMINE);
    } else if (mode === 2) {
      // C2: Staggered vertical vellum baffles sliding ("思い余って 隠れんぼ / 混在 メランコリー")
      for (let i = 0; i < 3; i++) {
        const bx = 180 + i * 540 + Math.sin(sub * 1.4 + i) * 45;
        ctx.fillStyle = i === 1 ? "rgba(18, 17, 26, 0.16)" : "rgba(244, 239, 230, 0.78)";
        ctx.fillRect(bx, 60, 260, h - 120);
        ctx.strokeStyle = PALETTE.COBALT;
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, 60, 260, h - 120);
      }
      drawBastingStitch(ctx, 140, h * 0.82, w - 140, h * 0.82, clamp01((sub - 3.5) / 3.0), PALETTE.CARMINE);
    } else {
      // Final Chorus: Instead of closing the veil, the vellum folds OPEN to reveal all 4 circles bound together
      const openW = (w * 0.42) * (1 - pVeil * 0.72);
      ctx.fillStyle = "rgba(244, 239, 230, 0.84)";
      ctx.fillRect(0, 0, openW, h);
      ctx.fillRect(w - openW, 0, openW, h);
      drawBastingStitch(ctx, 120, h * 0.82, w - 120, h * 0.82, 1, PALETTE.CARMINE);
      drawPaperPetals(ctx, t, tMid, w, h);
    }
  }

  // Diegetic Chorus Typography + Echo Ghost Layer
  for (const L of lyricLines) {
    if (t >= L.t0 - 0.033 && t < L.t1) {
      const p = easeOut3((t - L.t0) / 0.16);
      ctx.save();
      ctx.globalAlpha = p;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = "700 54px 'EditorialSerif', serif";
      ctx.fillStyle = L.accent ? PALETTE.CARMINE : PALETTE.MIDNIGHT;
      ctx.fillText(L.text, w * 0.5, 76 + (1 - p) * 10);
      if (L.echo && t >= L.t0 + 1.35) {
        ctx.globalAlpha = 0.55;
        ctx.font = "200 36px 'EditorialThin', sans-serif";
        ctx.fillStyle = PALETTE.COBALT;
        ctx.fillText(`（${L.echo}）`, w * 0.5 + 140, 146);
      }
      ctx.restore();
      break;
    }
  }
}

export function drawChorus1(ctx, t, w = 1920, h = 1080, A = {}) {
  drawChorusStage(ctx, t, 38.75, 50.50, 61.50, 1, w, h, A, [
    { t0: 39.21, t1: 42.56, text: "惹かれあって存在　映すセカイ", accent: false },
    { t0: 42.56, t1: 45.06, text: "共鳴らせたなら", echo: "ならせたなら", accent: true },
    { t0: 45.06, t1: 51.05, text: "ねぇ　このままで　ままで　居られるかな", accent: false },
    { t0: 51.05, t1: 53.61, text: "淡い期待にとうせんぼ", accent: false },
    { t0: 53.61, t1: 56.77, text: "塞いで曖昧　知らん顔", accent: false },
    { t0: 56.77, t1: 61.50, text: "こうやって繋いで　いられたなら", accent: true },
  ]);
}

export function drawChorus2(ctx, t, w = 1920, h = 1080, A = {}) {
  drawChorusStage(ctx, t, 85.75, 98.00, 108.50, 2, w, h, A, [
    { t0: 86.42, t1: 89.62, text: "巡り会って　存在　繋ぐセカイ", accent: false },
    { t0: 89.62, t1: 92.10, text: "共鳴らせたなら", echo: "ならせたなら", accent: true },
    { t0: 92.10, t1: 98.09, text: "ねぇこのままで　ままでいられるかな", accent: false },
    { t0: 98.09, t1: 100.86, text: "思い余って　隠れんぼ", accent: false },
    { t0: 100.86, t1: 103.76, text: "迷って　混在　メランコリー", accent: false },
    { t0: 103.76, t1: 108.50, text: "こうやって繋いでいられたなら", accent: true },
  ]);
}

export function drawFinalChorus(ctx, t, w = 1920, h = 1080, A = {}) {
  drawChorusStage(ctx, t, 152.25, 164.20, 176.25, 3, w, h, A, [
    { t0: 152.71, t1: 155.95, text: "想いあって　存在　映すセカイ", accent: true },
    { t0: 155.95, t1: 158.49, text: "共鳴らせたなら", echo: "ならせたなら", accent: true },
    { t0: 158.49, t1: 164.33, text: "ねぇ　このままで　ままで　居られるかな", accent: false },
    { t0: 164.33, t1: 166.90, text: "淡い期待にとうせんぼ", accent: false },
    { t0: 166.90, t1: 170.16, text: "塞いで曖昧　知らん顔", accent: false },
    { t0: 170.16, t1: 176.25, text: "こうやって繋いでいられるなら", accent: true },
  ]);
}
