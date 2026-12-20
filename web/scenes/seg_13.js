// Seg 13 — C-Section Negative Print (2:23.25–2:32.25): Carbon ground, white chalk lines, wet carmine bleed, pin unfastens at 2:31.25
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3 } from "../lib/score.js";
import { drawVellumBase, drawHeartSafetyPin } from "../lib/pattern.js";
import { drawSungRow, activeLineAt } from "../lib/type.js";
import { drawCard } from "../lib/cards.js";

export const name = "seg_13";
export const start = 143.25;
export const duration = 9.0; // 143.25 -> 152.25

export function draw(ctx, t, w = 1920, h = 1080, res = {}) {
  // Negative-print dark carbon base (#14131C)
  drawVellumBase(ctx, w, h, true);

  // Expanding wet carmine ink-bleed across the boundary ("滲みだした境界", 2:24.34+)
  const pBleed = easeOut3((t - 144.34) / 4.2);
  if (pBleed > 0) {
    ctx.save();
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.58, 12, w * 0.5, h * 0.58, 460 * pBleed);
    grad.addColorStop(0, "rgba(184, 56, 94, 0.52)");
    grad.addColorStop(0.55, "rgba(184, 56, 94, 0.24)");
    grad.addColorStop(1, "rgba(184, 56, 94, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // White chalk boundary line dissolving across center
  ctx.save();
  ctx.strokeStyle = PALETTE.NEG_CHALK;
  ctx.lineWidth = 2;
  ctx.setLineDash([16, 12]);
  ctx.globalAlpha = 0.65 * (1 - pBleed * 0.5);
  ctx.beginPath();
  ctx.moveTo(100, h * 0.58);
  ctx.lineTo(w - 100, h * 0.58);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Unmasked vulnerable Mizuki close-up (zero magenta fringe verified on #14131C!)
  const enter = easeOut3((t - 143.25) / 0.8);
  drawCard(ctx, res.cards?.mizuki_c_unmasked, w * 0.5, h + 15, 980, { alpha: clamp01(enter * 1.3) });

  // At 2:31.25 dead-stop silence: brass heart-clasp safety pin springs open (0 -> 28 deg)
  const openDeg = t >= 151.25 ? 28 * easeOut3((t - 151.25) / 0.25) : 0;
  drawHeartSafetyPin(ctx, w * 0.80, h * 0.78, 1.5, -0.15, openDeg);

  // Diegetic lyrics in crisp vellum white
  const line = activeLineAt(res.lyrics, t);
  if (line) {
    drawSungRow(ctx, line, t, w / 2, 130, {
      align: "center",
      font: "700 46px serif",
      color: PALETTE.NEG_CHALK,
    });
  }
}
