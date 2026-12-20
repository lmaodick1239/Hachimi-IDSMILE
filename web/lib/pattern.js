// Design A — Procedural Dressmaker's Pattern Vellum & Tailor Hardware Primitives
import { PALETTE } from "./palette.js";

/** Draw uncoated vellum paper background with subtle drafting margin & registration ticks */
export function drawVellumBase(ctx, w, h, negative = false) {
  ctx.fillStyle = negative ? PALETTE.NEG_GROUND : PALETTE.VELLUM_CREAM;
  ctx.fillRect(0, 0, w, h);

  // Subtle 64px drafting grid
  ctx.save();
  ctx.strokeStyle = negative ? "rgba(244,239,230,0.08)" : "rgba(110,119,140,0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 64; x < w; x += 64) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
  }
  for (let y = 64; y < h; y += 64) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
  }
  ctx.stroke();

  // Outer 48px pattern border & corner registration crosshairs
  const m = 48;
  ctx.strokeStyle = negative ? PALETTE.NEG_SLATE : PALETTE.SLATE_CHALK;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([12, 8]);
  ctx.strokeRect(m, m, w - m * 2, h - m * 2);
  ctx.setLineDash([]);

  const corners = [[m, m], [w - m, m], [m, h - m], [w - m, h - m]];
  ctx.strokeStyle = negative ? PALETTE.NEG_CHALK : PALETTE.CARBON_INK;
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy); ctx.lineTo(cx + 14, cy);
    ctx.moveTo(cx, cy - 14); ctx.lineTo(cx, cy + 14);
    ctx.stroke();
  }
  ctx.restore();
}

/** Draw dashed carmine basting stitch along a line from (x0,y0) to (x1,y1) with progress 0..1 */
export function drawBastingStitch(ctx, x0, y0, x1, y1, progress = 1, color = PALETTE.CARMINE_THREAD) {
  if (progress <= 0) return;
  const ex = x0 + (x1 - x0) * progress;
  const ey = y0 + (y1 - y0) * progress;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  ctx.restore();
}

/** Draw the canon Hide-Crinoline brass heart-clasp safety pin (closed or open angle) */
export function drawHeartSafetyPin(ctx, x, y, scale = 1, angleRad = 0, openDeg = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.scale(scale, scale);

  // Subtle hard paper contact shadow
  ctx.fillStyle = "rgba(27,25,36,0.14)";
  ctx.beginPath();
  ctx.ellipse(4, 10, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Spring coil (left)
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.fillStyle = PALETTE.BRASS_ACCENT;
  ctx.lineWidth = 3;

  // Lower spine bar
  ctx.beginPath();
  ctx.moveTo(-55, 8);
  ctx.lineTo(44, 8);
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.strokeStyle = PALETTE.BRASS_ACCENT;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Upper needle bar (rotates open from coil)
  ctx.save();
  ctx.translate(-55, 2);
  ctx.rotate((-openDeg * Math.PI) / 180);
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(96, -6);
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 6.5;
  ctx.stroke();
  ctx.strokeStyle = PALETTE.BRASS_ACCENT;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Left spring loop
  ctx.beginPath();
  ctx.arc(-55, 2, 10, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS_ACCENT;
  ctx.fill();
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Right brass heart-clasp guard
  ctx.save();
  ctx.translate(48, 2);
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.bezierCurveTo(-18, 2, -20, -16, -8, -16);
  ctx.bezierCurveTo(-2, -16, 0, -10, 0, -8);
  ctx.bezierCurveTo(0, -10, 2, -16, 8, -16);
  ctx.bezierCurveTo(20, -16, 18, 2, 0, 14);
  ctx.closePath();
  ctx.fillStyle = PALETTE.BRASS_ACCENT;
  ctx.fill();
  ctx.strokeStyle = PALETTE.CARBON_INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}
