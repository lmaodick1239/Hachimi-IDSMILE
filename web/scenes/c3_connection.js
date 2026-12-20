// IDSMILE — Final Chorus: 「繋がる / THE CROOKED STITCH」 (2:32.25–2:56.25)
// Upgraded with Google Flow museum-grade illustrated props (fc_sewing_machine & fc_hand_needle),
// real baked cobalt garment patterns (pat_*_cobalt), crisp JS mechanical choreography,
// and kinetic pop-in typography!
// Preserves MY_MV_DESIGN_FLOW.md's core emotional rule:
//   Piece IV stops visibly short -> illustrated hand feeds a visibly crooked Carmine stitch across
//   the open gap -> seamless pull-back leaving the gap and crooked stitch bare & unmistakable!

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatPhase } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";
import { drawBastingStitch } from "../lib/pattern.js";
import { Camera25D, drawHingedFlap3D, drawPetal3D } from "../lib/stage25d.js";
import { getHideCharacters, drawPrintGrain } from "../lib/svg_mg.js";
import { drawPopLine, drawSlamWord, drawVerticalPop } from "../lib/kinetic_type.js";

export const C3_START = 152.25;
export const C3_END = 176.25;

export const C3_SHOTS = [
  { id: "F1", t0: 152.25, t1: 156.00, label: "3D Book Unfold -> Vintage Sewing Machine" },
  { id: "F2", t0: 156.00, t1: 158.50, label: "Macro Needle Strike & Advancing Lockstitch" },
  { id: "F3", t0: 158.50, t1: 164.33, label: "Relief Close-Up & Cobalt Pattern" },
  { id: "F4", t0: 164.33, t1: 170.16, label: "Flow Hand Feeds Crooked Stitch Across Gap" },
  { id: "F5", t0: 170.16, t1: 176.25, label: "Bare Pull-Back Onto Crooked Stitch" },
];

export const C3_ASSETS = [
  "s5_final_relief_smile",
  "cast_kanade",
  "cast_mafuyu",
  "cast_ena",
  "fc_hand_needle",
  "fc_sewing_machine",
  "pat_kanade_cobalt",
  "pat_mafuyu_cobalt",
  "pat_ena_cobalt",
  "pat_mizuki_cobalt",
  "c1_plate_kanade",
  "c1_plate_mafuyu",
  "c1_plate_ena",
  "c1_plate_mizuki",
];

function easeInOut3(x) {
  const u = clamp01(x);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1, flipX = false) {
  if (!img || alpha <= 0 || getHideCharacters()) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  ctx.save();
  ctx.globalAlpha = alpha;
  if (flipX) {
    ctx.translate(cx, bottomY);
    ctx.scale(-1, 1);
    ctx.drawImage(img, -dw / 2, -targetH, dw, targetH);
  } else {
    ctx.drawImage(img, cx - dw / 2, bottomY - targetH, dw, targetH);
  }
  ctx.restore();
}

function drawSunlitDraftingGround(ctx, w, h, warm = 1) {
  // Rich golden-hour dawn-over-atelier gradient (dramatically warmer & richer than flat cream!)
  const g = ctx.createLinearGradient(0, 0, w * 0.35, h);
  g.addColorStop(0, warm > 0.5 ? "#1D2847" : "#F6EFE4");
  g.addColorStop(0.32, warm > 0.5 ? "#354B7D" : "#F4E8DC");
  g.addColorStop(0.72, "#E8B9A6");
  g.addColorStop(1, "#FAF3E8");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Diagonal golden-hour cathedral sunbeams sweeping across the atelier
  ctx.save();
  const beams = [
    [120, 480, 1080, 560, 0.24],
    [680, 960, 1520, 1140, 0.18],
    [1260, 1540, 1980, 1680, 0.14],
  ];
  for (const [x1, x2, x3, x4, a] of beams) {
    const bg = ctx.createLinearGradient(x1, 0, x3, h);
    bg.addColorStop(0, `rgba(255, 246, 224, ${a})`);
    bg.addColorStop(1, "rgba(255, 246, 224, 0)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(x1, 0); ctx.lineTo(x2, 0);
    ctx.lineTo(x3, h); ctx.lineTo(x4, h);
    ctx.closePath();
    ctx.fill();
  }

  // Crisp brass drafting rule ticks around top & bottom margins
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.4;
  for (let x = 40; x < w; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, x % 192 === 0 ? 22 : 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x, h - (x % 192 === 0 ? 22 : 11)); ctx.stroke();
  }
  ctx.restore();
}

function drawFallingPetals(ctx, t, t0, w, h) {
  const dt = Math.max(0, t - t0);
  const cam = new Camera25D(0, 0, 0, 920, w, h);
  const seeds = [
    { x0: -760, y0: -520, z0: -140, vx: 62, vy: 82, vz:  20, rz: 0.4, rx: 0.9, sc: 22, col: PALETTE.CARMINE },
    { x0: -260, y0: -640, z0:  220, vx: 48, vy: 72, vz: -22, rz: 1.8, rx: 1.3, sc: 20, col: "#F9DCE3" },
    { x0:  240, y0: -540, z0: -180, vx: 46, vy: 86, vz:  15, rz: 2.5, rx: 0.6, sc: 24, col: PALETTE.CARMINE },
    { x0:  640, y0: -680, z0:  160, vx: 40, vy: 68, vz: -18, rz: 1.0, rx: 2.1, sc: 19, col: PALETTE.BRASS },
  ];
  for (const s of seeds) {
    const cycle = (dt + 14) % 14;
    const wy = s.y0 + cycle * s.vy;
    if (wy > 640) continue;
    drawPetal3D(ctx, cam, s.x0 + cycle * s.vx, wy, s.z0 + cycle * s.vz, s.rz + cycle * 0.9, s.rx + cycle * 2.3, s.sc, s.col);
  }
}

/**
 * Draw the illustrated Google Flow Vintage Sewing Machine with live JS beat-locked
 * advancing Carmine lockstitch & reciprocating needle glint!
 */
function drawFlowSewingMachine(ctx, img, cx, cy, targetW, needleStroke01, fabricAdvancePx) {
  if (!img) return;
  const sc = targetW / img.width;
  const dw = targetW;
  const dh = img.height * sc;
  const left = cx - dw / 2;
  const top = cy - dh / 2;

  // Needle strike point on fc_sewing_machine.png (~20.2% from left, ~75.5% from top)
  const needleX = left + dw * 0.202;
  const bedY = top + dh * 0.772;

  ctx.save();
  // Grounded contact shadow
  ctx.fillStyle = "rgba(18, 17, 26, 0.18)";
  ctx.beginPath();
  ctx.ellipse(cx, top + dh * 0.96, dw * 0.44, dh * 0.045, 0, 0, Math.PI * 2);
  ctx.fill();

  // Advancing cream vellum fabric strip + beat-locked Carmine lockstitch marching leftward!
  ctx.save();
  ctx.beginPath();
  ctx.rect(left - dw * 0.35, bedY - 14, dw * 0.62, 34);
  ctx.clip();
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(left - dw * 0.34, bedY - 8, dw * 0.56, 18);
  ctx.strokeStyle = PALETTE.COBALT;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(left - dw * 0.34, bedY - 8, dw * 0.56, 18);

  const pitch = 24;
  const off = ((fabricAdvancePx % pitch) + pitch) % pitch;
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let sx = needleX - off; sx > left - dw * 0.34; sx -= pitch) {
    ctx.beginPath();
    ctx.moveTo(sx, bedY + 1);
    ctx.lineTo(sx - 13, bedY + 1);
    ctx.stroke();
  }
  ctx.restore();

  // Subtle mechanical pulse on the illustrated cast-iron body
  const vibY = needleStroke01 * 2.5;
  ctx.drawImage(img, left, top + vibY, dw, dh);

  // Reciprocating steel needle bar & live Carmine thread tension pulse!
  const drop = needleStroke01 * (dh * 0.045);
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(needleX + dw * 0.02, top + dh * 0.52);
  ctx.lineTo(needleX, bedY - dh * 0.05 + drop);
  ctx.stroke();

  ctx.restore();
  return { needleX, bedY };
}

/**
 * Draw the 4 Real Cobalt Garment Pattern Plates (echoing Chorus 1's 4-plate registration)
 * where Piece IV (Mizuki, BR) STOPS VISIBLY SHORT — and our Google Flow illustrated hand
 * (fc_hand_needle.png) feeds a visibly CROOKED Carmine stitch across the OPEN GAP!
 */
function drawFourPlatesCrookedStitch(ctx, cx, cy, scale, stitchP, A) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const pw = 300, ph = 240;
  // Piece IV stops short leaving an unmistakable open gap (+72px right, +44px down)!
  const gapX = 72;
  const gapY = 44;

  const plates = [
    { x: -pw,      y: -ph,      col: PALETTE.NIIGO_KANADE, pat: A.pat_kanade_cobalt, img: A.kanade_reaching_soft || A.cast_kanade, label: "I",   th: 1.02, dy: 18 },
    { x: 0,        y: -ph,      col: PALETTE.NIIGO_MAFUYU, pat: A.pat_mafuyu_cobalt, img: A.mafuyu_gentle_side || A.cast_mafuyu,   label: "II",  th: 1.02, dy: 18 },
    { x: -pw,      y: 0,        col: PALETTE.NIIGO_ENA,    pat: A.pat_ena_cobalt,    img: A.cast_ena,                              label: "III", th: 1.48, dy: 120 },
    { x: gapX,     y: gapY,     col: PALETTE.NIIGO_MIZUKI, pat: A.pat_mizuki_cobalt, img: A.mizuki_fc_embrace_warm || A.mizuki_v1a_smile, label: "IV", th: 1.04, dy: 18, isShort: true },
  ];

  // Crisp drafting shadow underneath each plate
  for (const p of plates) {
    ctx.fillStyle = "rgba(18, 17, 26, 0.14)";
    ctx.fillRect(p.x + 8, p.y + 8, pw, ph);
  }

  for (const p of plates) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(p.x, p.y, pw, ph);
    ctx.clip();

    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(p.x, p.y, pw, ph);

    // Real anatomical cobalt garment blueprint!
    if (p.pat) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      const sc = Math.max(pw / p.pat.width, ph / p.pat.height) * 0.96;
      const dw = p.pat.width * sc;
      const dh = p.pat.height * sc;
      ctx.drawImage(p.pat, p.x + (pw - dw) / 2, p.y + (ph - dh) / 2, dw, dh);
      ctx.restore();
    }

    // Subtle character plate accent in outer corner (hidden cleanly when Hide Characters is ON)
    if (p.img && !getHideCharacters()) {
      ctx.save();
      ctx.globalAlpha = 0.50;
      const th = ph * (p.th || 0.95);
      const sc = th / p.img.height;
      const dw = p.img.width * sc;
      const ox = p.x < 0 ? p.x + pw * 0.34 : p.x + pw * 0.66;
      ctx.drawImage(p.img, ox - dw / 2, p.y + ph + (p.dy || 12) - th, dw, th);
      ctx.restore();
    }

    // Color registration bar on outer edge
    ctx.fillStyle = p.col;
    ctx.fillRect(p.x, p.y < 0 ? p.y : p.y + ph - 7, pw, 7);
    ctx.restore();

    ctx.strokeStyle = p.col;
    ctx.lineWidth = p.isShort ? 3.5 : 2.2;
    ctx.strokeRect(p.x, p.y, pw, ph);
  }

  // Neat basting stitches connecting aligned Pieces I <-> II and I <-> III (appears cleanly once stitchP >= 0.32)
  if (stitchP >= 0.32) {
    const neatP = clamp01((stitchP - 0.32) / 0.40);
    drawBastingStitch(ctx, 0, -ph + 18, 0, -14, neatP, PALETTE.COBALT);
    drawBastingStitch(ctx, -pw + 18, 0, -14, 0, neatP, PALETTE.BRASS);
  }

  // VISIBLY CROOKED CARMINE HAND-STITCHES bridging the OPEN GAP to Piece IV!
  // Hand-stitched irregular diagonals across both the horizontal (top of IV) and vertical (left of IV) gaps!
  const crookedSteps = [
    // Horizontal gap (bottom of Piece II -> top of Piece IV)
    [18,  -8,   gapX + 26,  gapY + 10],
    [64,  -12,  gapX + 86,  gapY + 8],
    [122, -6,   gapX + 142, gapY + 14],
    [186, -11,  gapX + 210, gapY + 9],
    // Vertical gap (right of Piece III -> left of Piece IV)
    [-10, 48,   gapX + 12,  gapY + 42],
    [-8,  104,  gapX + 10,  gapY + 114],
    [-12, 162,  gapX + 14,  gapY + 168],
    [-6,  214,  gapX + 12,  gapY + 216],
  ];

  const totalCrooked = crookedSteps.length;
  const activeFloat = stitchP * totalCrooked;
  let tipX = crookedSteps[0][0];
  let tipY = crookedSteps[0][1];

  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 5.4;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(18, 17, 26, 0.45)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;

  for (let i = 0; i < totalCrooked; i++) {
    const segP = clamp01(activeFloat - i);
    if (segP <= 0) break;
    const [x1, y1, x2, y2] = crookedSteps[i];
    const ex = x1 + (x2 - x1) * segP;
    const ey = y1 + (y2 - y1) * segP;

    // Slight hand-pulled organic bow on each stitch
    const mx = (x1 + ex) * 0.5 + (i % 2 === 0 ? 5 : -6);
    const my = (y1 + ey) * 0.5 + (i % 2 === 0 ? -5 : 6);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(mx, my, ex, ey);
    ctx.stroke();

    // Small needle-entry pinholes at start & end
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.beginPath();
    ctx.arc(x1, y1, 3.6, 0, Math.PI * 2);
    ctx.fill();
    if (segP >= 0.95) {
      ctx.beginPath();
      ctx.arc(x2, y2, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    tipX = ex;
    tipY = ey;
  }
  ctx.restore();

  // GOOGLE FLOW ILLUSTRATED HAND + BRASS NEEDLE (fc_hand_needle.png) + LIVE TRAILING THREAD + WARM SPOTLIGHT!
  // Measured right-edge sleeve on fc_hand_needle.png: y=[0.3855..0.9974] * hh, color=#2a2e37!
  if (A.fc_hand_needle && stitchP > 0.01 && stitchP < 0.995) {
    const handAlpha = clamp01(stitchP * 10) * clamp01((0.995 - stitchP) * 14);
    const hw = 580;
    const hh = A.fc_hand_needle.height * (hw / A.fc_hand_needle.width);
    const bob = Math.sin(activeFloat * Math.PI * 2) * 9;
    const imgTop = -hh * 0.414 + bob;
    const sTop = imgTop + hh * 0.386;
    const sBot = imgTop + hh * 0.996;

    ctx.save();
    ctx.globalAlpha = handAlpha;
    ctx.translate(tipX, tipY);

    // Warm golden-vellum task-lamp halo around the needle tip & fingers so the hand POPS cleanly off Midnight!
    const lamp = ctx.createRadialGradient(hw * 0.24, 0, 20, hw * 0.24, 0, 340);
    lamp.addColorStop(0, "rgba(255, 244, 222, 0.36)");
    lamp.addColorStop(0.55, "rgba(223, 46, 102, 0.14)");
    lamp.addColorStop(1, "rgba(255, 244, 222, 0)");
    ctx.fillStyle = lamp;
    ctx.beginPath();
    ctx.arc(hw * 0.24, 0, 340, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(-0.08 + Math.sin(activeFloat * Math.PI) * 0.06);

    // Live trailing Carmine thread loop feeding directly out of the brass needle's eye!
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(hw * 0.31, imgTop + hh * 0.35);
    ctx.bezierCurveTo(
      hw * 0.18, imgTop + hh * 0.04 - bob * 1.4,
      hw * 0.52, imgTop - hh * 0.10 + bob * 1.2,
      hw * 0.96, imgTop - hh * 0.22
    );
    ctx.stroke();
    ctx.restore();

    // Seamless dark-cardigan forearm sleeve matched pixel-for-pixel to fc_hand_needle's right edge!
    const sg = ctx.createLinearGradient(0, sTop, 0, sBot);
    sg.addColorStop(0, "#3a404d");
    sg.addColorStop(0.55, "#2a2e37");
    sg.addColorStop(1, "#1c1f26");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(hw - 10, sTop);
    ctx.lineTo(hw + 780, sTop - 16);
    ctx.lineTo(hw + 780, sBot + 24);
    ctx.lineTo(hw - 10, sBot);
    ctx.closePath();
    ctx.fill();

    // Subtle warm rim highlight along top edge of sleeve so it never blends into Midnight!
    ctx.strokeStyle = "rgba(244, 239, 230, 0.32)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(hw - 8, sTop); ctx.lineTo(hw + 780, sTop - 16);
    ctx.stroke();
    ctx.strokeStyle = "#12111A";
    ctx.beginPath();
    ctx.moveTo(hw - 8, sBot); ctx.lineTo(hw + 780, sBot + 24);
    ctx.stroke();

    // Soft cast shadow underneath the hand onto the vellum plates
    ctx.shadowColor = "rgba(18, 17, 26, 0.45)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 12;
    ctx.drawImage(A.fc_hand_needle, -4, imgTop, hw, hh);
    ctx.restore();
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// F1 (2:32.25–2:36.00): 3D Book Unfolds -> Luminous Sunlit Atelier & 4 Unfolding Blueprints!
// ---------------------------------------------------------------------------
function drawF1(ctx, t, w, h, A) {
  const local = t - 152.25;
  const pUnfold = easeOut3(clamp01(local / 0.85));
  const fanP = easeOut3(clamp01((local - 0.10) / 1.15));
  const ribbonP = easeOut3(clamp01((local - 0.15) / 1.45));

  drawSunlitDraftingGround(ctx, w, h, 1);

  // 4 backlit translucent garment pattern panels framed in official Niigo member colors!
  const panels = [
    { pat: A.pat_kanade_cobalt, tx: 120,  col: PALETTE.NIIGO_KANADE },
    { pat: A.pat_mafuyu_cobalt, tx: 540,  col: PALETTE.NIIGO_MAFUYU },
    { pat: A.pat_ena_cobalt,    tx: 980,  col: PALETTE.NIIGO_ENA },
    { pat: A.pat_mizuki_cobalt, tx: 1400, col: PALETTE.NIIGO_MIZUKI },
  ];
  for (const pn of panels) {
    const px = w * 0.5 - 200 + (pn.tx - (w * 0.5 - 200)) * fanP;
    ctx.save();
    ctx.globalAlpha = 0.24 * fanP;
    ctx.fillStyle = "#FFFDF8";
    ctx.fillRect(px, 120, 400, 780);
    if (pn.pat) {
      drawBlueprint(ctx, pn.pat, px + 200, 510, 800, 0.28 * fanP);
    }
    ctx.globalAlpha = 0.55 * fanP;
    ctx.strokeStyle = pn.col;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(px, 120, 400, 780);
    ctx.restore();
  }

  const bp = beatPhase(t);
  const pulse = Math.pow(Math.sin(bp * Math.PI), 4);

  // Warm diagonal golden-hour sunbeams sweeping behind the unfolding blueprints!
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 4; i++) {
    const bx = 260 + i * 440 + Math.sin(local * 0.7 + i) * 35;
    const beam = ctx.createLinearGradient(bx, 0, bx - 220, h);
    beam.addColorStop(0, `rgba(255, 240, 210, ${(0.18 + pulse * 0.08) * fanP})`);
    beam.addColorStop(1, "rgba(255, 240, 210, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(bx - 90, 0); ctx.lineTo(bx + 110, 0);
    ctx.lineTo(bx - 120, h); ctx.lineTo(bx - 320, h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // All 4 expressive members evenly spaced across 1920px with zero arm/hair overlap & clean bottom grounding!
  const rise = easeOut3(clamp01((local - 0.22) / 0.85));
  const dy = (1 - rise) * 45;
  drawSprite(ctx, A.kanade_reaching_soft || A.cast_kanade, 270,  h + 40 + dy,  860, 0.88 * rise, true);
  drawSprite(ctx, A.mafuyu_gentle_side || A.cast_mafuyu,   665,  h + 40 + dy,  870, 0.88 * rise);
  drawSprite(ctx, A.cast_ena,                             1130,  h + 560 + dy, 1360, 0.90 * rise);
  drawSprite(ctx, A.mizuki_fc_embrace_warm || A.s5_final_relief_smile, 1585, h + 40 + dy, 880, 0.96 * rise);

  // 4 BRAIDED OFFICIAL NIIGO MEMBER RIBBONS + LUMINOUS CARMINE/BRASS STITCH WEAVE!
  const braidSpecs = [
    { col: PALETTE.NIIGO_KANADE, amp: 34, freq: 1.0, phase: 0.0,  lw: 4.5, yOff: -16 },
    { col: PALETTE.NIIGO_MAFUYU, amp: 28, freq: 1.3, phase: 1.5,  lw: 4.5, yOff: -6 },
    { col: PALETTE.NIIGO_ENA,    amp: 30, freq: 1.1, phase: 3.1,  lw: 4.5, yOff: 8 },
    { col: PALETTE.NIIGO_MIZUKI, amp: 36, freq: 1.4, phase: 4.6,  lw: 5.0, yOff: 18 },
    { col: PALETTE.CARMINE,      amp: 24, freq: 1.2, phase: 0.8,  lw: 7.5 + pulse * 2.5, yOff: 0, hero: true },
  ];
  const endX = w * ribbonP;
  ctx.save();
  ctx.lineCap = "round";
  for (const b of braidSpecs) {
    ctx.strokeStyle = b.col;
    ctx.lineWidth = b.lw;
    ctx.globalAlpha = b.hero ? 0.96 : 0.78;
    ctx.beginPath();
    const steps = 40;
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const x = u * endX;
      const y = h * 0.62 + b.yOff + Math.sin(u * Math.PI * 2.4 * b.freq + local * 3.8 + b.phase) * b.amp;
      if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // Delicate brass thread-glint diamonds riding along the braided wave!
  ctx.globalAlpha = 0.90;
  ctx.fillStyle = PALETTE.BRASS;
  for (let d = 0; d < 6; d++) {
    const u = ((d / 6) + local * 0.14) % 1;
    const dx = u * endX;
    const dy2 = h * 0.62 + Math.sin(u * Math.PI * 2.88 + local * 3.8 + 0.8) * 24;
    const sz = 7 + pulse * 5;
    ctx.beginPath();
    ctx.moveTo(dx, dy2 - sz); ctx.lineTo(dx + sz, dy2);
    ctx.lineTo(dx, dy2 + sz); ctx.lineTo(dx - sz, dy2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  drawFallingPetals(ctx, t, 152.25, w, h);

  // True 3D Y-hinged Midnight/Brass book flaps swinging open toward camera!
  if (pUnfold < 0.995) {
    const flapCam = new Camera25D(0, 0, 0, 920, w, h);
    const openRad = pUnfold * (Math.PI * 0.64);
    drawHingedFlap3D(ctx, flapCam, -w / 2, -1, w / 2, h, openRad, PALETTE.MIDNIGHT, PALETTE.BRASS);
    drawHingedFlap3D(ctx, flapCam,  w / 2, +1, w / 2, h, openRad, PALETTE.MIDNIGHT, PALETTE.BRASS);
  }

  if (t >= 152.71) {
    drawPopLine(ctx, "想いあって　存在　映すセカイ", t, 152.71, w * 0.50, 88, {
      font: "700 62px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.04,
    });
  }
}

// ---------------------------------------------------------------------------
// F2 (2:36.00–2:38.50): 4-RIBBON GOLDEN-HOUR RESONANCE BURST (共鳴らせたなら)
// ---------------------------------------------------------------------------
function drawF2(ctx, t, w, h, A) {
  const local = t - 156.00;
  const bp = beatPhase(t);
  const pulse = Math.pow(Math.sin(bp * Math.PI), 4);
  const convP = easeOut3(clamp01(local / 0.55));

  drawSunlitDraftingGround(ctx, w, h, 1);

  // Backlit radial cobalt garment blueprint watermark centered on the resonance star
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1140, 0.16);
  }

  const cx = w * 0.50;
  const cy = h * 0.44;

  // Expanding concentric golden-carmine resonance rings pulsing on every 171 BPM beat!
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const r = ((local * 260 + i * 165) % 660) + 40;
    const a = Math.max(0, 1 - r / 660);
    ctx.strokeStyle = i % 2 === 0 ? PALETTE.CARMINE : PALETTE.BRASS;
    ctx.globalAlpha = a * 0.65;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 4 official Niigo member ribbons (Kanade #BB6588, Mafuyu #8889CC, Ena #CCAA87, Mizuki #E4A8CA) converging at center!
  const ribbons = [
    { x0: 0, y0: h * 0.14, col: PALETTE.NIIGO_KANADE },
    { x0: w, y0: h * 0.14, col: PALETTE.NIIGO_MAFUYU },
    { x0: 0, y0: h * 0.78, col: PALETTE.NIIGO_ENA },
    { x0: w, y0: h * 0.78, col: PALETTE.NIIGO_MIZUKI },
  ];
  ctx.save();
  ctx.lineWidth = 6 + pulse * 3;
  ctx.lineCap = "round";
  for (const rb of ribbons) {
    const ex = rb.x0 + (cx - rb.x0) * convP;
    const ey = rb.y0 + (cy - rb.y0) * convP;
    ctx.strokeStyle = rb.col;
    ctx.beginPath();
    ctx.moveTo(rb.x0, rb.y0);
    ctx.quadraticCurveTo((rb.x0 + cx) * 0.5, cy, ex, ey);
    ctx.stroke();
  }

  // Central luminous brass & carmine embroidery star-knot
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.beginPath();
  ctx.arc(cx, cy, 24 + pulse * 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.restore();

  drawFallingPetals(ctx, t, 152.25, w, h);

  // Lower kinetic lyric band
  const bandY = h - 140;
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, bandY, w, 102);
  ctx.fillStyle = PALETTE.CARMINE;
  ctx.fillRect(0, bandY, w, 4);

  drawSlamWord(ctx, "共鳴らせたなら", t, 155.95, w / 2, bandY + 51, {
    font: "700 68px 'EditorialSerif', serif",
    color: PALETTE.VELLUM,
    scaleFrom: 1.30,
  });
  if (t >= 157.15) {
    drawPopLine(ctx, "（ならせたなら）", t, 157.15, w / 2 + 410, bandY + 54, {
      font: "900 32px 'EditorialBlack', sans-serif",
      color: PALETTE.CARMINE,
      stagger: 0.035,
    });
  }
}

// ---------------------------------------------------------------------------
// F3 (2:38.50–2:44.33): PANORAMIC GOLDEN-HOUR 4-MEMBER ENSEMBLE (ALL IN ONE SHARED SPACE!)
// ---------------------------------------------------------------------------
function drawF3(ctx, t, w, h, A) {
  const local = t - 158.50;
  const slowZoom = 1.0 + clamp01(local / 5.83) * 0.05;

  drawSunlitDraftingGround(ctx, w, h, 1);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.55);
  ctx.scale(slowZoom, slowZoom);
  ctx.translate(-w * 0.5, -h * 0.55);

  // Four suspended translucent cobalt garment blueprints forming an airy cathedral backdrop
  const bgPats = [
    [A.pat_kanade_cobalt, 40],
    [A.pat_mafuyu_cobalt, 500],
    [A.pat_ena_cobalt, 960],
    [A.pat_mizuki_cobalt, 1420],
  ];
  for (const [pat, px] of bgPats) {
    if (!pat) continue;
    drawBlueprint(ctx, pat, px + 240, 460, 960, 0.14);
  }

  const bp = beatPhase(t);
  const pulse = Math.pow(Math.sin(bp * Math.PI), 4);

  // Luminous Brass & Rose embroidery crest glowing behind the 4-member sunlit ensemble!
  ctx.save();
  ctx.translate(w * 0.50, h * 0.52);
  ctx.rotate(local * 0.08);
  ctx.strokeStyle = "rgba(198, 163, 92, 0.34)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([18, 12]);
  ctx.beginPath();
  ctx.arc(0, 0, 390 + pulse * 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(223, 46, 102, 0.24)";
  ctx.setLineDash([8, 14]);
  ctx.beginPath();
  ctx.arc(0, 0, 445 + pulse * 20, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // BACKGROUND DEPTH RIBBON PAIR (weaving BEHIND the 4 characters for real 2.5D depth!)
  const threadP = easeOut3(clamp01(local / 1.4));
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.globalAlpha = 0.52;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.44);
  ctx.bezierCurveTo(w * 0.32, h * 0.32 + Math.sin(local * 2.4) * 28, w * 0.68, h * 0.56 - Math.sin(local * 2.4) * 28, w * threadP, h * 0.42);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.NIIGO_MAFUYU;
  ctx.globalAlpha = 0.44;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.50);
  ctx.bezierCurveTo(w * 0.36, h * 0.62 - Math.cos(local * 2.1) * 26, w * 0.66, h * 0.38 + Math.cos(local * 2.1) * 26, w * threadP, h * 0.48);
  ctx.stroke();
  ctx.restore();

  // ALL 4 MEMBERS EVENLY SPACED ACROSS 1920px WITH CLEAN SEPARATION & UNCROPPED DRESSES!
  drawSprite(ctx, A.kanade_reaching_soft || A.cast_kanade, 270,  h + 40,  900, 0.95, true);
  drawSprite(ctx, A.mafuyu_gentle_side || A.cast_mafuyu,   665,  h + 40,  910, 0.95);
  drawSprite(ctx, A.cast_ena,                             1130,  h + 585, 1400, 0.96);
  drawSprite(ctx, A.mizuki_fc_embrace_warm || A.s5_final_relief_smile, 1585, h + 40, 920, 1.0);

  // FOREGROUND DOUBLE-HELIX CARMINE & ROSE-GOLD SILK RIBBONS + DASHED BRASS BASTING STITCH!
  ctx.save();
  ctx.lineCap = "round";
  const fEnd = w * threadP;
  // Rose-gold silk ribbon
  ctx.strokeStyle = PALETTE.NIIGO_MIZUKI;
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  for (let s = 0; s <= 40; s++) {
    const u = s / 40;
    const x = u * fEnd;
    const y = h * 0.72 + Math.cos(u * Math.PI * 2.6 + local * 3.0) * 32;
    if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // Luminous Carmine hero ribbon
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.globalAlpha = 0.94;
  ctx.lineWidth = 7.5 + pulse * 2.5;
  ctx.beginPath();
  for (let s = 0; s <= 40; s++) {
    const u = s / 40;
    const x = u * fEnd;
    const y = h * 0.70 + Math.sin(u * Math.PI * 2.6 + local * 3.0) * 30;
    if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // Fine dashed Brass stitch running along the foreground ribbon
  ctx.strokeStyle = PALETTE.VELLUM;
  ctx.globalAlpha = 0.78;
  ctx.lineWidth = 2.2;
  ctx.setLineDash([12, 10]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  ctx.restore();

  // Warm sunlit golden rim vignette
  const rim = ctx.createRadialGradient(w * 0.72, h * 0.28, 120, w * 0.5, h * 0.5, w * 0.72);
  rim.addColorStop(0, "rgba(255, 245, 220, 0.22)");
  rim.addColorStop(1, "rgba(18, 17, 26, 0.28)");
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, w, h);

  drawFallingPetals(ctx, t, 158.50, w, h);

  // Clean editorial lyrics high in the open sky (zero overlap on Mafuyu/Ena's hair!)
  drawPopLine(ctx, "ねぇ　このままで", t, 158.49, w * 0.34, 88, {
    font: "700 64px 'EditorialSerif', serif",
    color: PALETTE.VELLUM,
    stagger: 0.055,
  });
  if (t >= 161.10) {
    drawPopLine(ctx, "ままで　居られるかな", t, 161.10, w * 0.38, 166, {
      font: "700 60px 'EditorialSerif', serif",
      color: PALETTE.CARMINE,
      stagger: 0.05,
    });
  }
}

// ---------------------------------------------------------------------------
// F4 (2:44.33–2:50.16): DARK ATELIER TABLE + FLOW HAND STITCHING THE CROOKED SEAM!
// ---------------------------------------------------------------------------
function drawF4(ctx, t, w, h, A) {
  const local = t - 164.33;
  const stitchP = easeInOut3(clamp01(local / 5.65));

  // Rich Midnight & Brass atelier cutting table so the sunlit pattern plates & crimson stitch POP!
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * 0.50, h * 0.48, 80, w * 0.50, h * 0.48, w * 0.58);
  glow.addColorStop(0, "rgba(223, 46, 102, 0.22)");
  glow.addColorStop(0.55, "rgba(44, 76, 138, 0.16)");
  glow.addColorStop(1, "rgba(18, 17, 26, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Precision Brass drafting registration crosshairs
  ctx.save();
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 2;
  for (const [rx, ry] of [[96, 96], [w - 96, 96], [96, h - 96], [w - 96, h - 96]]) {
    ctx.beginPath();
    ctx.moveTo(rx - 28, ry); ctx.lineTo(rx + 28, ry);
    ctx.moveTo(rx, ry - 28); ctx.lineTo(rx, ry + 28);
    ctx.stroke();
  }
  ctx.restore();

  // CENTERPIECE: Large, commanding 4 real cobalt pattern plates (Piece IV stops short) + Flow hand stitching!
  drawFourPlatesCrookedStitch(ctx, w * 0.47, h * 0.45, 1.62, stitchP, A);

  drawFallingPetals(ctx, t, 152.25, w, h);

  if (t < 166.90) {
    drawPopLine(ctx, "淡い期待にとうせんぼ", t, 164.33, w / 2, h - 82, {
      font: "700 58px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.042,
    });
  } else {
    drawPopLine(ctx, "塞いで曖昧　知らん顔", t, 166.90, w / 2, h - 82, {
      font: "700 58px 'EditorialSerif', serif",
      color: PALETTE.BRASS,
      stagger: 0.042,
    });
  }
}

// ---------------------------------------------------------------------------
// F5 (2:50.16–2:56.25): BARE, UNOBSTRUCTED PULL-BACK ONTO THE CROOKED STITCH!
// ---------------------------------------------------------------------------
function drawF5(ctx, t, w, h, A) {
  const local = t - 170.16;
  const pPull = easeInOut3(local / 5.4);

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  const padX = 24 + pPull * 116;
  const padY = 20 + pPull * 74;
  const fw = w - padX * 2;
  const fh = h - padY * 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(padX, padY, fw, fh);
  ctx.clip();

  // EXACT F4 Midnight + Carmine/Cobalt glow at pPull=0 -> smoothly crossfades into sunlit keepsake (ZERO color pop!)
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(w * 0.50, h * 0.48, 80, w * 0.50, h * 0.48, w * 0.58);
  glow.addColorStop(0, "rgba(223, 46, 102, 0.22)");
  glow.addColorStop(0.55, "rgba(44, 76, 138, 0.16)");
  glow.addColorStop(1, "rgba(18, 17, 26, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  if (pPull > 0.01) {
    ctx.save();
    ctx.globalAlpha = pPull;
    drawSunlitDraftingGround(ctx, w, h, 0.35);
    ctx.restore();
  }

  // Seamless pullback matching F4's exact ending (w*0.47, h*0.45, 1.62) -> (w*0.48, h*0.46, 1.24)
  // Keeping the four-piece keepsake & visibly crooked Carmine stitch bold and commanding!
  drawFourPlatesCrookedStitch(
    ctx,
    w * (0.47 + pPull * 0.01),
    h * (0.45 + pPull * 0.01),
    1.62 - pPull * 0.38,
    1.0,
    A
  );

  drawFallingPetals(ctx, t, 152.25, w, h);
  ctx.restore();

  // Hand-sewn Carmine basting stitch border running around the outer keepsake frame
  const pStitch = easeOut3(local / 2.2);
  drawBastingStitch(ctx, padX, padY, padX + fw, padY, pStitch, PALETTE.CARMINE);
  drawBastingStitch(ctx, padX + fw, padY + fh, padX, padY + fh, pStitch, PALETTE.CARMINE);

  drawPopLine(ctx, "こうやって繋いでいられるなら", t, 170.16, w / 2, h - 46, {
    font: "700 50px 'EditorialSerif', serif",
    color: PALETTE.VELLUM,
    stagger: 0.048,
    risePx: 18,
  });
}

export function activeC3ShotAt(t) {
  for (const s of C3_SHOTS) {
    if (t >= s.t0 && t < s.t1) return s;
  }
  return C3_SHOTS[C3_SHOTS.length - 1];
}

export function drawC3Connection(ctx, t, w = 1920, h = 1080, A = {}) {
  if (t < 156.00) drawF1(ctx, t, w, h, A);
  else if (t < 158.50) drawF2(ctx, t, w, h, A);
  else if (t < 164.33) drawF3(ctx, t, w, h, A);
  else if (t < 170.16) drawF4(ctx, t, w, h, A);
  else drawF5(ctx, t, w, h, A);

  drawPrintGrain(ctx, w, h, 0.045);
}
