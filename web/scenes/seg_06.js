// Seg 06 — Chorus 1 Tag (1:01.50–1:04.75): Twin pattern-card split ("居たい" / "痛い") + drafting-compass tunnel arch
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawVellumBase, drawBastingStitch } from "../lib/pattern.js";

export const name = "seg_06";
export const start = 61.50;
export const duration = 3.25;

export function draw(ctx, t, w = 1920, h = 1080) {
  drawVellumBase(ctx, w, h, false);

  const local = t - start;
  const showItai1 = t >= 62.12; // "居たい"
  const showItai2 = t >= 62.82; // "痛い"
  const showWhich = t >= 63.45; // "のどっちだ" (locks during 63.50-64.25 silence)

  // Center vertical divider seam
  ctx.save();
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2, 72);
  ctx.lineTo(w / 2, h - 72);
  ctx.stroke();
  ctx.restore();

  // LEFT CARD: "居たい" (Want to Stay — gentle carmine basting stitch)
  if (showItai1) {
    const imp = beatImpulse(t, 62.12, 0.20);
    ctx.save();
    ctx.translate(w * 0.25, h * 0.48);
    ctx.scale(1 + imp * 0.03, 1 + imp * 0.03);

    // Soft overlapping drafting circle
    ctx.strokeStyle = PALETTE.SLATE_CHALK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.stroke();

    drawBastingStitch(ctx, -220, 120, 220, 120, easeOut3((t - 62.12) / 0.35));

    ctx.fillStyle = PALETTE.CARBON_INK;
    ctx.font = "700 132px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("居たい", 0, -10);

    ctx.fillStyle = PALETTE.SLATE_CHALK;
    ctx.font = "600 22px monospace";
    ctx.fillText("SIDE A // WANT TO STAY", 0, 165);
    ctx.restore();
  }

  // RIGHT CARD: "痛い" (It Hurts — drafting-compass tunnel arch echoing 019-03 + carmine needle prick)
  if (showItai2) {
    const imp = beatImpulse(t, 62.82, 0.20);
    ctx.save();
    ctx.translate(w * 0.75, h * 0.48);
    ctx.scale(1 + imp * 0.03, 1 + imp * 0.03);

    // Concentric drafting-compass tunnel arches
    ctx.strokeStyle = PALETTE.SLATE_CHALK;
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const r = 135 + i * 42;
      ctx.beginPath();
      ctx.arc(0, 60, r, Math.PI, 0);
      ctx.lineTo(r, 150);
      ctx.moveTo(-r, 60);
      ctx.lineTo(-r, 150);
      ctx.stroke();
    }

    // Single crisp carmine needle-prick ink dot
    ctx.fillStyle = PALETTE.CARMINE_THREAD;
    ctx.beginPath();
    ctx.arc(0, 118, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.CARMINE_THREAD;
    ctx.font = "700 132px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("痛い", 0, -10);

    ctx.fillStyle = PALETTE.SLATE_CHALK;
    ctx.font = "600 22px monospace";
    ctx.fillText("SIDE B // IT HURTS", 0, 165);
    ctx.restore();
  }

  // Center suspended brass needle + "のどっちだ" during dead silence pocket
  if (showWhich) {
    ctx.save();
    const bob = Math.sin(clamp01((t - 63.45) / 0.8) * Math.PI) * 3;
    // Needle suspended vertically on center seam
    ctx.strokeStyle = PALETTE.CARBON_INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(w / 2, 160 + bob);
    ctx.lineTo(w / 2, 340 + bob);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.BRASS_ACCENT;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Label box
    ctx.fillStyle = PALETTE.VELLUM_CREAM;
    ctx.strokeStyle = PALETTE.CARBON_INK;
    ctx.lineWidth = 2.5;
    ctx.fillRect(w / 2 - 190, h - 210, 380, 76);
    ctx.strokeRect(w / 2 - 190, h - 210, 380, 76);

    ctx.fillStyle = PALETTE.CARBON_INK;
    ctx.font = "700 40px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("のどっちだ", w / 2, h - 172);
    ctx.restore();
  }
}
