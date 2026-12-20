// Design A — Lightweight 2.5D Depth Projection & MOTION-AUDIT-Safe Camera
import { clamp01, easeOut3 } from "./score.js";

/**
 * Project a 2.5D plane at depth z (0 = camera focal plane, >0 = deeper behind, <0 = closer).
 * Keeps verticals strictly vertical (0 deg roll) per RepressedAlliance camera rules.
 */
export function project25D(x, y, z, camX = 0, camY = 0, camZ = 0, focal = 900, cx = 960, cy = 540) {
  const dz = Math.max(120, focal + (z - camZ));
  const scale = focal / dz;
  return {
    x: cx + (x - camX) * scale,
    y: cy + (y - camY) * scale,
    scale,
  };
}

/**
 * Draw a 2.5D turning cardstock/tag/sheet using horizontal cos(theta) foreshortening
 * with physical 1-2px cardstock edge thickness.
 */
export function drawTurningCard(ctx, cx, cy, w, h, angleRad, drawFront, drawBack, edgeColor = "#1B1924") {
  const cosA = Math.cos(angleRad);
  const showingFront = cosA >= 0;
  const absCos = Math.max(0.02, Math.abs(cosA));
  const edgeThick = (1 - absCos) * 6;

  ctx.save();
  ctx.translate(cx, cy);

  // Cardstock thickness edge when near 90 deg
  if (edgeThick > 0.5) {
    ctx.fillStyle = edgeColor;
    ctx.fillRect(- (w * absCos) / 2 - edgeThick / 2, -h / 2, w * absCos + edgeThick, h);
  }

  ctx.scale(absCos, 1);
  if (showingFront) {
    drawFront(ctx, w, h);
  } else {
    drawBack(ctx, w, h);
  }
  ctx.restore();
}

/** Smooth one-way dolly/pan helper (no oscillation, MOTION AUDIT safe) */
export function smoothPan(t, t0, t1, a, b) {
  return a + (b - a) * easeOut3(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
}
