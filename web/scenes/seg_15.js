// Seg 15 — Outro Coda (2:56.25–3:00.63): Flatbed muslin, "居たい" & "痛い" stitched together, shears snip loose tail at 2:58.25 cutoff
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawVellumBase, drawBastingStitch, drawHeartSafetyPin } from "../lib/pattern.js";

export const name = "seg_15";
export const start = 176.25;
export const duration = 4.381; // 176.25 -> 180.631

/** Crisp procedural SVG-style dressmaker shears (zero AI needed) */
function drawShears(ctx, x, y, openAngleRad = 0.25) {
  ctx.save();
  ctx.translate(x, y);

  // Upper blade + bow
  ctx.save();
  ctx.rotate(-openAngleRad);
  ctx.fillStyle = "#B9C0CE";
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -14); ctx.lineTo(-220, -4); ctx.lineTo(0, 8); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(95, -42, 62, 34, -0.15, 0, Math.PI * 2);
  ctx.lineWidth = 14; ctx.stroke();
  ctx.restore();

  // Lower blade + bow
  ctx.save();
  ctx.rotate(openAngleRad);
  ctx.fillStyle = "#9BA4B5";
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 14); ctx.lineTo(-220, 4); ctx.lineTo(0, -8); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(82, 42, 46, 32, 0.15, 0, Math.PI * 2);
  ctx.lineWidth = 14; ctx.stroke();
  ctx.restore();

  // Brass pivot screw
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS_ACCENT;
  ctx.fill();
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.restore();
}

export function draw(ctx, t, w = 1920, h = 1080) {
  drawVellumBase(ctx, w, h, false);

  const snipped = t >= 178.25; // Sharp audio cutoff at 2:58.25
  const snipProgress = easeOut3((t - 178.25) / 0.12);

  // Shared carmine stitch binding BOTH words permanently onto the cloth
  drawBastingStitch(ctx, 260, h * 0.56, 1340, h * 0.56, 1);

  // Loose tail thread on right — drops slightly after snip
  const tailDrop = snipped ? 26 * snipProgress : 0;
  drawBastingStitch(ctx, 1365, h * 0.56 + tailDrop, 1660, h * 0.56 + tailDrop * 1.4, 1);

  // Both "居たい" and "痛い" stitched side by side
  if (t >= 176.85) {
    const imp1 = beatImpulse(t, 176.85, 0.18);
    ctx.save();
    ctx.translate(w * 0.34, h * 0.44);
    ctx.scale(1 + imp1 * 0.03, 1 + imp1 * 0.03);
    ctx.fillStyle = PALETTE.CARBON_INK;
    ctx.font = "700 124px serif";
    ctx.textAlign = "center";
    ctx.fillText("居たい", 0, 0);
    ctx.restore();
  }
  if (t >= 177.55) {
    const imp2 = beatImpulse(t, 177.55, 0.18);
    ctx.save();
    ctx.translate(w * 0.62, h * 0.44);
    ctx.scale(1 + imp2 * 0.03, 1 + imp2 * 0.03);
    ctx.fillStyle = PALETTE.CARMINE_THREAD;
    ctx.font = "700 124px serif";
    ctx.textAlign = "center";
    ctx.fillText("痛い", 0, 0);
    ctx.restore();
  }

  // Open brass heart-clasp safety pin resting beside the shared seam
  drawHeartSafetyPin(ctx, w * 0.48, h * 0.74, 1.45, 0.08, 28);

  // Procedural dressmaker shears closing cleanly on the loose tail at 2:58.25
  const openAngle = snipped ? 0.28 * (1 - snipProgress) : 0.28;
  drawShears(ctx, 1520, h * 0.56, openAngle);

  // Quiet coda subtitle
  if (t >= 178.0) {
    ctx.fillStyle = PALETTE.SLATE_CHALK;
    ctx.font = "600 22px monospace";
    ctx.textAlign = "center";
    ctx.fillText("IDSMILE // END OF PATTERN", w / 2, h - 92);
  }
}
