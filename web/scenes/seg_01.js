// Seg 01 — Intro (0:00.00–0:06.35): Flatbed 2D drafting lines, folded corner pocket, brass heart pin, title stamp
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawVellumBase, drawBastingStitch, drawHeartSafetyPin } from "../lib/pattern.js";

export const name = "seg_01";
export const start = 0.0;
export const duration = 6.35;

export function draw(ctx, t, w = 1920, h = 1080) {
  drawVellumBase(ctx, w, h, false);

  // Beat-locked intersecting drafting lines (enter at 0.25s and 1.65s)
  const pLine1 = easeOut3((t - 0.25) / 0.55);
  const pLine2 = easeOut3((t - 1.65) / 0.55);

  ctx.save();
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 2.5;
  if (pLine1 > 0) {
    ctx.beginPath();
    ctx.moveTo(120, h * 0.62);
    ctx.lineTo(120 + (w - 240) * pLine1, h * 0.34);
    ctx.stroke();
  }
  if (pLine2 > 0) {
    ctx.strokeStyle = PALETTE.SLATE_CHALK;
    ctx.setLineDash([14, 8]);
    ctx.beginPath();
    ctx.moveTo(w * 0.32, 100);
    ctx.lineTo(w * 0.58, 100 + (h - 200) * pLine2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();

  // Center folded cream vellum pocket ("秘め事" fold, enters 2.40s)
  const pFold = easeOut3((t - 2.40) / 0.60);
  if (pFold > 0) {
    ctx.save();
    ctx.translate(w * 0.5, h * 0.48);
    const pw = 420, ph = 280;
    // Paper shadow
    ctx.fillStyle = "rgba(27,25,36,0.10)";
    ctx.fillRect(-pw / 2 + 8, -ph / 2 + 10, pw, ph);
    // Paper body
    ctx.fillStyle = "#FAF7F0";
    ctx.strokeStyle = PALETTE.CARBON_INK;
    ctx.lineWidth = 2.5;
    ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
    ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);

    // 2.5D folding top flap (foreshortened with cos)
    const flapH = 120 * Math.cos((1 - pFold) * Math.PI * 0.48);
    ctx.fillStyle = PALETTE.VELLUM_CREAM;
    ctx.beginPath();
    ctx.moveTo(-pw / 2, -ph / 2);
    ctx.lineTo(pw / 2, -ph / 2);
    ctx.lineTo(0, -ph / 2 + flapH);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Basting stitch sealing the fold (3.20s -> 4.10s)
    const pStitch = clamp01((t - 3.20) / 0.90);
    drawBastingStitch(ctx, -pw / 2 + 24, -ph / 2 + 95, pw / 2 - 24, -ph / 2 + 95, pStitch);
    ctx.restore();
  }

  // Brass heart-clasp safety pin drops cleanly onto intersection at 4.25s
  const pPin = easeOut3((t - 4.25) / 0.28);
  if (pPin > 0) {
    const imp = beatImpulse(t, 4.25, 0.20);
    const yOff = (1 - pPin) * -45;
    drawHeartSafetyPin(ctx, w * 0.5, h * 0.48 - 22 + yOff, 1.35 + imp * 0.06, -0.18, 0);
  }

  // Title stamp in pattern corner box at 4.95s
  if (t >= 4.95) {
    const imp = beatImpulse(t, 4.95, 0.18);
    ctx.save();
    const bx = w - 500, by = h - 190, bw = 420, bh = 112;
    ctx.translate(bx + bw / 2, by + bh / 2);
    ctx.scale(1 + imp * 0.03, 1 + imp * 0.03);
    ctx.translate(-bw / 2, -bh / 2);

    ctx.fillStyle = PALETTE.VELLUM_CREAM;
    ctx.strokeStyle = PALETTE.CARBON_INK;
    ctx.lineWidth = 2.5;
    ctx.fillRect(0, 0, bw, bh);
    ctx.strokeRect(0, 0, bw, bh);

    ctx.fillStyle = PALETTE.SLATE_CHALK;
    ctx.font = "600 18px monospace";
    ctx.fillText("PATTERN NO. 25-04 // 171.01 BPM", 20, 32);

    ctx.fillStyle = PALETTE.CARBON_INK;
    ctx.font = "700 44px serif";
    ctx.fillText("アイディスマイル", 20, 88);
    ctx.restore();
  }
}
