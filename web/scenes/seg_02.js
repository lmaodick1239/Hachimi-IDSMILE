// Seg 02 — Verse 1A (0:06.35–0:16.50): Flat-lay editorial lookbook, intersecting lines, pinned swatches, Mizuki smile
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawVellumBase, drawBastingStitch } from "../lib/pattern.js";
import { drawSungRow, drawSungColumn, activeLineAt } from "../lib/type.js";
import { drawCard } from "../lib/cards.js";

export const name = "seg_02";
export const start = 6.35;
export const duration = 10.15; // 6.35 -> 16.50

function drawSwatch(ctx, x, y, w, h, rot, fill, label, progress) {
  if (progress <= 0) return;
  const s = 0.85 + 0.15 * easeOut3(progress);
  ctx.save();
  ctx.globalAlpha = clamp01(progress * 2);
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.fillStyle = "rgba(27,25,36,0.12)";
  ctx.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  ctx.fillStyle = fill;
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 2;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  // Brass pin head at top center
  ctx.beginPath();
  ctx.arc(0, -h / 2 + 16, 7, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS_ACCENT;
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.CARBON_INK;
  ctx.font = "600 15px monospace";
  ctx.textAlign = "center";
  ctx.fillText(label, 0, h / 2 - 14);
  ctx.restore();
}

export function draw(ctx, t, w = 1920, h = 1080, res = {}) {
  drawVellumBase(ctx, w, h, false);

  // Intersecting drafting lines ("交わる線と線")
  const pGrid = easeOut3((t - 6.35) / 0.8);
  ctx.save();
  ctx.strokeStyle = PALETTE.SLATE_CHALK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(140, 260); ctx.lineTo(140 + 1640 * pGrid, 760);
  ctx.moveTo(1780, 220); ctx.lineTo(1780 - 1640 * pGrid, 820);
  ctx.stroke();
  ctx.restore();

  // Pinned fashion swatches ("着飾る大好きな アレコレソレ", 9.15s+)
  drawSwatch(ctx, 320, 320, 210, 150, -0.08, "#FAF7F0", "LACE // 01", (t - 9.15) / 0.35);
  drawSwatch(ctx, 410, 690, 220, 140, 0.06, "#E3B8C6", "SATIN // 02", (t - 10.15) / 0.35);
  drawSwatch(ctx, 1570, 350, 200, 150, 0.07, "#F4EFE6", "RIBBON // 03", (t - 11.15) / 0.35);

  // Carmine basting thread frame around Mizuki ("譲れないアイデンティティ", 13.40s+)
  const pFrame = clamp01((t - 13.40) / 1.4);
  drawBastingStitch(ctx, 640, 140, 1280, 140, pFrame);
  drawBastingStitch(ctx, 640, 940, 1280, 940, pFrame);

  // Hero Mizuki waist-up smile card
  const enter = easeOut3((t - 6.60) / 0.55);
  const imp = beatImpulse(t, 15.16, 0.20);
  const card = res.cards?.mizuki_v1a_smile;
  drawCard(ctx, card, w * 0.52, h + 18 + (1 - enter) * 60, 950 * (1 + imp * 0.02), {
    alpha: clamp01(enter * 1.4),
    shadow: true,
  });

  // Diegetic lyrics from lyrics_timed.json
  const line = activeLineAt(res.lyrics, t);
  if (line) {
    if (line.id === "1" || line.id === "2") {
      drawSungRow(ctx, line, t, 140, 130, { font: "700 44px serif", color: PALETTE.CARBON_INK });
    } else {
      drawSungColumn(ctx, line, t, 1680, 220, {
        fontSize: 44,
        color: line.id === "4" ? PALETTE.CARMINE_THREAD : PALETTE.CARBON_INK,
      });
    }
  }
}
