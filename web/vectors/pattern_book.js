// IDSMILE — Handcrafted Articulated Vector Rig: The Impossible Pattern Book (Chorus 2)
// Uses vendored flubber (bodice <-> arched window <-> skirt morphing portals),
// svg-path-properties (weaving ribbon motion paths), and opentype.js (glyph stencil windows).

import { PALETTE } from "../lib/palette.js";
import { makeMorph, makeMotionPath, getGlyphVector } from "../lib/svg_mg.js";

// Normalized (-260..+260, -340..+340) SVG silhouettes for flubber portal morphing!
const D_BODICE =
  "M -85 -310 Q 0 -225 85 -310 L 185 -270 C 130 -160 165 -60 225 -10 L 185 320 L -185 320 L -225 -10 C -165 -60 -130 -160 -185 -270 Z";
const D_ARCH_WINDOW =
  "M -210 320 L -210 -90 C -210 -245 -115 -330 0 -330 C 115 -330 210 -245 210 -90 L 210 320 Z";
const D_CRINOLINE =
  "M -95 -300 Q 0 -325 95 -300 L 115 -140 C 210 -40 260 150 275 315 Q 0 355 -275 315 C -260 150 -210 -40 -115 -140 Z";

let _morphBodiceToArch = null;
let _morphArchToCrinoline = null;

export function getPortalPath(phase01) {
  if (!_morphBodiceToArch) {
    _morphBodiceToArch = makeMorph(D_BODICE, D_ARCH_WINDOW, { maxSegmentLength: 10 });
    _morphArchToCrinoline = makeMorph(D_ARCH_WINDOW, D_CRINOLINE, { maxSegmentLength: 10 });
  }
  const u = Math.max(0, Math.min(2, phase01));
  if (u <= 1) return _morphBodiceToArch.at(u);
  return _morphArchToCrinoline.at(u - 1);
}

let _corridorRibbonPath = null;
export function getCorridorRibbon() {
  if (!_corridorRibbonPath) {
    _corridorRibbonPath = makeMotionPath(
      "M -80 860 C 260 720, 420 260, 740 420 C 1020 560, 1140 840, 1460 520 C 1660 320, 1780 260, 2020 340"
    );
  }
  return _corridorRibbonPath;
}

/**
 * Accordion-Folded Vector Paper Corridor:
 * Alternating illuminated vellum and deep cobalt-midnight creased paper walls receding into a vanishing point.
 */
export function drawFoldedPaperCorridor(ctx, w, h, scrollZ, foldAngle = 0.5) {
  const vx = w * 0.50;
  const vy = h * 0.48;

  ctx.save();
  // Deep corridor vanishing void
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // Draw 9 receding accordion-folded paper bay ribs (back -> front)
  const numBays = 9;
  for (let i = numBays; i >= 0; i--) {
    const raw = (i - (scrollZ % 1)) / numBays;
    if (raw <= 0.03) continue;
    const zScale = Math.pow(1 - raw, 1.85) * 1.15 + 0.06;
    const bw = w * 0.58 * zScale;
    const bh = h * 0.58 * zScale;
    const creaseOffset = (i % 2 === 0 ? 1 : -1) * 48 * foldAngle * zScale;

    const lx = vx - bw + creaseOffset;
    const rx = vx + bw - creaseOffset;
    const ty = vy - bh;
    const by = vy + bh;

    // Alternating Cobalt / Vellum facet shading
    const isLight = i % 2 === 0;
    ctx.strokeStyle = isLight ? PALETTE.VELLUM : PALETTE.COBALT;
    ctx.lineWidth = Math.max(1.2, 3.2 * zScale);
    ctx.globalAlpha = Math.min(0.88, 0.16 + zScale * 0.72);

    // Architectural folded frame
    ctx.beginPath();
    ctx.moveTo(lx, ty);
    ctx.lineTo(rx, ty);
    ctx.lineTo(rx, by);
    ctx.lineTo(lx, by);
    ctx.closePath();
    ctx.stroke();

    // Diagonal crease fold lines connecting corners toward vanishing point
    ctx.globalAlpha *= 0.45;
    ctx.beginPath();
    ctx.moveTo(lx, ty); ctx.lineTo(vx, vy);
    ctx.moveTo(rx, ty); ctx.lineTo(vx, vy);
    ctx.moveTo(rx, by); ctx.lineTo(vx, vy);
    ctx.moveTo(lx, by); ctx.lineTo(vx, vy);
    ctx.stroke();

    // Dressmaking dart notches along inner fold edges
    if (zScale > 0.25) {
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = isLight ? PALETTE.BRASS : PALETTE.CARMINE;
      const ny = (ty + by) * 0.5;
      ctx.beginPath();
      ctx.moveTo(lx, ny - 8 * zScale);
      ctx.lineTo(lx + 14 * zScale, ny);
      ctx.lineTo(lx, ny + 8 * zScale);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(rx, ny - 8 * zScale);
      ctx.lineTo(rx - 14 * zScale, ny);
      ctx.lineTo(rx, ny + 8 * zScale);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * Impossible Measuring-Tape Staircase:
 * A brass/vellum tailor's tape folding into crisp 3D-like steps with millimeter ticks & cm numbers.
 */
export function drawMeasuringTapeStaircase(ctx, startX, startY, steps, stepW, stepH, progress, flipX = 1) {
  ctx.save();
  ctx.translate(startX, startY);
  ctx.scale(flipX, 1);

  const visibleSteps = Math.ceil(steps * Math.max(0, Math.min(1, progress)));
  for (let i = 0; i < visibleSteps; i++) {
    const localP = Math.max(0, Math.min(1, progress * steps - i));
    const sx = i * stepW;
    const sy = -i * stepH;
    const tw = stepW * localP;
    const depth = 52;

    // Step riser (shadowed brass-olive face)
    ctx.fillStyle = PALETTE.BRASS;
    ctx.fillRect(sx, sy, 14, stepH);
    ctx.strokeStyle = PALETTE.MIDNIGHT;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(sx, sy, 14, stepH);

    // Step tread (illuminated vellum measuring tape face)
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + tw, sy);
    ctx.lineTo(sx + tw + depth * 0.55, sy - depth * 0.35);
    ctx.lineTo(sx + depth * 0.55, sy - depth * 0.35);
    ctx.closePath();
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fill();
    ctx.strokeStyle = PALETTE.MIDNIGHT;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Centimeter ruler ticks along the front edge of each tread
    if (localP > 0.35) {
      ctx.strokeStyle = PALETTE.MIDNIGHT;
      ctx.lineWidth = 1.4;
      for (let t = 1; t <= 4; t++) {
        const tx = sx + (tw * t) / 5;
        ctx.beginPath();
        ctx.moveTo(tx, sy);
        ctx.lineTo(tx + 5, sy - (t === 2 ? 12 : 7));
        ctx.stroke();
      }
      // Crisp cm numeral stamped on every 2nd step
      if (i % 2 === 0 && localP > 0.7) {
        ctx.fillStyle = PALETTE.CARMINE;
        ctx.font = "900 18px 'EditorialBlack', sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText(String((i + 1) * 5), sx + 14, sy - 4);
      }
    }
  }
  ctx.restore();
}

/**
 * Draw an opentype.js Japanese glyph vector either as a bold outlined drafting blueprint
 * OR as a clipping mask window showing a callback's world INSIDE the letters!
 */
export function drawGlyphStencilWindow(ctx, text, cx, cy, fontSize, drawInsideFn, opts = {}) {
  const {
    strokeColor = PALETTE.VELLUM,
    lineWidth = 3,
    fallbackFill = PALETTE.COBALT,
  } = opts;

  const gv = getGlyphVector("black", text, fontSize);
  if (!gv) {
    // Graceful fallback while font buffer finishes loading on first frame
    ctx.save();
    ctx.font = `900 ${fontSize}px 'EditorialBlack', sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = fallbackFill;
    ctx.fillText(text, cx, cy);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.strokeText(text, cx, cy);
    ctx.restore();
    return;
  }

  const tx = cx - (gv.x1 + gv.w * 0.5);
  const ty = cy - (gv.y1 + gv.h * 0.5);

  ctx.save();
  ctx.translate(tx, ty);
  ctx.save();
  ctx.clip(gv.path2d);
  // Reset transform for the world drawn inside the letter stencil!
  ctx.translate(-tx, -ty);
  if (drawInsideFn) drawInsideFn();
  ctx.restore();

  // Crisp vector glyph outline on top
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = "round";
  ctx.stroke(gv.path2d);
  ctx.restore();
}
