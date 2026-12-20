// Design A — Pure-JS 2.5D Perspective Projection Engine for HTML5 Canvas 2D
// Inspired by RepressedAlliance's LostOnesWeeping (seg_09.js turning card fence) & Kokoro (verse2_overflow.js).
// Zero Three.js / Blender overhead: real (x,y,z) projection, 0-deg camera roll, painter's Z-sort,
// two-sided turning cardstock sheets with physical edge thickness & directional lighting, and 3D hinged flaps.

import { PALETTE } from "./palette.js";

export class Camera25D {
  constructor(x = 0, y = 0, z = 0, focal = 920, w = 1920, h = 1080) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.focal = focal;
    this.cx = w / 2;
    this.cy = h / 2;
  }

  /** Project 3D world point (wx, wy, wz) -> 2D screen {x, y, scale, dz, visible} */
  project(wx, wy, wz) {
    const dz = this.focal + (wz - this.z);
    if (dz <= 40) return { x: 0, y: 0, scale: 0, dz, visible: false };
    const scale = this.focal / dz;
    return {
      x: this.cx + (wx - this.x) * scale,
      y: this.cy + (wy - this.y) * scale,
      scale,
      dz,
      visible: true,
    };
  }
}

/**
 * Draw a 3D perspective floor / ceiling drafting grid (keeps verticals strictly vertical).
 */
export function drawPerspectiveGrid(ctx, cam, yPlane, zStart, zEnd, zStep, xHalf, xStep, color = PALETTE.COBALT, alpha = 0.28) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = alpha;

  // Longitudinal Z lines receding to horizon
  for (let x = -xHalf; x <= xHalf; x += xStep) {
    const p0 = cam.project(x, yPlane, zStart);
    const p1 = cam.project(x, yPlane, zEnd);
    if (!p0.visible || !p1.visible) continue;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
  }

  // Transverse X lines stepping into depth
  for (let z = zStart; z <= zEnd; z += zStep) {
    const p0 = cam.project(-xHalf, yPlane, z);
    const p1 = cam.project(xHalf, yPlane, z);
    if (!p0.visible || !p1.visible) continue;
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draw a real 2-sided turning cardstock / vellum pattern card in 3D space (Y-axis yaw rotation).
 * Automatically computes front vs back face, normal lighting shade, and 3D cardstock edge thickness!
 */
export function drawTurningCard3D(ctx, cam, opts) {
  const {
    x, y, z, w, h,
    rotY = 0,         // Y-axis turn angle in radians
    tiltZ = 0,        // Subtle Z-tilt in radians
    frontColor = PALETTE.VELLUM,
    backColor = "#181B2C",
    frontBorder = PALETTE.COBALT,
    backBorder = PALETTE.CARMINE,
    frontImg = null,
    backImg = null,
    frontAlpha = 0.96,
    thickness = 6,
  } = opts;

  const p = cam.project(x, y, z);
  if (!p.visible || p.scale < 0.04) return;

  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const showingFront = cosY >= 0;
  const foreshorten = Math.max(0.03, Math.abs(cosY));

  const sw = w * p.scale;
  const sh = h * p.scale;
  const edgeW = Math.abs(sinY) * thickness * p.scale;

  // Hard 2-level directional lighting based on card facing angle
  const shade = 1 - Math.abs(sinY) * 0.28;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(tiltZ);

  // Subtle depth-scaled drop shadow
  ctx.fillStyle = "rgba(10, 9, 16, 0.28)";
  ctx.fillRect(-(sw * foreshorten) / 2 + 8 * p.scale, -sh / 2 + 10 * p.scale, sw * foreshorten, sh);

  // Physical cardstock edge thickness strip
  if (edgeW > 0.6) {
    ctx.fillStyle = PALETTE.BRASS;
    const ex = sinY > 0 ? -(sw * foreshorten) / 2 - edgeW : (sw * foreshorten) / 2;
    ctx.fillRect(ex, -sh / 2, edgeW, sh);
  }

  // Foreshortened face
  ctx.scale(foreshorten, 1);
  ctx.globalAlpha = frontAlpha;
  ctx.fillStyle = showingFront ? frontColor : backColor;
  ctx.fillRect(-sw / 2, -sh / 2, sw, sh);

  const img = showingFront ? frontImg : backImg;
  if (img) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(-sw / 2, -sh / 2, sw, sh);
    ctx.clip();
    ctx.globalAlpha = showingFront ? 0.55 : 0.45;
    // Aspect-preserving contain/cover inside the 3D card (zero stretching!)
    const pad = 6 * p.scale;
    const iw = sw - pad * 2;
    const ih = sh - pad * 2;
    const sc = Math.min(iw / img.width, ih / img.height);
    const dw = img.width * sc;
    const dh = img.height * sc;
    ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
  }

  // Directional cel shade overlay when turned oblique to light
  if (shade < 0.96) {
    ctx.fillStyle = `rgba(18, 17, 26, ${(1 - shade).toFixed(2)})`;
    ctx.fillRect(-sw / 2, -sh / 2, sw, sh);
  }

  // Crisp printed border + center stitch line on back
  ctx.strokeStyle = showingFront ? frontBorder : backBorder;
  ctx.lineWidth = Math.max(1.5, 3.5 * p.scale);
  ctx.strokeRect(-sw / 2, -sh / 2, sw, sh);

  if (!showingFront) {
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = Math.max(1.5, 3 * p.scale);
    ctx.setLineDash([12 * p.scale, 8 * p.scale]);
    ctx.beginPath();
    ctx.moveTo(-sw * 0.38, 0);
    ctx.lineTo(sw * 0.38, 0);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

/**
 * Draw a true 3D Y-hinged book/pattern flap swinging open from hingeX (angle 0 = closed flat, PI*0.65 = swung wide open).
 * Uses real 4-corner perspective projection so the outer edge visibly swells toward the camera as it swings open!
 */
export function drawHingedFlap3D(ctx, cam, hingeX, side, width, height, openAngleRad, fillCol = PALETTE.MIDNIGHT, trimCol = PALETTE.BRASS) {
  // side: -1 for left flap (hinged on left edge), +1 for right flap (hinged on right edge)
  const cosA = Math.cos(openAngleRad);
  const sinA = Math.sin(openAngleRad);
  const outerX = hingeX - side * width * cosA;
  const outerZ = -width * sinA * 0.65; // swings forward toward camera!

  const tl = cam.project(side < 0 ? hingeX : outerX, -height / 2, side < 0 ? 0 : outerZ);
  const tr = cam.project(side < 0 ? outerX : hingeX, -height / 2, side < 0 ? outerZ : 0);
  const br = cam.project(side < 0 ? outerX : hingeX,  height / 2, side < 0 ? outerZ : 0);
  const bl = cam.project(side < 0 ? hingeX : outerX,  height / 2, side < 0 ? 0 : outerZ);
  if (!tl.visible || !tr.visible || !br.visible || !bl.visible) return;

  ctx.save();
  ctx.fillStyle = fillCol;
  ctx.beginPath();
  ctx.moveTo(tl.x, tl.y);
  ctx.lineTo(tr.x, tr.y);
  ctx.lineTo(br.x, br.y);
  ctx.lineTo(bl.x, bl.y);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = trimCol;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw a 3D projected tumbling paper-cut petal with real depth scaling and Z-foreshortening.
 */
export function drawPetal3D(ctx, cam, wx, wy, wz, rotZ, rotX, size, color) {
  const p = cam.project(wx, wy, wz);
  if (!p.visible || p.scale < 0.08) return;
  const r = size * p.scale;
  const flatY = Math.max(0.18, Math.abs(Math.cos(rotX)));

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(rotZ);
  ctx.scale(1, flatY);
  ctx.fillStyle = color;
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = Math.max(1.2, 2 * p.scale);
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 0.85, -r * 0.65, r * 0.95, r * 0.65, 0, r * 1.1);
  ctx.bezierCurveTo(-r * 0.95, r * 0.65, -r * 0.85, -r * 0.65, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw a true 3D projected Carmine ribbon curve weaving in (x, y, z) space.
 */
export function drawRibbon3D(ctx, cam, points3D, color = PALETTE.CARMINE, baseWidth = 8) {
  const proj = points3D.map((pt) => cam.project(pt[0], pt[1], pt[2])).filter((p) => p.visible);
  if (proj.length < 2) return;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (let i = 0; i < proj.length - 1; i++) {
    const a = proj[i], b = proj[i + 1];
    ctx.lineWidth = Math.max(2, baseWidth * ((a.scale + b.scale) * 0.5));
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();
}
