// IDSMILE — Chorus 2: 「隠れる / HIDE-AND-SEEK CURTAIN THEATRE」 (1:22.75–1:48.50)
// Rebuilt for unmistakable visual clarity on mute & kinetic punch:
//   - L1 (82.75–86.00s): Returns directly to the bottom-right curled snag corner from Verse 2 / C1;
//                        peels open to reveal Mizuki's eye in darkness -> pushes straight through!
//   - L2 (86.00–92.10s): 4-Curtain Sliding Atelier Theatre (real baked cobalt garment patterns):
//                        3 curtains open to show Kanade/Mafuyu/Ena; Mizuki's curtain slides SHUT over her!
//   - L3 (92.10–98.09s): Breathing Editorial Keyhole -> narrows into a tight eye-slit as smile strains.
//   - L4 (98.09–108.50s): Giant 「隠・れ・ん・ぼ」 Venetian-blind letter pillars hiding Mizuki on beat,
//                         rapid 「迷って 混在 メランコリー」 graphic splits, and causal thread handoff to Bridge!

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";
import { drawBastingStitch } from "../lib/pattern.js";
import { getHideCharacters, drawPrintGrain } from "../lib/svg_mg.js";
import { drawPopLine, drawSlamWord, drawVerticalPop } from "../lib/kinetic_type.js";

export const C2_START = 82.75;
export const C2_END = 108.50;

export const C2_SHOTS = [
  { id: "L1", t0: 82.75, t1: 86.00, label: "Snag Corner Peels -> Push Into Dark Atelier" },
  { id: "L2", t0: 86.00, t1: 92.10, label: "Sliding Pattern Curtain Theatre" },
  { id: "L3", t0: 92.10, t1: 98.09, label: "Closing Keyhole & Eye-Slit" },
  { id: "L4", t0: 98.09, t1: 108.50, label: "隠れんぼ Letter Pillars & メランコリー Cuts" },
];

export const C2_ASSETS = [
  "mizuki_pin_hesitate",
  "k07_editorial_profile",
  "p1_k09_eye_threads",
  "s2_smile_bright",
  "s2_smile_strained",
  "c1_plate_kanade",
  "c1_plate_mafuyu",
  "c1_plate_ena",
  "cast_kanade",
  "cast_mafuyu",
  "cast_ena",
  "pat_kanade_cobalt",
  "pat_mafuyu_cobalt",
  "pat_ena_cobalt",
  "pat_mizuki_cobalt",
];

function easeInOut3(x) {
  const u = clamp01(x);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1) {
  if (!img || alpha <= 0 || getHideCharacters()) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - dw / 2, bottomY - targetH, dw, targetH);
  ctx.restore();
}

function drawCover(ctx, img, x, y, w, h, scale = 1, alpha = 1) {
  if (!img || alpha <= 0 || getHideCharacters()) return;
  const r = Math.max(w / img.width, h / img.height) * scale;
  const dw = img.width * r;
  const dh = img.height * r;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  ctx.restore();
}

/**
 * Clean, editorial hanging atelier pattern curtain using our REAL baked cobalt garment blueprints
 * (never crude procedural SVG boxes!).
 */
function drawPatternCurtain(ctx, x, y, cw, ch, patImg, accentCol, opacity = 0.94) {
  ctx.save();
  // Cast shadow onto scene behind
  ctx.fillStyle = "rgba(18, 17, 26, 0.42)";
  ctx.fillRect(x + 16, y + 8, cw, ch);

  // Brass clip rings hooking onto the top gallery rail
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 4;
  for (const rx of [x + 34, x + cw - 34]) {
    ctx.beginPath();
    ctx.arc(rx, y - 10, 10, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Translucent Vellum paper sheet
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, cw, ch);
  ctx.clip();

  ctx.globalAlpha = opacity;
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(x, y, cw, ch);

  // Real anatomical cobalt garment blueprint printed on the hanging sheet!
  if (patImg) {
    ctx.globalAlpha = 0.62;
    const sc = Math.max(cw / patImg.width, ch / patImg.height) * 0.94;
    const dw = patImg.width * sc;
    const dh = patImg.height * sc;
    ctx.drawImage(patImg, x + (cw - dw) / 2, y + (ch - dh) / 2, dw, dh);
  }

  // Crisp top/bottom editorial trim bars
  ctx.globalAlpha = 1;
  ctx.fillStyle = accentCol;
  ctx.fillRect(x, y, cw, 10);
  ctx.fillRect(x, y + ch - 10, cw, 10);
  ctx.restore();

  ctx.strokeStyle = accentCol;
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, cw, ch);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// L1 (82.75–86.00s): SNAG CORNER PEELS OPEN -> PUSH INTO DARK ATELIER!
// ---------------------------------------------------------------------------
function drawL1(ctx, t, w, h, A) {
  const local = t - 82.75;
  const peel = easeInOut3(clamp01(local / 1.85));
  const push = t >= 84.55 ? easeInOut3((t - 84.55) / 1.45) : 0;

  // 1. Deep behind the peeling corner: Midnight atelier + Mizuki's eye watching from shadow!
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  drawCover(ctx, A.p1_k09_eye_threads, 0, 0, w, h, 1.0 + push * 0.24, 0.45 + push * 0.40);
  // Subtle dark radial vignette
  const vg = ctx.createRadialGradient(w * 0.72, h * 0.72, 120, w * 0.5, h * 0.5, w * 0.72);
  vg.addColorStop(0, "rgba(18, 17, 26, 0.12)");
  vg.addColorStop(1, "rgba(18, 17, 26, 0.88)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);

  // 2. Foreground Vellum Pattern Sheet peeling open from the bottom-right snag (280px -> 920px)
  const zoom = 1 + Math.pow(push, 2.1) * 4.8;
  const curl = 280 + peel * 580;

  if (push < 0.99) {
    ctx.save();
    const ax = w * 0.84, ay = h * 0.82;
    ctx.translate(ax, ay);
    ctx.scale(zoom, zoom);
    ctx.translate(-ax, -ay);

    // Clip out the open triangular corner so the dark atelier shows through!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w, 0);
    ctx.lineTo(w, h - curl);
    ctx.lineTo(w - curl, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);
    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1240, 0.34);
    }
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, w - 40, h - 40);
    ctx.restore();

    // Curled-back paper flap + Carmine snag thread yanking it open
    const tipX = w - curl * 0.88;
    const tipY = h - curl * 0.88;
    ctx.fillStyle = "rgba(18, 17, 26, 0.25)";
    ctx.beginPath();
    ctx.moveTo(w - curl, h); ctx.lineTo(w - curl * 1.12, h - curl * 0.92); ctx.lineTo(w, h - curl);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#EAE1D3";
    ctx.beginPath();
    ctx.moveTo(w - curl, h);
    ctx.quadraticCurveTo(w - curl * 0.65, h - curl * 0.58, tipX, tipY);
    ctx.quadraticCurveTo(w - curl * 0.58, h - curl * 0.65, w, h - curl);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.COBALT;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(w + 60, h - curl * 1.35);
    ctx.stroke();
    ctx.restore();
  }

  // Kinetic pop lyric: 外さない 秘め事 (82.91s)
  if (t >= 82.91 && t < 85.75) {
    drawPopLine(ctx, "外さない　秘め事", t, 82.91, 340, 106, {
      font: "700 54px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.055,
      tEnd: 85.45,
      accentBar: { bg: PALETTE.MIDNIGHT, accent: PALETTE.CARMINE, padX: 34, padY: 16 },
    });
  }
}

// ---------------------------------------------------------------------------
// L2 (86.00–92.10s): 4-CURTAIN SLIDING ATELIER THEATRE
// Crystal-clear staging: 3 friends are revealed in warm light; Mizuki's curtain slides SHUT over her!
// ---------------------------------------------------------------------------
function drawL2(ctx, t, w, h, A) {
  const local = t - 86.00;
  const openFriends = easeOut3(clamp01(local / 0.85));
  const closeMizuki = easeInOut3(clamp01((t - 88.85) / 0.95));
  // Causal keyhole zoom handoff (91.20–92.10s) straight into L3's breathing keyhole!
  const keyZoom = t >= 91.20 ? easeInOut3((t - 91.20) / 0.90) : 0;

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // 4 clean vertical architectural bays behind the curtains
  const bayW = 415;
  const gap = 36;
  const startX = (w - (bayW * 4 + gap * 3)) / 2;
  const bayY = 92;
  const bayH = h - 150;
  const keyX = startX + (bayW + gap) * 3 + bayW * 0.5;
  const keyY = bayY + bayH * 0.48;

  ctx.save();
  if (keyZoom > 0) {
    const sc = 1 + keyZoom * 0.55; // Smooth 1.0 -> 1.55x zoom matching L3's exact head scale!
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(-(w * 0.5 + (keyX - w * 0.5) * keyZoom), -(h * 0.5 + (keyY - h * 0.5) * keyZoom));
  }

  // Overhead continuous antique brass gallery rail
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fillRect(0, 68, w, 10);

  const bays = [
    { x: startX,                    img: A.kanade_reaching_soft || A.c1_plate_kanade, pat: A.pat_kanade_cobalt, col: PALETTE.NIIGO_KANADE, isMizuki: false, th: bayH * 0.96, by: bayY + bayH + 24 },
    { x: startX + (bayW + gap),     img: A.mafuyu_gentle_side || A.c1_plate_mafuyu,   pat: A.pat_mafuyu_cobalt, col: PALETTE.NIIGO_MAFUYU, isMizuki: false, th: bayH * 0.96, by: bayY + bayH + 24 },
    { x: startX + (bayW + gap) * 2, img: A.cast_ena,                                  pat: A.pat_ena_cobalt,    col: PALETTE.NIIGO_ENA,    isMizuki: false, th: bayH * 1.40, by: bayY + bayH + 380 },
    { x: startX + (bayW + gap) * 3, img: A.mizuki_c2_peek_back || A.k07_editorial_profile, pat: A.pat_mizuki_cobalt, col: PALETTE.NIIGO_MIZUKI, isMizuki: true, th: bayH * 0.98, by: bayY + bayH + 24 },
  ];

  // Draw the 4 bays + characters inside
  bays.forEach((b, i) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(b.x, bayY, bayW, bayH);
    ctx.clip();

    // Warm sunlit Vellum backdrop inside each open bay
    ctx.fillStyle = b.isMizuki ? "#F0E5E9" : PALETTE.VELLUM;
    ctx.fillRect(b.x, bayY, bayW, bayH);

    // Character inside the bay (exact matched head scale across all 4 bays!)
    const charAlpha = b.isMizuki ? (1 - closeMizuki * 0.55) : 0.95;
    drawSprite(ctx, b.img, b.x + bayW * 0.5, b.by, b.th, charAlpha);

    // Sliding pattern curtain INSIDE the bay:
    // For the 3 friends: curtain slides OPEN (up/left) revealing them clearly!
    // For Mizuki (bay 4): curtain starts open, then SLIDES SHUT across her face on 共鳴らせたなら!
    if (!b.isMizuki) {
      const slideOff = openFriends * (bayW + 40);
      if (slideOff < bayW) {
        drawPatternCurtain(ctx, b.x - slideOff, bayY, bayW, bayH, b.pat, b.col, 0.94);
      }
    } else {
      // Mizuki's curtain slides IN from right -> covers her, then parts along a vertical slit into L3!
      const shutX = b.x + bayW * (1 - closeMizuki);
      if (closeMizuki > 0.01) {
        const partW = closeMizuki > 0.72 ? clamp01((closeMizuki - 0.72) / 0.28) * 145 : 0;
        if (partW < 2) {
          drawPatternCurtain(ctx, shutX, bayY, bayW, bayH, b.pat, PALETTE.CARMINE, 0.92);
        } else {
          // Clean vertical parted curtain slit matching L3's exact atelier drapes!
          const midX = b.x + bayW * 0.5;
          drawPatternCurtain(ctx, b.x, bayY, Math.max(0, midX - partW / 2 - b.x), bayH, b.pat, PALETTE.CARMINE, 0.94);
          drawPatternCurtain(ctx, midX + partW / 2, bayY, Math.max(0, b.x + bayW - (midX + partW / 2)), bayH, b.pat, PALETTE.CARMINE, 0.94);
          // Crisp Brass trim along the parted vertical seam
          ctx.fillStyle = PALETTE.BRASS;
          ctx.fillRect(midX - partW / 2 - 3, bayY, 3, bayH);
          ctx.fillRect(midX + partW / 2, bayY, 3, bayH);
        }
      }
    }
    ctx.restore();

    // Crisp bay frame border
    ctx.strokeStyle = b.isMizuki ? PALETTE.CARMINE : PALETTE.BRASS;
    ctx.lineWidth = b.isMizuki ? 4 : 2;
    ctx.strokeRect(b.x, bayY, bayW, bayH);
  });

  // Taut Carmine thread connecting all 3 open bays, then stopping sharply at Mizuki's shut curtain!
  const threadEnd = bays[3].x + bayW * (1 - closeMizuki * 0.96);
  drawBastingStitch(ctx, bays[0].x, h * 0.62, threadEnd, h * 0.62, easeOut3(local / 0.9), PALETTE.CARMINE);
  ctx.restore();

  // Kinetic pop lyrics (placed cleanly at bottom so they never cover Mafuyu/Ena's heads!)
  if (t >= 86.42 && t < 89.55) {
    drawPopLine(ctx, "巡り会って　存在　繋ぐセカイ", t, 86.42, w * 0.50, h - 118, {
      font: "700 54px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.04,
      accentBar: { bg: PALETTE.MIDNIGHT, accent: PALETTE.CARMINE, padX: 36, padY: 16 },
    });
  }
  if (t >= 89.62 && keyZoom < 0.45) {
    drawSlamWord(ctx, "共鳴らせたなら", t, 89.62, w * 0.50, h - 118, {
      font: "900 74px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      bg: PALETTE.MIDNIGHT,
      accent: PALETTE.CARMINE,
      scaleFrom: 1.35,
    });
    if (t >= 90.75) {
      drawPopLine(ctx, "（ならせたなら）", t, 90.75, w * 0.50 + 440, h - 114, {
        font: "900 32px 'EditorialBlack', sans-serif",
        color: PALETTE.CARMINE,
        stagger: 0.035,
      });
    }
  }
}

// ---------------------------------------------------------------------------
// L3 (92.10–98.09s): CLOSING ATELIER FITTING-ROOM CURTAINS ON BRASS RAIL!
// Replaces the floating rounded yellow box with an unmistakable physical atelier space:
//   - Continuous overhead Brass gallery rail carried directly from L2 (y=68)
//   - Sunlit center atelier mirror showing Mizuki (bright smile -> strained smile at 95.10s)
//   - Two heavy Midnight-Cobalt blueprint pattern curtains with Brass rings & Carmine hems
//     physically drawing shut from left & right, narrowing her into a tense vertical light slit!
// ---------------------------------------------------------------------------
function drawL3(ctx, t, w, h, A) {
  const local = t - 92.10;
  const openP = easeOut3(clamp01(local / 0.42));
  const closeP = t >= 94.75 ? easeInOut3(clamp01((t - 94.75) / 2.95)) : 0;

  // 1. Luminous center atelier fitting-room backdrop (full height!)
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#F9F3EC");
  bg.addColorStop(1, "#EDE3D8");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.52, 1140, 0.22);
  }

  // Subtle soft pink-vellum spotlight behind Mizuki
  const spot = ctx.createRadialGradient(w * 0.5, h * 0.46, 60, w * 0.5, h * 0.46, 560);
  spot.addColorStop(0, "rgba(228, 168, 202, 0.26)");
  spot.addColorStop(1, "rgba(228, 168, 202, 0)");
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);

  // Mizuki centered in the atelier mirror: bright smile -> strained smile at 95.10s!
  const expr = t < 95.10 ? A.s2_smile_bright : A.s2_smile_strained;
  const subtleZoom = 1.0 + closeP * 0.06;
  drawSprite(ctx, expr, w * 0.50, h + 40, 1060 * subtleZoom, 1.0);

  // 2. Twin heavy Midnight-Cobalt atelier pattern curtains drawing inward from left & right!
  // Opening gap starts wide (960px) on 「ねぇこのままで」, then narrows to a tense 290px strip on 「ままでいられるかな」!
  const halfGap = (480 * openP) - closeP * 335; // 480 -> 145px half-gap (960px -> 290px visible strip)
  const leftEdge = Math.max(0, w * 0.50 - halfGap);
  const rightEdge = Math.min(w, w * 0.50 + halfGap);
  const railY = 68;
  const curtainY = railY + 12;
  const curtainH = h - curtainY;

  const drawAtelierDrape = (x, width, side, patImg, accentCol) => {
    if (width <= 2) return;
    // Soft cast shadow onto the sunlit mirror beside the curtain hem
    ctx.save();
    const shX = side < 0 ? x + width : x - 36;
    const sh = ctx.createLinearGradient(side < 0 ? shX : shX + 36, 0, side < 0 ? shX + 36 : shX, 0);
    sh.addColorStop(0, "rgba(18, 17, 26, 0.42)");
    sh.addColorStop(1, "rgba(18, 17, 26, 0)");
    ctx.fillStyle = sh;
    ctx.fillRect(shX, curtainY, 36, curtainH);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(x, curtainY, width, curtainH);
    ctx.clip();

    // Deep Midnight-Cobalt pleated fabric ground
    const grad = ctx.createLinearGradient(x, 0, x + width, 0);
    grad.addColorStop(0, "#12111A");
    grad.addColorStop(0.55, "#191E33");
    grad.addColorStop(1, "#12111A");
    ctx.fillStyle = grad;
    ctx.fillRect(x, curtainY, width, curtainH);

    // Subtle vertical cloth-pleat shading folds
    for (let fx = x + 48; fx < x + width; fx += 96) {
      const fg = ctx.createLinearGradient(fx - 28, 0, fx + 28, 0);
      fg.addColorStop(0, "rgba(0,0,0,0)");
      fg.addColorStop(0.5, "rgba(44, 76, 138, 0.18)");
      fg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = fg;
      ctx.fillRect(fx - 28, curtainY, 56, curtainH);
    }

    // Faint translucent dressmaking blueprint printed directly onto the dark curtain cloth!
    if (patImg) {
      const px = side < 0 ? x + width - 260 : x + 260;
      drawBlueprint(ctx, patImg, px, h * 0.54, 980, 0.16);
    }

    // Crisp Carmine inner basting-stitch hem along the leading edge of the curtain
    const hemX = side < 0 ? x + width - 16 : x + 16;
    ctx.strokeStyle = accentCol;
    ctx.lineWidth = 3;
    ctx.setLineDash([16, 10]);
    ctx.beginPath();
    ctx.moveTo(hemX, curtainY); ctx.lineTo(hemX, h);
    ctx.stroke();
    ctx.setLineDash([]);

    // Solid Brass inner trim bar
    ctx.fillStyle = PALETTE.BRASS;
    ctx.fillRect(side < 0 ? x + width - 5 : x, curtainY, 5, curtainH);
    ctx.restore();

    // Sliding Brass curtain rings hooked onto the overhead gallery rail!
    ctx.save();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 3.5;
    const step = 92;
    const startRing = side < 0 ? x + width - 28 : x + 28;
    const dir = side < 0 ? -1 : 1;
    for (let i = 0; i < 10; i++) {
      const rx = startRing + dir * i * step;
      if (rx < 12 || rx > w - 12) break;
      ctx.beginPath();
      ctx.arc(rx, railY + 5, 11, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  };

  drawAtelierDrape(0, leftEdge, -1, A.pat_kanade_cobalt, PALETTE.CARMINE);
  drawAtelierDrape(rightEdge, w - rightEdge, +1, A.pat_ena_cobalt, PALETTE.CARMINE);

  // 3. Continuous Overhead Midnight Header + Antique Brass Gallery Rail (matches L2's exact y=68!)
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, railY);
  ctx.fillStyle = PALETTE.BRASS;
  ctx.fillRect(0, railY, w, 10);

  // Subtle vertical Carmine tension thread dropping down the exact center seam as the curtains close!
  if (closeP > 0.08) {
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.globalAlpha = 0.25 + closeP * 0.55;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.50, curtainY);
    ctx.lineTo(w * 0.50, h);
    ctx.stroke();
    ctx.restore();
  }

  // 4. Bold vertical kinetic typography riding cleanly on the dark atelier curtains!
  const leftTextX = Math.max(150, leftEdge * 0.50);
  const rightTextX = Math.min(w - 150, rightEdge + (w - rightEdge) * 0.50);
  drawVerticalPop(ctx, "ねぇこのままで", t, 92.10, leftTextX, 165, 118, {
    font: "700 84px 'EditorialSerif', serif",
    color: PALETTE.VELLUM,
    stagger: 0.06,
  });
  if (t >= 94.85) {
    drawVerticalPop(ctx, "ままでいられるかな", t, 94.85, rightTextX, 130, 96, {
      font: "700 72px 'EditorialSerif', serif",
      color: PALETTE.NIIGO_MIZUKI,
      stagger: 0.055,
    });
  }
}

let _stencilCanvas = null;
function getStencilCanvas(w, h) {
  if (!_stencilCanvas || _stencilCanvas.width !== w || _stencilCanvas.height !== h) {
    _stencilCanvas = document.createElement("canvas");
    _stencilCanvas.width = w;
    _stencilCanvas.height = h;
  }
  return _stencilCanvas;
}

// ---------------------------------------------------------------------------
// L4 (98.09–108.50s): STENCILED 「隠・れ・ん・ぼ」 GLYPH-CUTOUT WINDOWS + 「メランコリー」 SPLITS
// ---------------------------------------------------------------------------
function drawL4(ctx, t, w, h, A) {
  // === 98.09–100.86s: STENCILED 「隠・れ・ん・ぼ」 GLYPH-CUTOUT BLINDS ===
  // You literally peek at Mizuki's strained smile THROUGH the cut-out silhouettes of 「隠・れ・ん・ぼ」!
  if (t < 100.86) {
    const local = t - 98.09;
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);

    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1200, 0.22);
    }

    // Mizuki's over-the-shoulder "shh" hide-and-seek pose scaled up to match L3's head size behind 「隠・れ・ん・ぼ」!
    const holdZoom = 1.0 + clamp01(local / 2.75) * 0.04;
    drawSprite(ctx, A.mizuki_c2_peek_back || A.s2_smile_strained, w * 0.50, h + 380, 1480 * holdZoom, 1.0);

    // 4 full-height stencil blinds slamming down on 4 beats — with 「隠・れ・ん・ぼ」 PUNCHED OUT as windows!
    const pillars = [
      { ch: "隠", tIn: 99.10, x: 0,    pw: 480, col: PALETTE.MIDNIGHT },
      { ch: "れ", tIn: 99.45, x: 480,  pw: 480, col: "#1B2848" },
      { ch: "ん", tIn: 99.80, x: 960,  pw: 480, col: PALETTE.MIDNIGHT },
      { ch: "ぼ", tIn: 100.15, x: 1440, pw: 480, col: "#1B2848" },
    ];

    const sc = getStencilCanvas(w, h);
    const sctx = sc.getContext("2d");
    sctx.clearRect(0, 0, w, h);

    for (const p of pillars) {
      if (t < p.tIn) continue;
      const u = easeOut3((t - p.tIn) / 0.18);
      const py = -h + u * h;

      sctx.save();
      sctx.globalCompositeOperation = "source-over";
      sctx.fillStyle = p.col;
      sctx.fillRect(p.x, py, p.pw, h);

      // Punch the giant glyph straight THROUGH the blind so Mizuki shows inside the letterform!
      sctx.globalCompositeOperation = "destination-out";
      sctx.font = "900 390px 'EditorialSerif', serif";
      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      sctx.fillText(p.ch, p.x + p.pw / 2, py + h * 0.54);

      // Crisp Carmine/Brass stencil outline framing the cut-out glyph
      sctx.globalCompositeOperation = "source-over";
      sctx.strokeStyle = PALETTE.CARMINE;
      sctx.lineWidth = 4;
      sctx.strokeText(p.ch, p.x + p.pw / 2, py + h * 0.54);
      sctx.strokeStyle = PALETTE.BRASS;
      sctx.lineWidth = 3;
      sctx.strokeRect(p.x, py, p.pw, h);
      sctx.restore();
    }
    ctx.drawImage(sc, 0, 0);

    // Lead-in phrase 「思い余って」 pops top-left before the stencil blinds slam down!
    drawPopLine(ctx, "思い余って", t, 98.09, 360, 108, {
      font: "700 66px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.045,
      accentBar: { bg: PALETTE.MIDNIGHT, accent: PALETTE.CARMINE, padX: 32, padY: 16 },
    });
    return;
  }

  // === 100.86–103.76s: RAPID 3-BEAT GRAPHIC SPLIT CUTS (迷って 混在 メランコリー) ===
  if (t < 103.76) {
    if (t < 101.85) {
      // Beat 1: Macro eye reflecting threads + 「迷って」 slam
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);
      drawCover(ctx, A.p1_k09_eye_threads, 0, 0, w, h, 1.08 + beatImpulse(t, 100.86, 0.2) * 0.06, 0.85);
      drawSlamWord(ctx, "迷って", t, 100.86, 420, 260, {
        font: "900 132px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.CARMINE,
        scaleFrom: 1.48,
      });
    } else if (t < 102.75) {
      // Beat 2: Split world — 3 friends in Cobalt vs Mizuki behind frosted vellum + 「混在」 slam
      ctx.fillStyle = PALETTE.COBALT;
      ctx.fillRect(0, 0, w * 0.55, h);
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.fillRect(w * 0.55, 0, w * 0.45, h);

      drawSprite(ctx, A.kanade_reaching_soft || A.cast_kanade, 260, h + 20, 860, 0.90);
      drawSprite(ctx, A.mafuyu_gentle_side || A.cast_mafuyu,   520, h + 20, 880, 0.90);
      drawSprite(ctx, A.cast_ena,                              790, h + 380, 1240, 0.94);
      drawSprite(ctx, A.mizuki_v1b_reach_forward || A.mizuki_pin_hesitate, w * 0.78, h + 20, 890, 0.92);

      ctx.fillStyle = PALETTE.CARMINE;
      ctx.fillRect(w * 0.55 - 6, 0, 12, h);

      drawSlamWord(ctx, "混在", t, 101.85, w * 0.55, h * 0.50, {
        font: "900 168px 'EditorialBlack', sans-serif",
        color: PALETTE.VELLUM,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.BRASS,
        scaleFrom: 1.55,
      });
    } else {
      // Beat 3 (102.75–103.76s): SPICED-UP 「メランコリー」 DIAGONAL EYE-SLIT & CHROMATIC POSTER HIT!
      const mLoc = t - 102.75;
      const mP = easeOut3(clamp01(mLoc / 0.18));
      const flash = mLoc < 0.06;

      ctx.fillStyle = flash ? PALETTE.VELLUM : PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);

      // Diagonal razor eye-slit band revealing Mizuki's macro eye + cobalt blueprint!
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, h * 0.66); ctx.lineTo(w, h * 0.22);
      ctx.lineTo(w, h * 0.58); ctx.lineTo(0, h * 1.02);
      ctx.closePath();
      ctx.clip();

      ctx.fillStyle = PALETTE.CARMINE;
      ctx.fillRect(0, 0, w, h);
      drawCover(ctx, A.p1_k09_eye_threads, 0, 0, w, h, 1.12 + mLoc * 0.08, 0.42);
      ctx.fillStyle = "rgba(223, 46, 102, 0.52)";
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Twin razor Brass/Vellum diagonal borders framing the slash
      ctx.save();
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.66); ctx.lineTo(w, h * 0.22);
      ctx.moveTo(0, h * 1.02); ctx.lineTo(w, h * 0.58);
      ctx.stroke();

      // Scrolling diagonal editorial micro-type ticker rails above & below the slash
      ctx.translate(w * 0.50, h * 0.50);
      ctx.rotate(-0.225);
      ctx.fillStyle = "rgba(244, 239, 230, 0.26)";
      ctx.font = "900 32px 'EditorialBlack', sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const scroll = mLoc * 420;
      ctx.fillText("MELANCHOLY  //  メランコリー  //  MELANCHOLY  //  メランコリー  //  MELANCHOLY", -scroll + 180, -210);
      ctx.fillText("IDSMILE  //  SECRET DISTANCE  //  MELANCHOLY  //  IDSMILE  //  SECRET DISTANCE", scroll - 180, 215);

      // Chromatic-split ghost echoes (Cobalt + Brass) snapping onto crisp Vellum 「メランコリー」!
      const split = (1 - mP) * 46 + 8;
      const sc = 1 + (1 - mP) * 0.32;
      ctx.scale(sc, sc);
      ctx.font = "900 184px 'EditorialBlack', sans-serif";
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillText("メランコリー", -split, -split * 0.4);
      ctx.fillStyle = PALETTE.BRASS;
      ctx.fillText("メランコリー", split * 0.8, split * 0.4);
      ctx.fillStyle = flash ? PALETTE.MIDNIGHT : PALETTE.VELLUM;
      ctx.fillText("メランコリー", 0, 0);

      // Razor Carmine thread whipping straight through the center of 「メランコリー」!
      ctx.strokeStyle = PALETTE.VELLUM;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-980, 8);
      ctx.lineTo(-980 + 1960 * mP, 8);
      ctx.stroke();
      ctx.restore();
    }
    return;
  }

  // === 103.76–108.50s: こうやって繋いでいられたなら -> CAUSAL THREAD HANDOFF TO BRIDGE ===
  {
    const local = t - 103.76;
    const p = clamp01(local / 4.74);
    const pivot = t >= 107.75 ? easeInOut3((t - 107.75) / 0.75) : 0;

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1200, 0.14 * (1 - pivot));
    }

    // Mizuki receding gently into darkness (matched head scale with previous shot!)
    drawSprite(ctx, A.mizuki_v1b_reach_forward || A.mizuki_pin_hesitate, w * 0.50, h + 30, 920, 0.78 * (1 - pivot));

    // Single taut Carmine thread spanning horizontally -> rotates smoothly to vertical at 107.75s
    // so 108.50s Bridge Pt 1's vertical center seam catches it with ZERO abrupt jump!
    ctx.save();
    ctx.translate(w * 0.50, h * 0.50);
    ctx.rotate(pivot * (Math.PI / 2));
    drawBastingStitch(ctx, -w * 0.44, 0, w * 0.44, 0, easeOut3(p * 2.2), PALETTE.CARMINE);
    ctx.restore();

    if (t < 107.90) {
      drawPopLine(ctx, "こうやって繋いでいられたなら", t, 103.76, w * 0.50, h * 0.22, {
        font: "700 62px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.045,
        tEnd: 107.60,
        accentBar: { bg: "rgba(44, 76, 138, 0.85)", accent: PALETTE.CARMINE, padX: 38, padY: 16 },
      });
    }
  }
}

export function activeC2ShotAt(t) {
  for (const s of C2_SHOTS) {
    if (t >= s.t0 && t < s.t1) return s;
  }
  return C2_SHOTS[C2_SHOTS.length - 1];
}

export function drawC2Labyrinth(ctx, t, w = 1920, h = 1080, A = {}) {
  if (t < 86.00) drawL1(ctx, t, w, h, A);
  else if (t < 92.10) drawL2(ctx, t, w, h, A);
  else if (t < 98.09) drawL3(ctx, t, w, h, A);
  else drawL4(ctx, t, w, h, A);

  drawPrintGrain(ctx, w, h, 0.045);
}
