// Seg 04 — Pre-Chorus 1 (0:35.75–0:38.75): 3.0s kick dropout, Mizuki chest-pin hesitation close-up
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3 } from "../lib/score.js";
import { drawVellumBase, drawBastingStitch } from "../lib/pattern.js";
import { smoothPan } from "../lib/camera.js";
import { drawSungColumn, activeLineAt } from "../lib/type.js";
import { drawCard } from "../lib/cards.js";

export const name = "seg_04";
export const start = 35.75;
export const duration = 3.0; // 35.75 -> 38.75

export function draw(ctx, t, w = 1920, h = 1080, res = {}) {
  drawVellumBase(ctx, w, h, false);

  const local = clamp01((t - start) / duration);
  // Subtle one-way push-in across the 3.0s dropout (MOTION AUDIT safe, zero shake)
  const zoom = smoothPan(t, start, start + duration, 1.0, 1.06);

  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(zoom, zoom);
  ctx.translate(-w / 2, -h / 2);

  // Subtle concentric drafting target centered on her chest pin
  ctx.strokeStyle = "rgba(110,119,140,0.32)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 8]);
  for (const r of [240, 360, 480]) {
    ctx.beginPath();
    ctx.arc(w * 0.48, h * 0.62, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  // Tight chest-up Mizuki pin-hesitate card
  drawCard(ctx, res.cards?.mizuki_pin_hesitate, w * 0.48, h + 20, 1020, { shadow: true });

  // Single taut carmine basting thread pulling horizontally across lower third
  drawBastingStitch(ctx, 90, h * 0.84, w - 90, h * 0.84, easeOut3(local * 1.4));
  ctx.restore();

  // Diegetic vertical lyric: "外せない 秘め事"
  const line = activeLineAt(res.lyrics, t);
  if (line) {
    drawSungColumn(ctx, line, t, 1620, 220, {
      fontSize: 52,
      stepY: 64,
      color: PALETTE.CARMINE_THREAD,
    });
  }

  // Technical spec tag
  ctx.fillStyle = PALETTE.SLATE_CHALK;
  ctx.font = "600 18px monospace";
  ctx.fillText("FOLD // PINNED SHUT — DO NOT UNFASTEN", 84, 96);
}
