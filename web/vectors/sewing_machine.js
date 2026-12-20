// IDSMILE — Handcrafted Articulated Vector Rig: The Sewing Machine Orchestra (Final Chorus)
// Detailed multi-path vintage cast-iron sewing machine with curved enamel housing, gold filigree,
// spoked flywheel, thread tension assembly, pulsing take-up lever, beat-locked needle & presser foot,
// moving fabric with progressively forming Carmine lockstitch, rotating spools, pulleys, and 4 stitched patterns.

import { PALETTE } from "../lib/palette.js";
import { makeMotionPath } from "../lib/svg_mg.js";
import { drawCompleteGarmentPart } from "./registration_machine.js";

/**
 * Rotating wooden & thread spool (diagonal wound-thread lines scroll smoothly with spinPhase).
 */
export function drawThreadSpool(ctx, cx, cy, w, h, threadColor, spinPhase = 0) {
  ctx.save();
  ctx.translate(cx, cy);

  const flangeH = Math.max(7, h * 0.16);
  const bodyW = w * 0.78;
  const bodyH = h - flangeH * 2;

  // Wound thread cylinder
  ctx.save();
  ctx.beginPath();
  ctx.rect(-bodyW / 2, -bodyH / 2, bodyW, bodyH);
  ctx.clip();
  ctx.fillStyle = threadColor;
  ctx.fillRect(-bodyW / 2, -bodyH / 2, bodyW, bodyH);

  // Diagonal scrolling wound-thread texture lines
  ctx.strokeStyle = "rgba(18, 17, 26, 0.28)";
  ctx.lineWidth = 2;
  const pitch = 9;
  const off = ((spinPhase * 18) % pitch + pitch) % pitch;
  for (let y = -bodyH; y < bodyH * 1.4; y += pitch) {
    ctx.beginPath();
    ctx.moveTo(-bodyW / 2 - 4, y + off);
    ctx.lineTo(bodyW / 2 + 4, y + off - 10);
    ctx.stroke();
  }
  // Specular highlight strip on left cylinder edge
  ctx.fillStyle = "rgba(244, 239, 230, 0.25)";
  ctx.fillRect(-bodyW * 0.36, -bodyH / 2, bodyW * 0.18, bodyH);
  ctx.restore();

  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2;
  ctx.strokeRect(-bodyW / 2, -bodyH / 2, bodyW, bodyH);

  // Top & bottom beveled antique-brass/wood flanges
  for (const dir of [-1, 1]) {
    const fy = dir === -1 ? -h / 2 : h / 2 - flangeH;
    ctx.fillStyle = PALETTE.BRASS;
    ctx.beginPath();
    ctx.roundRect(-w / 2, fy, w, flangeH, 3);
    ctx.fill();
    ctx.strokeStyle = PALETTE.MIDNIGHT;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.restore();
}

/**
 * Machined brass thread pulley wheel with 4 spokes & mounting stem.
 */
export function drawPulleyWheel(ctx, cx, cy, r, angleRad, bracketDir = -1) {
  ctx.save();
  ctx.translate(cx, cy);

  // Mounting bracket stem
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2;
  ctx.fillRect(-5, bracketDir < 0 ? -r - 24 : r, 10, 24);
  ctx.strokeRect(-5, bracketDir < 0 ? -r - 24 : r, 10, 24);

  // Grooved outer brass wheel
  ctx.rotate(angleRad);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fill();

  // 4 spokes
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = Math.max(3, r * 0.14);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72);
    ctx.stroke();
  }

  // Center rivet
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();
}

/**
 * Giant Articulated Vintage Cast-Iron Sewing Machine (local coords ~ -420..+420, -260..+210).
 * Every sub-component is independently animated and synchronized to the 171.01 BPM percussion grid.
 */
export function drawSewingMachine(ctx, cx, cy, scale, state = {}) {
  const {
    flywheelRad = 0,
    needleStroke01 = 0,   // 0 = needle up, 1 = needle plunged into fabric on percussion!
    threadTension01 = 0,  // 0..1 tension pulse
    fabricAdvancePx = 0,  // leftward scrolling feed of cloth under presser foot
    spoolSpin = 0,
  } = state;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // 1. Grounded cast shadow under machine bed
  ctx.fillStyle = "rgba(18, 17, 26, 0.20)";
  ctx.beginPath();
  ctx.ellipse(0, 186, 410, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Moving cream vellum fabric strip passing under the presser foot + progressive Carmine stitch!
  const bedY = 128;
  const needleX = -265;
  ctx.save();
  ctx.beginPath();
  ctx.rect(-460, bedY - 14, 520, 44);
  ctx.clip();

  // Cream fabric strip
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(-455, bedY - 6, 440, 20);
  ctx.strokeStyle = PALETTE.COBALT;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-455, bedY - 6, 440, 20);

  // Progressively formed Carmine lockstitches marching leftward away from the needle!
  const stitchPitch = 22;
  const sOff = ((fabricAdvancePx % stitchPitch) + stitchPitch) % stitchPitch;
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 3.5;
  ctx.lineCap = "round";
  for (let sx = needleX - sOff; sx > -455; sx -= stitchPitch) {
    ctx.beginPath();
    ctx.moveTo(sx, bedY + 3);
    ctx.lineTo(sx - 12, bedY + 3);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Top brass spool pin + rotating Carmine thread spool on upper right crown
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(192, -162);
  ctx.lineTo(192, -252);
  ctx.stroke();
  drawThreadSpool(ctx, 192, -214, 48, 62, PALETTE.CARMINE, spoolSpin);

  // 4. Mechanical spoked flywheel (right side of pillar, behind & beside housing)
  const fwX = 326, fwY = -72, fwR = 86;
  ctx.save();
  ctx.translate(fwX, fwY);
  // Leather drive belt descending from flywheel
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-24, fwR * 0.7); ctx.lineTo(-42, 240);
  ctx.moveTo(24, fwR * 0.7); ctx.lineTo(14, 240);
  ctx.stroke();

  ctx.rotate(flywheelRad);
  // Outer machined metallic rim
  ctx.beginPath();
  ctx.arc(0, 0, fwR, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, fwR * 0.78, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.globalAlpha = 0.14;
  ctx.fill();
  ctx.globalAlpha = 1;

  // 5 curved cast-iron spokes
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(
      Math.cos(a + 0.35) * fwR * 0.45,
      Math.sin(a + 0.35) * fwR * 0.45,
      Math.cos(a) * fwR * 0.86,
      Math.sin(a) * fwR * 0.86
    );
    ctx.stroke();
  }
  // Center brass clutch knob
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 5. Curved Vintage Cast-Iron Enamel Housing (gooseneck arm + pillar + sculpted flatbed)
  const housingPath = new Path2D(
    "M -375 130 L 355 130 C 378 130 390 144 390 162 L 390 178 L -395 178 L -395 154 C -395 138 -386 130 -375 130 Z " +
    "M 165 130 C 172 60 176 -8 170 -64 C 164 -116 142 -136 86 -136 L -150 -136 C -192 -136 -212 -118 -220 -82 L -226 -14 L -306 -14 L -306 -148 C -306 -184 -280 -202 -236 -202 L 210 -202 C 274 -202 308 -164 314 -92 L 324 130 Z"
  );
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fill(housingPath);
  ctx.lineWidth = 3;
  ctx.strokeStyle = PALETTE.COBALT;
  ctx.stroke(housingPath);

  // Specular cobalt-vellum enamel sheen ribbon along top gooseneck crown
  ctx.save();
  ctx.strokeStyle = "rgba(244, 239, 230, 0.24)";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-250, -188);
  ctx.lineTo(205, -188);
  ctx.quadraticCurveTo(268, -186, 288, -130);
  ctx.stroke();
  ctx.restore();

  // 6. Decorative Antique-Brass Gold Filigree Scrollwork on housing & flatbed!
  ctx.save();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.fillStyle = PALETTE.BRASS;
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";

  // Horizontal filigree vine along gooseneck arm
  ctx.beginPath();
  ctx.moveTo(-175, -168);
  ctx.bezierCurveTo(-110, -190, -50, -146, 15, -168);
  ctx.bezierCurveTo(75, -190, 130, -146, 195, -168);
  ctx.stroke();

  // Victorian scroll curls & gold medallion badge on pillar
  ctx.beginPath();
  ctx.ellipse(244, -22, 34, 48, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(244, -22, 24, 36, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Inner diamond rosette inside medallion
  ctx.beginPath();
  ctx.moveTo(244, -46); ctx.lineTo(258, -22); ctx.lineTo(244, 2); ctx.lineTo(230, -22); ctx.closePath();
  ctx.fill();

  // Gold filigree double-border along flatbed
  ctx.strokeRect(-376, 140, 748, 28);
  ctx.restore();

  // Chrome needle throat plate on flatbed
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(needleX - 38, bedY, 76, 8);
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(needleX - 38, bedY, 76, 8);

  // 7. Thread Tension Assembly & Pulsing Take-Up Lever on Left Head!
  const leverY = -175 - (1 - needleStroke01) * 32;
  // Articulated take-up lever arm
  ctx.strokeStyle = PALETTE.VELLUM;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-278, -148);
  ctx.lineTo(-328, leverY);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-328, leverY, 6, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fill();

  // Brass tension dial discs on left face
  const tdX = -296, tdY = -88;
  ctx.beginPath();
  ctx.arc(tdX, tdY, 19 + threadTension01 * 2, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(tdX, tdY, 8, 0, Math.PI * 2);
  ctx.fillStyle = PALETTE.CARMINE;
  ctx.fill();

  // 8. Articulated Steel Needle Bar, Clamp Screw, Needle & Presser Foot!
  const plungeY = needleStroke01 * 56;
  // Presser foot bar & curved foot resting on fabric
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(needleX + 14, -14, 7, 134);
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(needleX + 14, -14, 7, 134);
  ctx.beginPath();
  ctx.moveTo(needleX + 6, 120);
  ctx.lineTo(needleX + 26, 120);
  ctx.lineTo(needleX + 26, 127);
  ctx.lineTo(needleX - 10, 127);
  ctx.closePath();
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fill();
  ctx.stroke();

  // Reciprocating needle bar
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(needleX - 5, -18 + plungeY, 10, 82);
  ctx.strokeRect(needleX - 5, -18 + plungeY, 10, 82);

  // Brass needle clamp thumbscrew
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fillRect(needleX - 14, 52 + plungeY, 22, 11);
  ctx.strokeRect(needleX - 14, 52 + plungeY, 22, 11);

  // Sharp tapered sewing needle piercing straight into the needle plate on beat!
  ctx.beginPath();
  ctx.moveTo(needleX - 2.5, 63 + plungeY);
  ctx.lineTo(needleX + 2.5, 63 + plungeY);
  ctx.lineTo(needleX, 114 + plungeY);
  ctx.closePath();
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fill();
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 9. Live Taut Carmine Thread routed through the entire mechanism!
  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 3.2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(168, -214);       // off rotating spool
  ctx.lineTo(-240, -212);      // across upper arm thread guide
  ctx.lineTo(tdX, tdY);        // around brass tension dial
  ctx.lineTo(-328, leverY);    // up to pulsing take-up lever eye
  ctx.lineTo(needleX - 10, 58 + plungeY);
  ctx.lineTo(needleX, 108 + plungeY); // straight into needle eye!
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Drawn graphic anime hand (thumb & index finger pinching the brass sewing needle)
 * feeding the Carmine thread across the open gap to Piece IV.
 */
function drawThreadingHand(ctx, needleTipX, needleTipY, angleRad) {
  ctx.save();
  ctx.translate(needleTipX, needleTipY);
  ctx.rotate(angleRad);

  // Brass sewing needle held between fingertips
  ctx.fillStyle = PALETTE.BRASS;
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(28, 0);
  ctx.lineTo(-34, -4);
  ctx.lineTo(-34, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft cast shadow beneath pinching fingers
  ctx.fillStyle = "rgba(18, 17, 26, 0.22)";
  ctx.beginPath();
  ctx.ellipse(-42, 26, 56, 26, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Pinching index finger & thumb gripping the needle shaft
  const fingerPath = new Path2D(
    "M -12 -6 C -26 -24, -54 -28, -82 -16 L -145 -8 L -145 36 L -78 40 " +
    "C -52 38, -28 24, -10 8 C -22 14, -44 14, -56 6 C -44 -2, -24 -2, -12 -6 Z"
  );
  ctx.fillStyle = "#F7ECE4";
  ctx.fill(fingerPath);
  ctx.strokeStyle = PALETTE.MIDNIGHT;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = "round";
  ctx.stroke(fingerPath);

  // Crisp ruffled sleeve cuff at wrist
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(-162, -16, 22, 60);
  ctx.strokeRect(-162, -16, 22, 60);
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(-210, -20, 48, 68);
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 1.8;
  ctx.strokeRect(-210, -20, 48, 68);

  ctx.restore();
}

/**
 * ECHO OF CHORUS 1'S EXACT 4-PLATE DRESS REGISTRATION — EXCEPT Piece IV (Mizuki, BR)
 * STOPS SHORT, leaving a permanent visible open gap!
 * - p in [0.00..0.34]: Plates I, II, III glide neatly into alignment around the waist hub.
 * - p >= 0.35: Neat Carmine stitches join the three aligned plates (ZERO floating stitches!).
 * - p >= 0.44: A drawn hand pinching a brass needle feeds 8 visibly crooked, uneven Carmine
 *              stitches across the wide open gap to Piece IV, leaving the gap visibly open!
 */
export function drawConnectedFourPatterns(ctx, cx, cy, scale, stitchProgress) {
  const p = Math.max(0, Math.min(1, stitchProgress));
  const regP = Math.min(1, p / 0.34);
  const gap = (1 - regP) * 74;

  // Piece IV (Mizuki, bottom-right) stops short and NEVER closes the gap!
  const mizukiGapX = 88 + (1 - regP) * 52;
  const mizukiGapY = 54 + (1 - regP) * 38;
  const mizukiTilt = -0.055;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const qw = 290;
  const qh = 265;
  const dressScale = 0.72;

  const plates = [
    { id: "TL", x: -qw - gap, y: -qh - gap * 0.6, rot: 0, col: PALETTE.COBALT },
    { id: "TR", x:  gap,      y: -qh - gap * 0.6, rot: 0, col: PALETTE.MIDNIGHT },
    { id: "BL", x: -qw - gap, y:  gap * 0.6,      rot: 0, col: PALETTE.BRASS },
    { id: "BR", x:  mizukiGapX, y: mizukiGapY,    rot: mizukiTilt, col: PALETTE.CARMINE },
  ];

  for (const pl of plates) {
    ctx.save();
    ctx.translate(pl.x, pl.y);
    ctx.rotate(pl.rot);

    // Subtle drop shadow under each vellum plate
    ctx.fillStyle = "rgba(18, 17, 26, 0.14)";
    ctx.fillRect(6, 6, qw, qh);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, qw, qh);
    ctx.clip();

    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(0, 0, qw, qh);

    // Fine drafting grid
    ctx.strokeStyle = pl.col;
    ctx.globalAlpha = 0.10;
    ctx.lineWidth = 1;
    for (let gx = 32; gx < qw; gx += 32) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, qh); ctx.stroke();
    }
    for (let gy = 32; gy < qh; gy += 32) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(qw, gy); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // THE EXACT CHORUS 1 5TH-IMAGE DRESS QUADRANT!
    const localHubX = pl.id.endsWith("L") ? qw : 0;
    const localHubY = pl.id.startsWith("T") ? qh : 0;
    drawCompleteGarmentPart(ctx, localHubX, localHubY, dressScale, pl.col, 0.94, 0.85);
    ctx.restore();

    // Crisp plate border
    ctx.strokeStyle = pl.col;
    ctx.lineWidth = 2.8;
    ctx.strokeRect(0, 0, qw, qh);
    ctx.restore();
  }

  // 1. Neat Carmine stitches joining the 3 aligned plates ONLY AFTER regP === 1 (p >= 0.35)!
  if (p >= 0.35) {
    const neatP = Math.min(1, (p - 0.35) / 0.22);
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 3.6;
    ctx.lineCap = "round";

    const neatAll = [
      [-18, -220, 18, -220], [-18, -165, 18, -165], [-18, -110, 18, -110], [-18, -55, 18, -55],
      [-235, -18, -235, 18], [-175, -18, -175, 18], [-115, -18, -115, 18], [-55, -18, -55, 18],
    ];
    const neatCount = Math.floor(neatP * neatAll.length);
    for (let i = 0; i < neatCount; i++) {
      const [x0, y0, x1, y1] = neatAll[i];
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x1, y1);
      ctx.stroke();
    }
  }

  // 2. VISIBLY CROOKED HAND-SEWN STITCHES bridging the wide OPEN GAP to Piece IV (p >= 0.44)!
  if (p >= 0.44) {
    const gapPhase = Math.min(1, (p - 0.44) / 0.56);
    const crookedStitches = [
      // Bridging left edge of Piece IV across the wide vertical gap to Piece III (BL)
      { x0: -14, y0:  52, x1: 102, y1:  84, bend: -14 },
      { x0: -10, y0: 108, x1: 108, y1: 128, bend:  16 },
      { x0: -16, y0: 162, x1:  98, y1: 192, bend: -12 },
      { x0:  -8, y0: 214, x1: 112, y1: 234, bend:  15 },
      // Bridging top edge of Piece IV across the wide horizontal gap up to Piece II (TR)
      { x0: 104, y0: -14, x1: 122, y1:  68, bend: -14 },
      { x0: 162, y0: -12, x1: 184, y1:  62, bend:  13 },
      { x0: 220, y0: -16, x1: 244, y1:  58, bend: -15 },
      { x0: 274, y0: -12, x1: 300, y1:  54, bend:  12 },
    ];

    const total = crookedStitches.length;
    const activeF = gapPhase * total;
    let activeHand = null;

    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 4.6;
    ctx.lineCap = "round";

    for (let i = 0; i < total; i++) {
      const lp = Math.max(0, Math.min(1, activeF - i));
      if (lp <= 0) break;
      const cs = crookedStitches[i];
      const ex = cs.x0 + (cs.x1 - cs.x0) * lp;
      const ey = cs.y0 + (cs.y1 - cs.y0) * lp;
      const mx = (cs.x0 + ex) * 0.5 + cs.bend * 0.35;
      const my = (cs.y0 + ey) * 0.5 + cs.bend;

      ctx.beginPath();
      ctx.moveTo(cs.x0, cs.y0);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.stroke();

      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.beginPath(); ctx.arc(cs.x0, cs.y0, 3.2, 0, Math.PI * 2); ctx.fill();
      if (lp > 0.95) {
        ctx.beginPath(); ctx.arc(cs.x1, cs.y1, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      if (lp > 0.04 && lp < 0.98) {
        activeHand = { x: ex, y: ey, ang: Math.atan2(cs.y1 - cs.y0, cs.x1 - cs.x0) };
      }
    }

    // Drawn hand pinching the brass needle actively stitching across the open gap!
    if (activeHand) {
      drawThreadingHand(ctx, activeHand.x, activeHand.y, activeHand.ang);
    }
  }

  ctx.restore();
}

let _orchestraThreadPath = null;
export function getOrchestraThreadPath() {
  if (!_orchestraThreadPath) {
    _orchestraThreadPath = makeMotionPath(
      "M 110 180 L 460 120 C 640 120, 740 240, 960 210 C 1220 175, 1380 120, 1560 175 L 1810 240"
    );
  }
  return _orchestraThreadPath;
}
