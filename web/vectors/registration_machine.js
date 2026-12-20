// IDSMILE — Handcrafted Articulated Vector Rig: The Registration Machine (Chorus 1)
// Detailed multi-path vector components: spoked brass registration wheels, punched alignment
// sprocket rails, articulated brass clamps, beveled glass lightbox plates, and optical crosshairs.

import { PALETTE } from "../lib/palette.js";

/**
 * Detailed Brass Registration Gear / Vernier Wheel with machined teeth, 6 curved spokes,
 * vernier degree markings, specular arc, and slotted center screw.
 */
export function drawRegistrationWheel(ctx, cx, cy, r, angleRad, opts = {}) {
  const {
    teeth = 24,
    ink = PALETTE.BRASS,
    darkInk = PALETTE.MIDNIGHT,
    accent = PALETTE.CARMINE,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);
  ctx.rotate(angleRad);

  const outerR = r;
  const rootR = r * 0.89;
  const innerRimR = r * 0.76;
  const hubR = r * 0.24;

  // 1. Machined gear-tooth silhouette
  ctx.beginPath();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.36;
    const a3 = a0 + step * 0.64;
    const a4 = a0 + step * 0.78;
    if (i === 0) ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    else ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
    ctx.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
    ctx.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  ctx.closePath();
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.lineWidth = Math.max(1.5, r * 0.018);
  ctx.strokeStyle = darkInk;
  ctx.stroke();

  // 2. Cutout interior void (hollow wheel rim)
  ctx.beginPath();
  ctx.arc(0, 0, innerRimR, 0, Math.PI * 2);
  ctx.fillStyle = darkInk;
  ctx.fill();

  // 3. Recessed vernier scale ring
  ctx.beginPath();
  ctx.arc(0, 0, rootR * 0.94, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.VELLUM;
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = alpha * 0.55;
  ctx.stroke();
  ctx.globalAlpha = alpha;

  // Degree vernier ticks around the brass rim
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const isMaj = i % 3 === 0;
    const r0 = innerRimR + 2;
    const r1 = innerRimR + (isMaj ? r * 0.095 : r * 0.05);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.strokeStyle = isMaj ? PALETTE.VELLUM : darkInk;
    ctx.lineWidth = isMaj ? 2 : 1;
    ctx.stroke();
  }

  // 4. Six curved Victorian/atelier S-spokes
  ctx.strokeStyle = ink;
  ctx.lineWidth = Math.max(4, r * 0.068);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const aMid = a + 0.24;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * hubR, Math.sin(a) * hubR);
    ctx.quadraticCurveTo(
      Math.cos(aMid) * (innerRimR * 0.56),
      Math.sin(aMid) * (innerRimR * 0.56),
      Math.cos(a) * innerRimR,
      Math.sin(a) * innerRimR
    );
    ctx.stroke();
  }

  // 5. Alignment index notch (Carmine jewel indicator on 0 deg)
  ctx.beginPath();
  ctx.moveTo(innerRimR - 8, 0);
  ctx.lineTo(outerR + 6, -5);
  ctx.lineTo(outerR + 6, 5);
  ctx.closePath();
  ctx.fillStyle = accent;
  ctx.fill();

  // 6. Center machined brass hub + slotted screwhead
  ctx.beginPath();
  ctx.arc(0, 0, hubR, 0, Math.PI * 2);
  ctx.fillStyle = ink;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = darkInk;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, hubR * 0.52, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-hubR * 0.38, -hubR * 0.14);
  ctx.lineTo(hubR * 0.38, hubR * 0.14);
  ctx.lineWidth = Math.max(2, r * 0.025);
  ctx.strokeStyle = darkInk;
  ctx.stroke();

  ctx.restore();
}

/**
 * Punched Film / Alignment Sprocket Rail (horizontal or vertical).
 */
export function drawSprocketRail(ctx, x, y, length, thickness, scrollPx, opts = {}) {
  const {
    vertical = false,
    bg = PALETTE.MIDNIGHT,
    holeColor = PALETTE.VELLUM,
    tickColor = PALETTE.BRASS,
    alpha = 1,
  } = opts;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (vertical) ctx.rotate(Math.PI / 2);

  // Rail body
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, length, thickness);

  // Top & bottom brass guide grooves
  ctx.fillStyle = tickColor;
  ctx.fillRect(0, 0, length, 2.5);
  ctx.fillRect(0, thickness - 2.5, length, 2.5);

  // Clip interior for scrolling sprocket holes & ruler ticks
  ctx.beginPath();
  ctx.rect(0, 3, length, thickness - 6);
  ctx.clip();

  const pitch = 44;
  const off = ((scrollPx % pitch) + pitch) % pitch;
  const holeW = 16;
  const holeH = Math.max(8, thickness * 0.36);
  const holeY = (thickness - holeH) * 0.5;

  for (let px = -pitch + off; px < length + pitch; px += pitch) {
    // Rounded rectangular registration punch hole
    ctx.beginPath();
    ctx.roundRect(px, holeY, holeW, holeH, 3);
    ctx.fillStyle = holeColor;
    ctx.fill();
    ctx.strokeStyle = tickColor;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Fine millimeter ticks between holes
    for (let s = 1; s <= 3; s++) {
      const tx = px + holeW + s * 7;
      ctx.beginPath();
      ctx.moveTo(tx, 3);
      ctx.lineTo(tx, s === 2 ? 12 : 8);
      ctx.strokeStyle = tickColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }
  ctx.restore();
}

/**
 * Articulated Pivoting Brass Lightbox Clamp (snaps open/closed on beats).
 * clampOpen: 0 = locked tight onto plate edge, 1 = swung open 55 deg.
 */
export function drawBrassClamp(ctx, pivotX, pivotY, clampOpen, flipX = 1, scale = 1) {
  ctx.save();
  ctx.translate(pivotX, pivotY);
  ctx.scale(flipX * scale, scale);

  // Base mounting bracket
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-22, -16, 36, 32, 5);
  ctx.fill();
  ctx.stroke();

  // Pivoting clamp arm
  ctx.save();
  ctx.rotate(-clampOpen * 0.92);

  // Sculpted curved jaw arm
  ctx.beginPath();
  ctx.moveTo(-6, -10);
  ctx.lineTo(54, -8);
  ctx.quadraticCurveTo(68, -6, 66, 8);
  ctx.lineTo(44, 10);
  ctx.lineTo(40, 4);
  ctx.lineTo(-6, 8);
  ctx.closePath();
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Carmine rubber pressure pad at tip
  ctx.fillStyle = PALETTE.CARMINE;
  ctx.fillRect(46, 5, 16, 6);

  // Knurled thumbscrew knob on top of jaw
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(24, -18, 12, 10);
  ctx.strokeRect(24, -18, 12, 10);
  ctx.restore();

  // Center pivot rivet
  ctx.beginPath();
  ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();
}

/**
 * Precision optical registration target crosshair (printmaker's ⊕ mark).
 */
export function drawRegTarget(ctx, cx, cy, r, color, spinRad = 0) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(spinRad);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r, 0); ctx.lineTo(r, 0);
  ctx.moveTo(0, -r); ctx.lineTo(0, r);
  ctx.stroke();
  // Inner quarter-fill registration wedges
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 0.5); ctx.closePath();
  ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.35, Math.PI, Math.PI * 1.5); ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/**
 * Intricate vector dressmaking bodice pattern drawn inside a glass plate
 * so the Registration Machine looks rich and authentic even with characters hidden!
 */
export function drawVectorBodiceDiagram(ctx, x, y, w, h, color, variant = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;

  // Fine drafting grid inside the plate
  ctx.globalAlpha = 0.14;
  ctx.lineWidth = 1;
  const step = 36;
  for (let gx = step; gx < w; gx += step) {
    ctx.beginPath(); ctx.moveTo(gx, 12); ctx.lineTo(gx, h - 12); ctx.stroke();
  }
  for (let gy = step; gy < h; gy += step) {
    ctx.beginPath(); ctx.moveTo(12, gy); ctx.lineTo(w - 12, gy); ctx.stroke();
  }

  // Tailor's bodice contour + dart + grainline arrow (distinct per member variant)
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 2;
  const cx = w * 0.5;
  const topY = h * 0.14;
  const botY = h * 0.84;
  const bw = w * 0.34;

  ctx.beginPath();
  if (variant % 2 === 0) {
    // Front bodice + sweetheart/sailor neckline + armscye
    ctx.moveTo(cx - bw * 0.45, topY + 28);
    ctx.quadraticCurveTo(cx, topY + 72, cx + bw * 0.45, topY + 28);
    ctx.lineTo(cx + bw * 0.88, topY + 46);
    ctx.bezierCurveTo(cx + bw * 0.58, topY + 130, cx + bw * 0.72, topY + 210, cx + bw * 0.96, topY + 250);
    ctx.lineTo(cx + bw * 0.78, botY);
    ctx.lineTo(cx - bw * 0.78, botY);
    ctx.lineTo(cx - bw * 0.96, topY + 250);
    ctx.bezierCurveTo(cx - bw * 0.72, topY + 210, cx - bw * 0.58, topY + 130, cx - bw * 0.88, topY + 46);
    ctx.closePath();
  } else {
    // Pleated skirt / crinoline panel with flared hem
    ctx.moveTo(cx - bw * 0.65, topY + 40);
    ctx.quadraticCurveTo(cx, topY + 22, cx + bw * 0.65, topY + 40);
    ctx.lineTo(cx + bw * 1.05, botY - 20);
    ctx.quadraticCurveTo(cx, botY + 20, cx - bw * 1.05, botY - 20);
    ctx.closePath();
  }
  ctx.stroke();

  // Dashed seam allowance parallel outline
  ctx.save();
  ctx.setLineDash([7, 5]);
  ctx.lineWidth = 1.2;
  ctx.strokeRect(cx - bw * 0.52, topY + 95, bw * 1.04, (botY - topY) * 0.55);
  ctx.restore();

  // Waist darts (V-cuts)
  ctx.beginPath();
  ctx.moveTo(cx - bw * 0.35, botY);
  ctx.lineTo(cx - bw * 0.25, botY - 140);
  ctx.lineTo(cx - bw * 0.15, botY);
  ctx.moveTo(cx + bw * 0.15, botY);
  ctx.lineTo(cx + bw * 0.25, botY - 140);
  ctx.lineTo(cx + bw * 0.35, botY);
  ctx.stroke();

  // Vertical grainline arrow
  ctx.beginPath();
  ctx.moveTo(cx, topY + 110);
  ctx.lineTo(cx, botY - 40);
  ctx.moveTo(cx - 8, topY + 124); ctx.lineTo(cx, topY + 110); ctx.lineTo(cx + 8, topY + 124);
  ctx.moveTo(cx - 8, botY - 54); ctx.lineTo(cx, botY - 40); ctx.lineTo(cx + 8, botY - 54);
  ctx.stroke();

  ctx.restore();
}

/**
 * Still graphic anime/editorial fingers resting over the brass clasp (Mizuki's bolero cuff
 * + ruffled cream sleeve entering from bottom-right) so the viewer feels human agency
 * holding the secret shut while the Carmine thread pulls taut *underneath* her fingertips.
 */
export function drawStillClaspFingers(ctx, cx, cy, scale = 1, alpha = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  // Soft cast shadow beneath fingertips onto the clasp & vellum
  ctx.fillStyle = "rgba(18, 17, 26, 0.36)";
  ctx.beginPath();
  ctx.ellipse(98, 92, 165, 64, 0.34, 0, Math.PI * 2);
  ctx.fill();

  // Back-of-hand & 3 slender fingers resting gently against the upper-right clasp edge
  const handPath = new Path2D(
    "M 340 270 L 185 112 " +
    "C 150 76, 108 42, 62 22 C 42 14, 34 32, 50 48 L 116 98 " +
    "C 84 82, 48 64, 24 62 C 6 60, 4 80, 24 90 L 106 128 " +
    "C 78 122, 46 116, 26 124 C 12 130, 14 148, 34 152 L 118 168 " +
    "C 140 190, 178 228, 224 275 Z"
  );
  ctx.fillStyle = "#F7ECE4";
  ctx.fill(handPath);
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 3.2;
  ctx.lineJoin = "round";
  ctx.stroke(handPath);

  // Subtle knuckle/finger crease lines
  ctx.strokeStyle = "rgba(18, 17, 26, 0.35)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(82, 54); ctx.lineTo(132, 92);
  ctx.moveTo(64, 96); ctx.lineTo(122, 124);
  ctx.stroke();

  // Ruffled cream cuff + black bolero sleeve entering from lower-right corner
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.beginPath();
  ctx.moveTo(212, 262);
  ctx.quadraticCurveTo(255, 225, 326, 238);
  ctx.lineTo(368, 292);
  ctx.lineTo(240, 310);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2.8;
  ctx.stroke();

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.beginPath();
  ctx.moveTo(245, 295);
  ctx.lineTo(350, 255);
  ctx.lineTo(520, 420);
  ctx.lineTo(340, 460);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();
}

/**
 * THE FIFTH IMAGE — One complete, intricate atelier dress silhouette spanning all 4 quadrant plates
 * around center hub (hubX, hubY).
 * - When locked01 < 1 (plates still traveling), each plate draws its own ink separation blueprint.
 * - The exact instant locked01 -> 1.0, a rich unified overprint fill snaps across the entire dress
 *   so the 4 disconnected blueprint quadrants unmistakably fuse into ONE monumental garment!
 */
export function drawCompleteGarmentPart(ctx, hubX, hubY, scale, color, alpha = 1, locked01 = 0) {
  ctx.save();
  ctx.translate(hubX, hubY);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;

  // 1. Puffed / cuffed atelier sleeves extending outward on upper left & right!
  const leftSleeve = new Path2D(
    "M -112 -248 C -195 -232, -238 -155, -246 -42 L -184 -32 C -172 -118, -148 -164, -104 -178 Z"
  );
  const rightSleeve = new Path2D(
    "M 112 -248 C 195 -232, 238 -155, 246 -42 L 184 -32 C 172 -118, 148 -164, 104 -178 Z"
  );

  // 2. Sculpted corseted bodice + wide flared pleated skirt with asymmetric bustle ruffle
  const dressOutline = new Path2D(
    "M -58 -292 Q 0 -248 58 -292 L 122 -254 C 102 -175, 114 -92, 92 -12 " +
    "L 292 316 Q 0 364 -292 316 L -92 -12 C -114 -92, -102 -175, -122 -254 Z"
  );

  // Blueprint tint while separated -> bold unified gestalt fill snapping in at lock!
  ctx.save();
  ctx.globalAlpha = alpha * (0.14 + locked01 * 0.24);
  ctx.fill(leftSleeve);
  ctx.fill(rightSleeve);
  ctx.fill(dressOutline);
  // Crisp Midnight ink structural core when locked so the 5th image pops unmistakably at thumbnail size!
  if (locked01 > 0.05) {
    ctx.globalAlpha = alpha * locked01 * 0.16;
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fill(dressOutline);
  }
  ctx.restore();

  // Outer silhouette ink contours
  ctx.lineWidth = 3.8 + locked01 * 1.4;
  ctx.lineJoin = "round";
  ctx.stroke(leftSleeve);
  ctx.stroke(rightSleeve);
  ctx.stroke(dressOutline);

  // Ruffled sleeve cuffs
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-252, -44); ctx.quadraticCurveTo(-215, -20, -180, -34);
  ctx.moveTo(252, -44);  ctx.quadraticCurveTo(215, -20, 180, -34);
  ctx.stroke();

  // 3. Layered ruffled sailor/atelier collar + bolero lapels
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-118, -252);
  ctx.quadraticCurveTo(-68, -172, 0, -142);
  ctx.quadraticCurveTo(68, -172, 118, -252);
  ctx.stroke();
  // Inner ruffle trim along collar
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-102, -242);
  ctx.quadraticCurveTo(-56, -182, 0, -158);
  ctx.quadraticCurveTo(56, -182, 102, -242);
  ctx.stroke();

  // 4. Corset waist cincher & vertical boning lines
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-94, -18); ctx.lineTo(94, -18);
  ctx.moveTo(-108, 28); ctx.lineTo(108, 28);
  ctx.stroke();
  ctx.lineWidth = 1.6;
  for (const bx of [-58, -28, 28, 58]) {
    ctx.beginPath();
    ctx.moveTo(bx, -18); ctx.lineTo(bx * 1.12, 28);
    ctx.stroke();
  }

  // 5. Radiating knife-pleats + layered asymmetric side-bustle ruffles on right skirt!
  ctx.lineWidth = 2.2;
  const pleats = [-0.76, -0.52, -0.28, -0.08, 0.08, 0.28, 0.52, 0.76];
  for (const p of pleats) {
    ctx.beginPath();
    ctx.moveTo(p * 106, 28);
    ctx.lineTo(p * 276, 322);
    ctx.stroke();
  }
  // Layered 3-tier bustle ruffle detail on right skirt quadrant (Mizuki's signature skirt!)
  ctx.lineWidth = 2.6;
  for (let tier = 0; tier < 3; tier++) {
    const ty = 135 + tier * 46;
    const tx0 = 78 + tier * 20;
    const tx1 = 186 + tier * 32;
    ctx.beginPath();
    ctx.moveTo(tx0, ty);
    ctx.quadraticCurveTo((tx0 + tx1) * 0.5, ty + 24, tx1, ty - 6);
    ctx.stroke();
  }

  // 6. Scalloped lace hem along skirt bottom
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = -6; i < 6; i++) {
    const x0 = i * 48;
    const x1 = (i + 1) * 48;
    ctx.moveTo(x0, 322 - Math.abs(i + 0.5) * 2.5);
    ctx.quadraticCurveTo((x0 + x1) * 0.5, 352, x1, 322 - Math.abs(i + 0.5) * 2.5);
  }
  ctx.stroke();

  // 7. Signature Carmine chest ribbon bow (always crisp Carmine when locked!)
  ctx.save();
  ctx.strokeStyle = locked01 > 0.5 ? PALETTE.CARMINE : color;
  ctx.fillStyle = locked01 > 0.5 ? PALETTE.CARMINE : color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -142);
  ctx.bezierCurveTo(-58, -176, -66, -104, 0, -132);
  ctx.bezierCurveTo(66, -104, 58, -176, 0, -142);
  ctx.stroke();
  if (locked01 > 0.2) {
    ctx.globalAlpha = alpha * locked01 * 0.55;
    ctx.fill();
    ctx.globalAlpha = alpha;
  }
  ctx.beginPath();
  ctx.moveTo(-8, -130); ctx.lineTo(-36, -66);
  ctx.moveTo(8, -130);  ctx.lineTo(36, -66);
  ctx.stroke();
  ctx.restore();

  // 8. Dashed seam allowance outer drafting contour (fades subtly on lock so solid dress wins!)
  ctx.save();
  ctx.setLineDash([9, 7]);
  ctx.lineWidth = 1.6;
  ctx.globalAlpha = alpha * (0.68 - locked01 * 0.30);
  ctx.scale(1.05, 1.03);
  ctx.stroke(dressOutline);
  ctx.restore();

  ctx.restore();
}

/**
 * Physical Curled / Lifted Paper Corner (bottom-right of a plate):
 * Draws the dark void revealed underneath, soft cast shadow on the paper, and the curled-back
 * paper triangle with brass/cobalt underside print so a snag literally lifts the plate!
 */
export function drawCurledCorner(ctx, rx, by, curlSize, undersideColor = PALETTE.COBALT) {
  if (curlSize <= 1) return;
  const s = curlSize;
  ctx.save();

  // 1. Dark lightbox void exposed underneath the lifted corner
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.beginPath();
  ctx.moveTo(rx, by);
  ctx.lineTo(rx - s, by);
  ctx.lineTo(rx, by - s);
  ctx.closePath();
  ctx.fill();

  // 2. Soft cast shadow thrown diagonally onto the plate surface
  ctx.fillStyle = "rgba(18, 17, 26, 0.28)";
  ctx.beginPath();
  ctx.moveTo(rx - s, by);
  ctx.lineTo(rx - s * 1.16, by - s * 0.92);
  ctx.lineTo(rx, by - s);
  ctx.closePath();
  ctx.fill();

  // 3. Curled-back paper flap (showing the reverse printed side!)
  const tipX = rx - s * 0.88;
  const tipY = by - s * 0.88;
  ctx.beginPath();
  ctx.moveTo(rx - s, by);
  ctx.quadraticCurveTo(rx - s * 0.65, by - s * 0.58, tipX, tipY);
  ctx.quadraticCurveTo(rx - s * 0.58, by - s * 0.65, rx, by - s);
  ctx.closePath();
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fill();
  ctx.strokeStyle = undersideColor;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Subtle dashed seam marking visible on the reverse side of the curled corner
  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.setLineDash([6, 4]);
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(rx - s * 0.72, by - s * 0.24);
  ctx.lineTo(rx - s * 0.24, by - s * 0.72);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}
