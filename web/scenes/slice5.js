// IDSMILE — Connecting Segments (Verse 1B, Chorus 1 Tag, Verse 2, Bridge Pt 1, Instrumental Break, Outro Coda)
// Upgraded with full kinetic typography (lyrics pop out on beat) and a high-impact editorial Verse 2.

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse, beatPhase } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";
import { drawBastingStitch, drawHeartSafetyPin } from "../lib/pattern.js";
import { smoothPan } from "../lib/camera.js";
import { Camera25D, drawPerspectiveGrid, drawTurningCard3D } from "../lib/stage25d.js";
import { getHideCharacters, drawPrintGrain } from "../lib/svg_mg.js";
import { drawPopLine, drawSlamWord, drawSliceLine, drawVerticalPop } from "../lib/kinetic_type.js";

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1) {
  if (!img || alpha <= 0 || getHideCharacters()) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - dw / 2, bottomY - targetH, dw, targetH);
  ctx.restore();
}

function drawCover(ctx, img, x, y, w, h, scale = 1, dx = 0, dy = 0) {
  if (!img || getHideCharacters()) return;
  const r = Math.max(w / img.width, h / img.height) * scale;
  const dw = img.width * r;
  const dh = img.height * r;
  ctx.drawImage(img, x + (w - dw) / 2 + dx, y + (h - dh) / 2 + dy, dw, dh);
}

// ---------------------------------------------------------------------
// Verse 1B (0:17.25–0:35.75): Continuous Geometric Metamorphosis Chain!
//   V1B-1 (17.25–21.07): 4 Compass Circles -> converge into spinning Venn lens -> brass diameter snaps diagonal
//   V1B-2 (21.07–25.23): Diagonal seam catches V1B-1 -> FACE / TO FACE split across seam -> whips 90° horizontal
//   V1B-3 (25.23–27.18): Horizontal eye-slit catches whip -> vertical Carmine stitch drops -> shifts to x=1080
//   V1B-4 (27.18–30.41): Ruler slabs slam -> マイノリティ physically CLEAVED & shifted along the x=1080 seam!
//   V1B-5 (30.41–34.24): Ruler walls keep closing inward -> Carmine stitch spans gap into V1B-6 -> Chorus 1 M1!
// ---------------------------------------------------------------------
export function drawVerse1B(ctx, t, w = 1920, h = 1080, A = {}) {
  // === V1B-1 (17.25–21.07s): 4 COMPASS CIRCLES -> SEAMLESS DIAGONAL SPLIT HANDOFF INTO FACE-TO-FACE ===
  if (t < 21.07) {
    const local = t - 17.25;
    const hit = beatImpulse(t, 17.75, 0.25);
    // 19.85 -> 21.07s: Kanade & Mafuyu's circles recede while Ena (left) & Mizuki (right) expand & split!
    const converge = t >= 19.85 ? easeOut3(clamp01((t - 19.85) / 1.22)) : 0;
    const wipeP = t >= 20.42 ? easeOut3(clamp01((t - 20.42) / 0.65)) : 0;

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Subtle Cobalt drafting cross-grid in background (fades softly as diagonal split wipes in)
    ctx.save();
    ctx.strokeStyle = PALETTE.COBALT;
    ctx.globalAlpha = 0.16 * (1 - wipeP * 0.7);
    ctx.lineWidth = 1.2;
    for (let gx = 96; gx < w; gx += 96) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let gy = 96; gy < h; gy += 96) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }
    ctx.restore();

    // Pre-reveal V1B-2's diagonal Cobalt-Midnight (left) & Rose-Vellum (right) expanding smoothly FROM the Brass seam!
    if (wipeP > 0.01) {
      const span = wipeP * w * 0.65;
      // Left diagonal wing expanding leftward from seam
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.54 - span, 0); ctx.lineTo(w * 0.54, 0);
      ctx.lineTo(w * 0.44, h); ctx.lineTo(w * 0.44 - span, h);
      ctx.closePath();
      ctx.clip();
      const bgL = ctx.createLinearGradient(0, 0, w * 0.54, h);
      bgL.addColorStop(0, "#141D36");
      bgL.addColorStop(1, "#222E50");
      ctx.fillStyle = bgL;
      ctx.globalAlpha = wipeP;
      ctx.fillRect(0, 0, w * 0.60, h);
      ctx.restore();

      // Right diagonal wing expanding rightward from seam
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.54, 0); ctx.lineTo(w * 0.54 + span, 0);
      ctx.lineTo(w * 0.44 + span, h); ctx.lineTo(w * 0.44, h);
      ctx.closePath();
      ctx.clip();
      const bgR = ctx.createLinearGradient(w * 0.44, 0, w, h);
      bgR.addColorStop(0, "#FAF2F5");
      bgR.addColorStop(1, PALETTE.VELLUM);
      ctx.fillStyle = bgR;
      ctx.globalAlpha = wipeP;
      ctx.fillRect(w * 0.40, 0, w * 0.60, h);
      ctx.restore();
    }

    const circles = [
      { cx0: 400,  cy0: 510, cx1: 220,  cy1: 260, r: 240, tIn: 17.75, col: PALETTE.NIIGO_KANADE, img: A.kanade_reaching_soft || A.c1_plate_kanade, keep: false },
      { cx0: 760,  cy0: 470, cx1: 1700, cy1: 240, r: 248, tIn: 17.95, col: PALETTE.NIIGO_MAFUYU, img: A.mafuyu_gentle_side || A.c1_plate_mafuyu, keep: false },
      { cx0: 1130, cy0: 520, cx1: 465,  cy1: 520, r: 248, tIn: 18.15, col: PALETTE.NIIGO_ENA,    img: A.s4_ena_turn_back || A.c1_plate_ena, keep: true },
      { cx0: 1500, cy0: 485, cx1: 1455, cy1: 520, r: 268, tIn: 18.35, col: PALETTE.NIIGO_MIZUKI, img: A.k07_editorial_profile || A.mizuki_v1b_reach_forward, keep: true },
    ];

    for (const c of circles) {
      if (t < c.tIn) continue;
      const p = easeOut3((t - c.tIn) / 0.28);
      const cx = c.cx0 + (c.cx1 - c.cx0) * converge;
      const cy = c.cy0 + (c.cy1 - c.cy0) * converge;
      // Non-hero circles shrink & fade smoothly away; Ena & Mizuki's circles expand into the two halves!
      const alpha = c.keep ? (1 - wipeP * 0.65) : (1 - converge * 1.15);
      if (alpha <= 0.01) continue;
      const rad = (c.r + hit * 14 + (c.keep ? converge * 110 + wipeP * 140 : -converge * 90)) * p;

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, rad), 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = PALETTE.VELLUM;
      ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      drawSprite(ctx, c.img, cx, cy + rad + 36, rad * 2.15, 0.96);
      ctx.restore();

      // Compass-drafted outer ring + rotating dashed orbit ticks
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.strokeStyle = c.col;
      ctx.lineWidth = c.keep ? 4.5 : 3;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, rad), 0, Math.PI * 2);
      ctx.stroke();

      ctx.globalAlpha = Math.max(0, alpha * 0.52);
      ctx.setLineDash([12, 10]);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(4, rad) + 22, local * 0.5 + converge * 1.6, local * 0.5 + converge * 1.6 + Math.PI * 1.5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Horizontal Carmine stitch smoothly fades out as the exact V1B-2 Brass diagonal seam draws top-to-bottom!
    if (t >= 18.21) {
      const stitchAlpha = Math.max(0, 1 - converge * 1.35);
      if (stitchAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = stitchAlpha;
        drawBastingStitch(ctx, 160, 500, 1760, 500, easeOut3((t - 18.21) / 0.8), PALETTE.CARMINE);
        ctx.restore();
      }
      if (converge > 0.05) {
        const seamP = easeOut3(clamp01((t - 20.05) / 0.95));
        ctx.save();
        ctx.strokeStyle = PALETTE.BRASS;
        ctx.lineWidth = 3 + seamP * 4; // ends at exact 7px matching V1B-2!
        ctx.beginPath();
        ctx.moveTo(w * 0.54, 0);
        ctx.lineTo(w * 0.54 + (w * 0.44 - w * 0.54) * seamP, h * seamP);
        ctx.stroke();
        ctx.restore();
      }
      if (t < 20.65) {
        drawPopLine(ctx, "重なる円と円", t, 18.21, w * 0.50, h - 118, {
          font: "700 66px 'EditorialSerif', serif",
          color: PALETTE.VELLUM,
          stagger: 0.045,
          tEnd: 20.35,
          exitDur: 0.30,
        });
      }
    }
    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === V1B-2 (21.07–25.23s): TRUE EYE-LEVEL FACE-TO-FACE CONFRONTATION + HIGH-CONTRAST RIBBON ===
  if (t < 25.23) {
    const local = t - 21.07;
    const enter = easeOut3(clamp01(local / 0.42));
    const ringFade = 1 - easeOut3(clamp01(local / 0.55));
    const f2f = t >= 22.51 ? easeOut3(clamp01((t - 22.51) / 0.34)) : 0;
    const closeJaws = t >= 24.88 ? easeOut3((t - 24.88) / 0.35) : 0;

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Left diagonal half: Deep Cobalt-Midnight + Ena (#CCAA87 accent) gliding smoothly from her circle!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w * 0.54, 0);
    ctx.lineTo(w * 0.44, h); ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();
    const bgL = ctx.createLinearGradient(0, 0, w * 0.54, h);
    bgL.addColorStop(0, "#141D36");
    bgL.addColorStop(1, "#222E50");
    ctx.fillStyle = bgL;
    ctx.fillRect(0, 0, w * 0.60, h);
    if (A.pat_ena_cobalt) {
      drawBlueprint(ctx, A.pat_ena_cobalt, 440, h * 0.50, 1120, 0.16 * enter);
    }
    // Ena glides smoothly into eye-level lock (no sudden pop!)
    const enaX = 465 - (1 - enter) * 90 + f2f * 68;
    drawSprite(ctx, A.s4_ena_turn_back, enaX, h - 10, 760 + f2f * 45, 0.35 + enter * 0.65);
    ctx.restore();

    // Right diagonal half: Sunlit Rose-Vellum + Mizuki (#E4A8CA accent) gliding smoothly from her circle!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w * 0.54, 0); ctx.lineTo(w, 0);
    ctx.lineTo(w, h); ctx.lineTo(w * 0.44, h);
    ctx.closePath();
    ctx.clip();
    const bgR = ctx.createLinearGradient(w * 0.44, 0, w, h);
    bgR.addColorStop(0, "#FAF2F5");
    bgR.addColorStop(1, PALETTE.VELLUM);
    ctx.fillStyle = bgR;
    ctx.fillRect(w * 0.40, 0, w * 0.60, h);
    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, 1460, h * 0.50, 1120, 0.20 * enter);
    }
    // Mizuki profile glides smoothly into eye-level lock facing LEFT toward Ena!
    const mizX = 1455 + (1 - enter) * 90 - f2f * 68;
    drawSprite(ctx, A.k07_editorial_profile || A.mizuki_v1a_smile, mizX, h + 40, 1040 + f2f * 55, 0.35 + enter * 0.65);
    ctx.restore();

    // Echo of Ena & Mizuki's expanding compass rings dissolving smoothly outward across the 21.07s cut!
    if (ringFade > 0.01) {
      ctx.save();
      ctx.globalAlpha = ringFade * 0.55;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = PALETTE.NIIGO_ENA;
      ctx.beginPath();
      ctx.arc(465, 520, 498 + (1 - ringFade) * 180, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.NIIGO_MIZUKI;
      ctx.beginPath();
      ctx.arc(1455, 520, 518 + (1 - ringFade) * 180, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Razor Brass diagonal seam + Niigo member accent strips (#CCAA87 left / #E4A8CA right)
    ctx.save();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(w * 0.54, 0); ctx.lineTo(w * 0.44, h);
    ctx.stroke();

    // Glowing horizontal Carmine GAZE LINE locking Ena's eyes to Mizuki's eyes across the seam!
    const gazeY = 415;
    const gazeP = easeOut3(clamp01((local - 0.15) / 0.55));
    drawBastingStitch(ctx, 510, gazeY, 510 + (1400 - 510) * gazeP, gazeY, 1, PALETTE.CARMINE);
    if (gazeP > 0.45) {
      const mx = w * 0.54 - (w * 0.10) * (gazeY / h);
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(mx, gazeY - 18); ctx.lineTo(mx + 18, gazeY);
      ctx.lineTo(mx, gazeY + 18); ctx.lineTo(mx - 18, gazeY);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Ultra-readable, high-contrast Editorial Typography!
    if (closeJaws < 0.6) {
      drawPopLine(ctx, "深まる多分もっと", t, 21.07, 460, 108, {
        font: "700 60px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.04,
        accentBar: { bg: "rgba(18, 17, 26, 0.92)", accent: PALETTE.NIIGO_ENA, padX: 38, padY: 16 },
      });

      if (t >= 22.51) {
        // Bold full-width Midnight editorial ribbon across lower third -> 100% contrast!
        const ribH = 164 * f2f;
        const ribY = h - 196 - ribH / 2;
        ctx.save();
        ctx.fillStyle = "rgba(18, 17, 26, 0.94)";
        ctx.fillRect(0, ribY, w, ribH);
        ctx.fillStyle = PALETTE.BRASS;
        ctx.fillRect(0, ribY, w, 4);
        ctx.fillRect(0, ribY + ribH - 4, w, 4);

        // Tilted Carmine diamond badge 「TO」 right on the center intersection!
        ctx.save();
        ctx.translate(w * 0.50, h - 196);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = PALETTE.CARMINE;
        ctx.fillRect(-52 * f2f, -52 * f2f, 104 * f2f, 104 * f2f);
        ctx.strokeStyle = PALETTE.VELLUM;
        ctx.lineWidth = 3;
        ctx.strokeRect(-52 * f2f, -52 * f2f, 104 * f2f, 104 * f2f);
        ctx.restore();

        ctx.fillStyle = PALETTE.VELLUM;
        ctx.font = "900 42px 'EditorialBlack', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("TO", w * 0.50, h - 194);
        ctx.restore();

        drawSlamWord(ctx, "FACE", t, 22.51, w * 0.28, h - 192, {
          font: "900 132px 'EditorialBlack', sans-serif",
          color: PALETTE.NIIGO_ENA,
          scaleFrom: 1.42,
        });
        drawSlamWord(ctx, "FACE", t, 22.72, w * 0.72, h - 192, {
          font: "900 132px 'EditorialBlack', sans-serif",
          color: PALETTE.NIIGO_MIZUKI,
          scaleFrom: 1.42,
        });
      }
    }

    // Crisp horizontal Midnight shutter jaws closing to V1B-3's exact eye-slit height (275px)
    if (closeJaws > 0) {
      const jawH = closeJaws * ((h - 275) * 0.5);
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, jawH);
      ctx.fillRect(0, h - jawH, w, jawH);
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, jawH); ctx.lineTo(w, jawH);
      ctx.moveTo(0, h - jawH); ctx.lineTo(w, h - jawH);
      ctx.stroke();
    }
    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === V1B-3 (25.23–27.18s): HORIZONTAL EYE-SLIT -> VERTICAL STITCH SHIFTS TO x=1080 WALL! ===
  if (t < 27.18) {
    const local = t - 25.23;
    const slitOpen = easeOut3(clamp01(local / 0.22));
    // Right before V1B-4 (26.82–27.18s), the vertical center stitch slides right to x=1080!
    const seamShift = t >= 26.82 ? easeOut3((t - 26.82) / 0.36) : 0;
    const seamX = w * 0.50 + seamShift * (1080 - w * 0.50);

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    const sh = 275 * slitOpen;
    const sy = h * 0.50 - sh / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, sy, w, sh);
    ctx.clip();
    drawCover(ctx, A.k02_macro_eye, 0, 0, w, h, 1.06 + seamShift * 0.06);
    ctx.restore();

    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, sy); ctx.lineTo(w, sy);
    ctx.moveTo(0, sy + sh); ctx.lineTo(w, sy + sh);
    ctx.stroke();

    // Vertical Carmine stitch slicing cleanly down the pupil -> slides to x=1080 to become V1B-4's wall!
    drawBastingStitch(ctx, seamX, 0, seamX, h, easeOut3(local / 0.45), PALETTE.CARMINE);

    drawSlamWord(ctx, "ねぇ", t, 25.23, w * 0.28, sy - 78, {
      font: "700 96px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      scaleFrom: 1.34,
    });
    if (t >= 25.75) {
      drawPopLine(ctx, "いつだって", t, 25.75, w * 0.72, sy + sh + 78, {
        font: "700 82px 'EditorialSerif', serif",
        color: PALETTE.CARMINE,
        stagger: 0.05,
      });
    }
    drawPrintGrain(ctx, w, h, 0.04);
    return;
  }

  // === V1B-4 (27.18–30.41s): MINORITY SYMBOLISM + SUBTLE SECRET HINT (飛び越えられないマイノリティ) ===
  if (t < 30.41) {
    const seamX = 1080;
    const local = t - 27.18;
    const cleaveP = t >= 28.45 ? easeOut3((t - 28.45) / 0.24) : 0;

    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);

    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.78, h * 0.50, 1140, 0.24);
    }

    // Mizuki reaching forward with crimson thread on her wrist (scaled to match V1B-5 head scale!)
    drawSprite(ctx, A.mizuki_v1b_reach_forward || A.mizuki_pin_hesitate, w * 0.78, h + 185, 1240, 1.0);

    // 3 heavy architectural barrier slabs slamming down from top on 3 half-beats!
    const slabs = [
      { x: 0,   sw: 360, tIn: 27.18, col: PALETTE.MIDNIGHT },
      { x: 360, sw: 360, tIn: 27.53, col: "#1B2848" },
      { x: 720, sw: 360, tIn: 27.88, col: PALETTE.MIDNIGHT },
    ];
    for (const s of slabs) {
      if (t < s.tIn) continue;
      const p = easeOut3((t - s.tIn) / 0.20);
      const sy = -h + p * h;
      ctx.fillStyle = s.col;
      ctx.fillRect(s.x, sy, s.sw, h);
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 3;
      ctx.strokeRect(s.x, sy, s.sw, h);

      ctx.beginPath();
      for (let ry = sy + 32; ry < sy + h; ry += 32) {
        ctx.moveTo(s.x + s.sw - (ry % 128 === 0 ? 28 : 14), ry);
        ctx.lineTo(s.x + s.sw, ry);
      }
      ctx.stroke();
    }

    // MINORITY SYMBOLISM (Upper-left slabs): 21 identical conforming grey-cobalt pattern dots (Majority)
    // vs. ONE isolated Carmine stitched circle on Mizuki's sunlit side of the x=1080 barrier!
    const gridP = easeOut3(clamp01((local - 0.55) / 0.45));
    if (gridP > 0) {
      ctx.save();
      ctx.globalAlpha = gridP * 0.55;
      ctx.strokeStyle = PALETTE.VELLUM;
      ctx.lineWidth = 2;
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 7; col++) {
          const dx = 112 + col * 132;
          const dy = 92 + row * 54;
          ctx.beginPath();
          ctx.arc(dx, dy, 13, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      // Single isolated Carmine stitched mark across the barrier on the sunlit side!
      ctx.globalAlpha = gridP;
      ctx.fillStyle = PALETTE.CARMINE;
      ctx.beginPath();
      ctx.arc(seamX + 68, 146, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(seamX + 68, 146, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // SUBTLE SECRET HINT — Sewn-In Atelier Pattern Classification Spec (echoing K12's GARMENT ID LABEL!)
    if (t >= 28.15) {
      const sp = easeOut3(clamp01((t - 28.15) / 0.28));
      ctx.save();
      ctx.globalAlpha = sp;
      ctx.translate(76, h - 242);
      ctx.fillStyle = "#0E0D15";
      ctx.fillRect(0, 0, 560, 178);
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(8, 8, 544, 162);

      ctx.fillStyle = PALETTE.BRASS;
      ctx.font = "700 17px 'EditorialBlack', monospace";
      ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.fillText("PATTERN SPEC // NO. 04", 24, 22);

      // Standard binary uniform pattern boxes [ A ] [ B ] — NEITHER checked, subtle Carmine [ ? ] off-grid!
      ctx.fillStyle = "rgba(244, 239, 230, 0.58)";
      ctx.font = "700 25px 'EditorialBlack', monospace";
      ctx.fillText("CLASS:  [  A  ]   [  B  ]", 24, 56);
      ctx.fillStyle = PALETTE.CARMINE;
      ctx.fillText("[  ?  ]", 418, 56);

      // Subtle dashed stitch line + quiet hint of the concealed fold!
      ctx.strokeStyle = PALETTE.CARMINE;
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(24, 98); ctx.lineTo(528, 98);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = PALETTE.VELLUM;
      ctx.font = "700 24px 'EditorialBlack', monospace";
      ctx.fillText("NOTE :  FOLD CONCEALED UNDER SEAM", 24, 118);
      ctx.restore();
    }

    // Subtle folded-back dark corner peeking just past the x=1080 seam, pinned shut by a tiny brass dot!
    if (t >= 28.45) {
      const fP = easeOut3(clamp01((t - 28.45) / 0.35));
      ctx.save();
      ctx.fillStyle = "#1B2848";
      ctx.beginPath();
      ctx.moveTo(seamX, 760);
      ctx.lineTo(seamX + 44 * fP, 835);
      ctx.lineTo(seamX, 910);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Tiny brass pin head holding the concealed fold shut
      ctx.fillStyle = PALETTE.BRASS;
      ctx.beginPath();
      ctx.arc(seamX + 18 * fP, 835, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    drawPopLine(ctx, "飛び越えられない", t, 27.18, 540, 340, {
      font: "700 66px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.04,
    });

    // REWIND-WORTHY TYPOGRAPHY TURN:
    // 「マイノリティ」 straddles the x=1080 seam-allowance wall and is PHYSICALLY CLEAVED & SHIFTED!
    if (t >= 28.45) {
      const wordX = seamX - 95;
      const wordY = 560;
      const fontStr = "900 158px 'EditorialBlack', sans-serif";
      const shiftY = cleaveP * 34;

      // Left clipped half (on Midnight slabs -> Vellum text, drops +34px!)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, seamX, h);
      ctx.clip();
      ctx.font = fontStr;
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("マイノリティ", wordX, wordY + shiftY);
      ctx.restore();

      // Right clipped half (on sunlit Vellum -> Carmine text, lifts -22px!)
      ctx.save();
      ctx.beginPath();
      ctx.rect(seamX, 0, w - seamX, h);
      ctx.clip();
      ctx.font = fontStr;
      ctx.fillStyle = PALETTE.CARMINE;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("マイノリティ", wordX, wordY - shiftY * 0.65);
      ctx.restore();
    }

    // Heavy dashed Carmine seam-allowance wall at x = 1080 slicing straight through the word!
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 6;
    ctx.setLineDash([24, 14]);
    ctx.beginPath();
    ctx.moveTo(seamX, 0); ctx.lineTo(seamX, h);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === V1B-5 (30.41–34.24s): CLOSING MIDNIGHT DEAD-END WALLS (進めない行き止まりでも) ===
  if (t < 34.24) {
    const local = t - 30.41;
    const squeeze = easeOut3(clamp01(local / 3.4));
    const wallW = 260 + squeeze * 320; // narrows doorway from 1400px -> 760px!

    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);

    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1140, 0.24);
    }

    // Mizuki centered inside the narrowing dead-end doorway
    drawSprite(ctx, A.mizuki_pin_hesitate, w * 0.50, h + 18, 980, 1.0);

    // Twin Midnight architectural ruler walls closing inward from left & right
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, wallW, h);
    ctx.fillRect(w - wallW, 0, wallW, h);

    ctx.fillStyle = PALETTE.BRASS;
    ctx.fillRect(wallW - 6, 0, 6, h);
    ctx.fillRect(w - wallW, 0, 6, h);

    // Ruler ticks on the closing walls echoing V1B-4!
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let ry = 32; ry < h; ry += 32) {
      const len = ry % 128 === 0 ? 24 : 12;
      ctx.moveTo(wallW - 6 - len, ry); ctx.lineTo(wallW - 6, ry);
      ctx.moveTo(w - wallW + 6, ry);   ctx.lineTo(w - wallW + 6 + len, ry);
    }
    ctx.stroke();

    // Horizontal Carmine thread reaching across the closing doorway at y = 0.50h
    if (t >= 32.80) {
      drawBastingStitch(ctx, wallW, h * 0.50, w - wallW, h * 0.50, easeOut3((t - 32.80) / 1.4), PALETTE.CARMINE);
    }

    drawPopLine(ctx, "進めない行き止まりでも", t, 30.41, w * 0.50, 118, {
      font: "700 62px 'EditorialSerif', serif",
      color: PALETTE.MIDNIGHT,
      stagger: 0.045,
    });
    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === V1B-6 (34.24–35.75s): 繋いでたいから -> MOTIVATED CLASP PUSH-IN TO CHORUS 1 M1! ===
  {
    const push = easeOut3((t - 34.24) / 1.51);
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    const sc = 1 + push * 0.95;
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(sc, sc);
    ctx.translate(-w * 0.5, -h * 0.5);

    drawSprite(ctx, A.mizuki_pin_hesitate, w * 0.50, h + 18, 980, 1.0);
    drawBastingStitch(ctx, 180, h * 0.50, w - 180, h * 0.50, 1, PALETTE.CARMINE);
    ctx.restore();

    const vg = ctx.createRadialGradient(w * 0.5, h * 0.5, 220 * (1 - push * 0.35), w * 0.5, h * 0.5, w * 0.65);
    vg.addColorStop(0, `rgba(18, 17, 26, ${push * 0.50})`);
    vg.addColorStop(1, `rgba(18, 17, 26, ${0.42 + push * 0.56})`);
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);

    drawPopLine(ctx, "繋いでたいから", t, 34.24, w / 2, h - 100, {
      font: "700 52px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.04,
    });
    drawPrintGrain(ctx, w, h, 0.04);
  }
}

// ---------------------------------------------------------------------
// Chorus 1 Tag (1:01.50–1:04.75): REWIND-WORTHY 「居 → 痛」 RADICAL-SLASH MUTATION!
//   - 61.50–62.82: Massive centered 「居たい」 on crisp Vellum.
//   - 62.82 (痛い): Razor Carmine needle-thread slashes diagonally across 「居」 ->
//                   1-frame Carmine impact inversion -> Midnight ground -> 「居」 drops away
//                   and 「痛」 slams into the EXACT same pixel slot while 「たい」 NEVER MOVES!
//   - 63.45–64.75 (のどっちだ): Stitched box flickers 「居 ↔ 痛」 on 8th-notes, then collapses
//                   into a horizontal razor slit that opens directly into Verse 2A!
// ---------------------------------------------------------------------
export function drawChorus1Tag(ctx, t, w = 1920, h = 1080) {
  const isItai = t >= 62.82;
  const flash = t >= 62.82 && t < 62.90;
  const closeOut = t >= 64.42 ? easeOut3((t - 64.42) / 0.33) : 0;

  // Full-canvas polarity flip on 62.82s!
  ctx.fillStyle = flash ? PALETTE.CARMINE : (isItai ? PALETTE.MIDNIGHT : PALETTE.VELLUM);
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural drafting baseline
  ctx.save();
  ctx.strokeStyle = isItai ? "rgba(198, 163, 92, 0.25)" : "rgba(44, 76, 138, 0.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(140, h * 0.50); ctx.lineTo(w - 140, h * 0.50);
  ctx.stroke();
  ctx.restore();

  const cy = h * 0.47;
  const kanjiX = w * 0.50 - 210;
  const taiX = w * 0.50 + 135;
  const fontMain = "900 220px 'EditorialSerif', serif";

  if (t >= 62.12) {
    // 「たい」 stays PIXEL-LOCKED across both 居たい and 痛い!
    ctx.save();
    ctx.font = fontMain;
    ctx.fillStyle = flash ? PALETTE.MIDNIGHT : (isItai ? PALETTE.VELLUM : PALETTE.MIDNIGHT);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("たい", taiX, cy);
    ctx.restore();

    if (!isItai) {
      // 「居」 slams in on 62.12s
      drawSlamWord(ctx, "居", t, 62.12, kanjiX, cy, {
        font: fontMain,
        color: PALETTE.MIDNIGHT,
        scaleFrom: 1.38,
        dur: 0.14,
      });
      // Horizontal Carmine stitch underlines 居たい right before the slash
      drawBastingStitch(ctx, kanjiX - 140, cy + 148, taiX + 220, cy + 148, easeOut3((t - 62.12) / 0.45), PALETTE.CARMINE);
    } else {
      // 62.82s: 「居」 falls away sliced in half, 「痛」 slams into its exact slot!
      const dropP = easeOut3(clamp01((t - 62.82) / 0.35));
      if (dropP < 0.98) {
        ctx.save();
        ctx.globalAlpha = 1 - dropP;
        ctx.translate(kanjiX - dropP * 60, cy + dropP * 220);
        ctx.rotate(-dropP * 0.32);
        ctx.font = fontMain;
        ctx.fillStyle = PALETTE.VELLUM;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("居", 0, 0);
        ctx.restore();
      }

      // On 「のどっちだ」 (63.45s+), flicker 居 <-> 痛 on 8th-notes inside a stitched tailor's box!
      const flicker = t >= 63.45 && Math.floor((t - 63.45) / 0.175) % 2 === 1;
      const activeKanji = flicker ? "居" : "痛";
      const activeCol = flash ? PALETTE.VELLUM : (flicker ? PALETTE.VELLUM : PALETTE.CARMINE);

      if (t >= 63.45) {
        ctx.save();
        ctx.strokeStyle = PALETTE.BRASS;
        ctx.lineWidth = 3;
        ctx.setLineDash([12, 8]);
        ctx.strokeRect(kanjiX - 135, cy - 135, 270, 270);
        ctx.setLineDash([]);
        ctx.restore();
      }

      drawSlamWord(ctx, activeKanji, t, 62.82, kanjiX, cy, {
        font: fontMain,
        color: activeCol,
        scaleFrom: 1.44,
        dur: 0.14,
      });

      // Diagonal Carmine needle-slash scar across the kanji slot
      const slashP = easeOut3(clamp01((t - 62.82) / 0.18));
      ctx.save();
      ctx.strokeStyle = PALETTE.CARMINE;
      ctx.lineWidth = 6 * (1 - dropP * 0.5);
      ctx.beginPath();
      ctx.moveTo(kanjiX - 190, cy - 170);
      ctx.lineTo(kanjiX - 190 + 380 * slashP, cy - 170 + 340 * slashP);
      ctx.stroke();
      ctx.restore();
    }
  }

  if (t >= 63.45) {
    drawPopLine(ctx, "のどっちだ", t, 63.45, w / 2, h - 188, {
      font: "700 54px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.045,
    });
  }

  // Causal handoff at 64.42–64.75s: Midnight letterbox jaws close down to exact Verse 2A slit height!
  if (closeOut > 0) {
    const jawH = closeOut * (h * 0.50);
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, jawH);
    ctx.fillRect(0, h - jawH, w, jawH);
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, jawH); ctx.lineTo(w, jawH);
    ctx.moveTo(0, h - jawH); ctx.lineTo(w, h - jawH);
    ctx.stroke();
  }
}

// ---------------------------------------------------------------------
// Verse 2 (1:04.75–1:22.75): GOES HARD!
//   V2A (64.75–68.23): Stark Midnight viewfinder slit yanking closer on beat (手探り 手繰り寄せても)
//   V2B (68.23–72.22): Diagonal split-screen + exploding cat's-cradle thread web (繰り返し 絡まるの気持ちの糸)
//   V2C (72.22–74.27): Stark Vellum inversion drop + vertical seam (ねぇ いつだって)
//   V2D (74.27–81.10): Lagtrain-style kinetic night train + stretching DISTANCE tape + shutter cuts
//   V2E (81.10–82.75): Carmine thread hooks bottom-right corner -> causal handoff into Chorus 2's snag!
// ---------------------------------------------------------------------
export function drawVerse2(ctx, t, w = 1920, h = 1080, A = {}) {
  // === V2A (64.75–68.23s): VIEWFINDER SLIT THREAD PULL ===
  if (t < 68.23) {
    const local = t - 64.75;
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Beat-stepped yank closer on every strong vocal/kick pulse!
    const pulls = [65.39, 66.10, 66.80, 67.50];
    let pullStep = 0;
    let jerk = 0;
    for (const pt of pulls) {
      if (t >= pt) {
        pullStep += 1;
        jerk = Math.max(jerk, beatImpulse(t, pt, 0.18));
      }
    }

    const slitOpen = easeOut3(local / 0.28);
    const slitH = (360 + pullStep * 42 + jerk * 36) * slitOpen;
    const slitY = h * 0.50 - slitH / 2;

    // Clipped panoramic viewfinder slit showing hands pulling the thread
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, slitY, w, slitH);
    ctx.clip();

    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, slitY, w, slitH);

    // Subtle cobalt pattern blueprint rushing left with each pull
    if (A.pat_mizuki_cobalt) {
      const ox = -pullStep * 65 - jerk * 25;
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50 + ox, h * 0.50, 1200, 0.26);
    }

    const zoom = 1.0 + pullStep * 0.08 + jerk * 0.05;
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(zoom, zoom);
    ctx.translate(-w * 0.5, -h * 0.5);
    drawSprite(ctx, A.k04_macro_fold_hands, w * 0.5, h + 30, 960, 0.98);
    ctx.restore();

    // Razor-taut horizontal Carmine thread snapping through the exact center of the slit
    ctx.strokeStyle = PALETTE.CARMINE;
    ctx.lineWidth = 5 + jerk * 4;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.50);
    ctx.lineTo(w, h * 0.50);
    ctx.stroke();
    ctx.restore();

    // Brass sewing-tape ruler ticks framing top & bottom of the slit!
    const tapeShift = local * 180 + pullStep * 90;
    ctx.save();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, slitY); ctx.lineTo(w, slitY);
    ctx.moveTo(0, slitY + slitH); ctx.lineTo(w, slitY + slitH);
    ctx.stroke();

    for (let x = -(tapeShift % 32); x < w; x += 32) {
      const major = Math.abs(Math.round((x + tapeShift) / 32)) % 5 === 0;
      const th = major ? 18 : 9;
      ctx.beginPath();
      ctx.moveTo(x, slitY - th); ctx.lineTo(x, slitY);
      ctx.moveTo(x, slitY + slitH); ctx.lineTo(x, slitY + slitH + th);
      ctx.stroke();
    }
    ctx.restore();

    // Kinetic pop lyrics in the Midnight letterbox margins!
    if (t >= 65.39) {
      drawSlamWord(ctx, "手探り", t, 65.39, 290, slitY - 72, {
        font: "900 84px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        scaleFrom: 1.38,
        dur: 0.16,
      });
    }
    if (t >= 66.25) {
      drawPopLine(ctx, "手繰り寄せても", t, 66.25, w - 420, slitY + slitH + 74, {
        font: "700 66px 'EditorialSerif', serif",
        color: PALETTE.CARMINE,
        stagger: 0.045,
        risePx: 24,
      });
    }
    drawPrintGrain(ctx, w, h, 0.04);
    return;
  }

  // === V2B (68.23–72.22s): DIAGONAL SPLIT + EXPLODING CAT'S-CRADLE THREAD WEB ===
  if (t < 72.22) {
    const local = t - 68.23;
    const hit = beatImpulse(t, 68.23, 0.22) + beatImpulse(t, 69.40, 0.22) + beatImpulse(t, 70.55, 0.22);

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Left diagonal slice: Macro eye reflecting threads (p1_k09_eye_threads)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(w * 0.56, 0);
    ctx.lineTo(w * 0.44, h); ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();
    drawCover(ctx, A.p1_k09_eye_threads, 0, 0, w * 0.62, h, 1.06 + hit * 0.05);
    ctx.fillStyle = "rgba(18, 17, 26, 0.34)";
    ctx.fillRect(0, 0, w * 0.62, h);
    ctx.restore();

    // Right diagonal slice: Vellum ground + Cobalt pattern + hands tangled in thread
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(w * 0.56, 0); ctx.lineTo(w, 0);
    ctx.lineTo(w, h); ctx.lineTo(w * 0.44, h);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(w * 0.40, 0, w * 0.60, h);
    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.74, h * 0.50, 1140, 0.22);
    }
    drawSprite(ctx, A.k04_macro_fold_hands, w * 0.74, h + 10, 920, 0.96);
    ctx.restore();

    // Razor diagonal divider
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(w * 0.56, 0); ctx.lineTo(w * 0.44, h);
    ctx.stroke();

    // Escalating cat's-cradle web of taut threads snapping across on every 1/2 beat!
    const webLines = [
      [0, 180, w, 620, PALETTE.CARMINE, 0.00],
      [w, 120, 0, 790, PALETTE.CARMINE, 0.25],
      [220, 0, w - 180, h, PALETTE.BRASS, 0.50],
      [0, 520, w, 310, PALETTE.CARMINE, 0.80],
      [w - 260, 0, 180, h, PALETTE.COBALT, 1.10],
      [0, 880, w, 190, PALETTE.CARMINE, 1.45],
      [620, 0, 1340, h, PALETTE.BRASS, 1.80],
      [0, 320, w, 920, PALETTE.CARMINE, 2.15],
      [1480, 0, 420, h, PALETTE.CARMINE, 2.50],
      [0, 680, w, 480, PALETTE.COBALT, 2.85],
    ];
    ctx.save();
    for (const [x1, y1, x2, y2, col, dt] of webLines) {
      if (local < dt) continue;
      const p = easeOut3((local - dt) / 0.16);
      const ex = x1 + (x2 - x1) * p;
      const ey = y1 + (y2 - y1) * p;
      ctx.strokeStyle = col;
      ctx.lineWidth = col === PALETTE.CARMINE ? 4.5 : 2.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1); ctx.lineTo(ex, ey);
      ctx.stroke();
      // Small brass pin dot at landing point
      ctx.fillStyle = PALETTE.BRASS;
      ctx.beginPath();
      ctx.arc(x1 + (x2 - x1) * 0.5, y1 + (y2 - y1) * 0.5, 4 * p, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Giant staggered kinetic typography tangled inside the web!
    if (t >= 68.23) {
      drawSlamWord(ctx, "繰り返し", t, 68.23, 350, 190, {
        font: "900 92px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.CARMINE,
        scaleFrom: 1.42,
      });
    }
    if (t >= 69.35) {
      drawSlamWord(ctx, "絡まる", t, 69.35, w * 0.52, h * 0.50, {
        font: "900 156px 'EditorialBlack', sans-serif",
        color: PALETTE.CARMINE,
        bg: "rgba(18, 17, 26, 0.90)",
        accent: PALETTE.BRASS,
        scaleFrom: 1.60,
        rotate: -0.04,
      });
    }
    if (t >= 70.45) {
      drawPopLine(ctx, "気持ちの糸", t, 70.45, w - 380, h - 160, {
        font: "700 72px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.05,
        accentBar: { bg: PALETTE.MIDNIGHT, accent: PALETTE.CARMINE, padX: 34, padY: 16 },
      });
    }
    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === V2C (72.22–74.27s): STARK VELLUM INVERSION DROP (ねぇ いつだって) ===
  if (t < 74.27) {
    const local = t - 72.22;
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);

    // Expanding vertical Midnight seam down the center that morphs into the train window bar
    const seamW = 4 + easeOut3(Math.max(0, (local - 1.35) / 0.70)) * w;
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(w * 0.5 - seamW / 2, 0, seamW, h);

    // Crisp vertical pop lyrics flanking the seam
    drawVerticalPop(ctx, "ねぇ", t, 72.22, w * 0.38, 300, 128, {
      font: "700 104px 'EditorialSerif', serif",
      color: PALETTE.MIDNIGHT,
      stagger: 0.08,
    });
    if (t >= 72.80) {
      drawVerticalPop(ctx, "いつだって", t, 72.80, w * 0.62, 200, 118, {
        font: "700 84px 'EditorialSerif', serif",
        color: PALETTE.CARMINE,
        stagger: 0.065,
      });
    }
    drawPrintGrain(ctx, w, h, 0.04);
    return;
  }

  // === V2D (74.27–81.10s): ENHANCED TWILIGHT COMMUTER TRAIN BOOTH & WINDOW REFLECTION ===
  if (t < 81.10) {
    const local = t - 74.27;
    const bp = beatPhase(t);
    const sway = Math.sin(local * 4.2) * 0.085 + Math.sin(bp * Math.PI * 2) * 0.025;

    // Reusable helper: distant twilight cityscape + glowing apartment windows + rushing poles
    const drawTwilightExterior = (rx, ry, rw, rh, speedMul = 1) => {
      const sky = ctx.createLinearGradient(0, ry, 0, ry + rh);
      sky.addColorStop(0, "#121B36");
      sky.addColorStop(0.52, "#28447C");
      sky.addColorStop(0.84, "#8E5E76");
      sky.addColorStop(1, "#DFA58B");
      ctx.fillStyle = sky;
      ctx.fillRect(rx, ry, rw, rh);

      // Slow parallax distant city skyline + warm amber window lights
      const cityScroll = (local * 140 * speedMul) % 640;
      const bldgs = [
        [0, 120, 74], [82, 185, 62], [152, 95, 86], [248, 220, 68],
        [326, 140, 92], [428, 175, 58], [496, 110, 76], [580, 155, 56],
      ];
      for (let tile = -640; tile < rw + 640; tile += 640) {
        for (const [bx, bh, bw] of bldgs) {
          const x = rx + tile + bx - cityScroll;
          const y = ry + rh - bh - 30;
          ctx.fillStyle = "rgba(18, 20, 38, 0.56)";
          ctx.fillRect(x, y, bw, bh + 40);
          // Warm glowing city window specks
          ctx.fillStyle = "rgba(255, 222, 168, 0.42)";
          for (let wy2 = y + 14; wy2 < ry + rh - 45; wy2 += 22) {
            for (let wx2 = x + 10; wx2 < x + bw - 14; wx2 += 18) {
              if (((bx + wy2 + wx2) % 3) !== 0) ctx.fillRect(wx2, wy2, 6, 8);
            }
          }
        }
      }

      // Overhead swaying catenary powerlines
      ctx.strokeStyle = "rgba(18, 17, 26, 0.52)";
      ctx.lineWidth = 2.2;
      for (const py of [ry + 68, ry + 92, ry + 118]) {
        ctx.beginPath();
        ctx.moveTo(rx, py);
        ctx.quadraticCurveTo(rx + rw * 0.5, py + 22 * Math.sin(local * 6.5 + py), rx + rw, py);
        ctx.stroke();
      }

      // Fast foreground utility poles & warm passing streetlight bokeh streaks
      const poleScroll = (local * 960 * speedMul) % 460;
      ctx.fillStyle = "rgba(14, 14, 24, 0.68)";
      for (let px = rx + rw + 120 - poleScroll; px > rx - 160; px -= 460) {
        ctx.fillRect(px, ry, 20, rh);
        ctx.fillRect(px - 34, ry + 62, 88, 9);
      }
      const lightScroll = (local * 1500 * speedMul) % 740;
      for (let lx = rx + rw + 160 - lightScroll; lx > rx - 220; lx -= 740) {
        const lg = ctx.createLinearGradient(lx, 0, lx + 210, 0);
        lg.addColorStop(0, "rgba(255, 224, 176, 0)");
        lg.addColorStop(0.5, "rgba(255, 224, 176, 0.24)");
        lg.addColorStop(1, "rgba(255, 224, 176, 0)");
        ctx.fillStyle = lg;
        ctx.fillRect(lx, ry + rh * 0.60, 210, 14);
      }
    };

    // Helper: Japanese commuter train hanging hand-strap (つり革) gently swaying on beat!
    const drawHandStrap = (hx, hy, ang, scale = 1) => {
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(ang);
      ctx.scale(scale, scale);
      // Strap belt
      ctx.fillStyle = "#1B1B28";
      ctx.fillRect(-5, 0, 10, 68);
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-5, 0, 10, 68);
      // Triangular commuter handle ring
      ctx.strokeStyle = "#E8E2D5";
      ctx.lineWidth = 6;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(0, 66);
      ctx.lineTo(-28, 118);
      ctx.lineTo(28, 118);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    if (t < 77.39) {
      // 74.27–77.39: Wide panoramic night-train booth — 諦めたままのディスタンス
      const distP = easeOut3(local / 3.12);
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);

      // Panoramic train window band (y: 190..740)
      const wy = 190, wh = 550;
      ctx.save();
      ctx.beginPath();
      ctx.rect(72, wy, w - 144, wh);
      ctx.clip();

      drawTwilightExterior(72, wy, w - 144, wh, 1.0);

      // Subtle commuter train interior bench seatback along the bottom sill
      const benchY = wy + wh - 48;
      ctx.fillStyle = "#1D243B";
      ctx.fillRect(72, benchY, w - 144, 52);
      ctx.fillStyle = PALETTE.BRASS;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(72, benchY, w - 144, 3);
      ctx.globalAlpha = 1;

      // Overhead grab-bar rail + 6 gently swaying commuter hand-straps (つり革)
      ctx.fillStyle = "#2A3046";
      ctx.fillRect(72, wy + 24, w - 144, 8);
      for (let i = 0; i < 6; i++) {
        const hx = 220 + i * 295;
        drawHandStrap(hx, wy + 30, sway + Math.sin(local * 3.1 + i) * 0.03, 0.78);
      }

      // Left side: 3 expressive friends normalized to exact ~138px head scale inside the twilight train!
      drawSprite(ctx, A.kanade_reaching_soft || A.cast_kanade, 250, wy + wh + 60,  560, 0.92);
      drawSprite(ctx, A.mafuyu_gentle_side || A.cast_mafuyu,   485, wy + wh + 60,  570, 0.92);
      drawSprite(ctx, A.cast_ena,                              715, wy + wh + 295, 820, 0.95);

      // Right side: Mizuki seated wistfully at EXACT matching ~140px head scale (targetH=400, NOT 565!)
      const mizX = 1525;
      drawSprite(ctx, A.mizuki_v2_train_window || A.k07_editorial_profile, mizX, wy + wh + 8, 400, 1.0);

      // Physical brass tailor's measuring tape extending steadily across the gap from Ena to Mizuki!
      const gapL = 778;
      const gapR = gapL + (mizX - 135 - gapL) * distP;
      const tapeY = wy + wh * 0.56;
      ctx.fillStyle = PALETTE.BRASS;
      ctx.fillRect(gapL, tapeY - 14, gapR - gapL, 28);
      ctx.strokeStyle = PALETTE.MIDNIGHT;
      ctx.lineWidth = 2;
      ctx.strokeRect(gapL, tapeY - 14, gapR - gapL, 28);
      for (let tx = gapL + 12; tx < gapR - 8; tx += 18) {
        ctx.beginPath();
        ctx.moveTo(tx, tapeY - 14);
        ctx.lineTo(tx, tapeY - (tx % 36 === 0 ? 1 : 6));
        ctx.stroke();
      }
      // Crisp live centimeter distance readout riding above the brass tape!
      if (distP > 0.12) {
        const cm = (12 + distP * 168).toFixed(1);
        ctx.fillStyle = "rgba(18, 17, 26, 0.84)";
        ctx.fillRect((gapL + gapR) / 2 - 58, tapeY - 46, 116, 26);
        ctx.fillStyle = PALETTE.VELLUM;
        ctx.font = "700 17px 'EditorialBlack', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${cm} cm`, (gapL + gapR) / 2, tapeY - 33);
      }

      // Subtle diagonal glass reflection sheen across the train windows
      ctx.fillStyle = "rgba(244, 239, 230, 0.06)";
      ctx.beginPath();
      ctx.moveTo(w * 0.62, wy); ctx.lineTo(w * 0.72, wy);
      ctx.lineTo(w * 0.58, wy + wh); ctx.lineTo(w * 0.48, wy + wh);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Train window frame & 2 structural mullions dividing the car cleanly
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 4;
      ctx.strokeRect(72, wy, w - 144, wh);
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(w * 0.50 - 8, wy, 16, wh);
      ctx.strokeStyle = "rgba(198, 163, 92, 0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(w * 0.50 - 8, wy, 16, wh);

      // Kinetic lyrics: 「諦めたままの」 pops top-left, 「ディスタンス」 stretches wider on beat!
      drawPopLine(ctx, "諦めたままの", t, 74.27, 460, 108, {
        font: "700 56px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.045,
      });

      if (t >= 75.35) {
        const stretch = 14 + easeOut3((t - 75.35) / 1.8) * 58;
        drawPopLine(ctx, "ディスタンス", t, 75.35, w * 0.50, h - 155, {
          font: "900 94px 'EditorialBlack', sans-serif",
          color: PALETTE.CARMINE,
          stagger: 0.05,
          tracking: stretch,
          risePx: 22,
        });
      }
    } else {
      // 77.39–81.10: キリのない振りはしても — TWILIGHT TRAIN WINDOW TRUTH-REFLECTION!
      // Right side (interior): Mizuki holds her bright fake smile (「振り」= pretending).
      // Left side (dark train glass reflection): Her mirrored reflection shows her STRAINED -> BREAKING truth
      // with repeating ghost-echo trails (「キリのない」= endless pretending) as streetlights sweep past!
      const subLoc = t - 77.39;
      const enterP = easeOut3(clamp01(subLoc / 0.35));
      const breakShift = t >= 79.35 ? easeOut3(clamp01((t - 79.35) / 0.45)) : 0;

      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);

      const wy = 96, wh = 820;
      const splitX = w * 0.50;

      // === LEFT HALF (60..splitX): DARK TRAIN WINDOW GLASS REFLECTION (THE UNMASKED TRUTH!) ===
      ctx.save();
      ctx.beginPath();
      ctx.rect(60, wy, splitX - 60, wh);
      ctx.clip();

      drawTwilightExterior(60, wy, splitX - 60, wh, 1.15);

      // Deep cool glass-night tint so the window reads unmistakably as reflective dark glass
      ctx.fillStyle = "rgba(14, 22, 46, 0.48)";
      ctx.fillRect(60, wy, splitX - 60, wh);

      // Endless repeating ghost-echo trails of her strained reflection (「キリのない」) drifting leftward!
      const truthImg = t >= 79.50 ? A.s2_smile_breaking : A.s2_smile_strained;
      const refCx = splitX * 0.52 + 24;
      for (let e = 3; e >= 1; e--) {
        const echoOff = e * 46 + Math.sin(subLoc * 4.5) * 6;
        ctx.save();
        ctx.translate(refCx - echoOff, wy + wh + 14);
        ctx.scale(-1, 1);
        drawSprite(ctx, truthImg, 0, 0, 800, 0.12 * (4 - e) * 0.45 * enterP);
        ctx.restore();
      }

      // Main mirrored reflection in the dark train glass (facing RIGHT toward her real self!)
      ctx.save();
      ctx.translate(refCx, wy + wh + 14);
      ctx.scale(-1, 1);
      drawSprite(ctx, truthImg, 0, 0, 800, 0.72 * enterP);
      ctx.restore();

      // Cool Cobalt glass-tint wash + passing diagonal specular glass glare streaks over the reflection!
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const glareShift = (subLoc * 420) % 900;
      ctx.fillStyle = "rgba(180, 210, 255, 0.10)";
      for (let gx = -300 + glareShift; gx < splitX + 300; gx += 450) {
        ctx.beginPath();
        ctx.moveTo(gx, wy); ctx.lineTo(gx + 95, wy);
        ctx.lineTo(gx - 120, wy + wh); ctx.lineTo(gx - 215, wy + wh);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Subtle passing Carmine tension flicker on the reflection when it shifts to breaking smile
      if (breakShift > 0.05) {
        ctx.fillStyle = `rgba(223, 46, 102, ${0.14 * breakShift})`;
        ctx.fillRect(60, wy, splitX - 60, wh);
      }
      ctx.restore();

      // === RIGHT HALF (splitX..w-60): WARM TRAIN INTERIOR (THE BRIGHT FAKE SMILE!) ===
      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, wy, w - 60 - splitX, wh);
      ctx.clip();

      // Warm commuter cabin interior panel glow behind Mizuki
      const cab = ctx.createLinearGradient(splitX, wy, w - 60, wy + wh);
      cab.addColorStop(0, "#242236");
      cab.addColorStop(0.55, "#2E2A42");
      cab.addColorStop(1, "#1D1B2C");
      ctx.fillStyle = cab;
      ctx.fillRect(splitX, wy, w - 60 - splitX, wh);

      // Subtle warm interior ceiling light pool & swaying hand-strap in upper-right
      const lamp = ctx.createRadialGradient(w * 0.75, wy + 80, 40, w * 0.75, wy + 220, 520);
      lamp.addColorStop(0, "rgba(255, 240, 214, 0.24)");
      lamp.addColorStop(1, "rgba(255, 240, 214, 0)");
      ctx.fillStyle = lamp;
      ctx.fillRect(splitX, wy, w - 60 - splitX, wh);

      ctx.fillStyle = "#2A3046";
      ctx.fillRect(splitX, wy + 28, w - 60 - splitX, 10);
      drawHandStrap(w - 210, wy + 34, sway * 1.05, 1.0);

      // Mizuki holding her BRIGHT FAKE SMILE on the interior side — contrasting sharply with her reflection!
      drawSprite(ctx, A.s2_smile_bright, w * 0.74, wy + wh + 14, 800, 0.99);
      ctx.restore();

      // Center Train Window Mullion + Brass Glass Edge dividing REALITY (right) vs REFLECTION (left)!
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(splitX - 10, wy, 20, wh);
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 4;
      ctx.strokeRect(60, wy, w - 120, wh);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(splitX - 10, wy); ctx.lineTo(splitX - 10, wy + wh);
      ctx.moveTo(splitX + 10, wy); ctx.lineTo(splitX + 10, wy + wh);
      ctx.stroke();

      // Crisp horizontal Carmine sightline connecting her fake smile's eyes to her reflection's eyes!
      const eyeY = wy + 332;
      drawBastingStitch(ctx, refCx + 95, eyeY, w * 0.74 - 95, eyeY, easeOut3(clamp01(subLoc / 0.6)), PALETTE.CARMINE);

      // Clean editorial bottom lyric strip (zero overlap on either face!)
      drawPopLine(ctx, "キリのない", t, 77.39, w * 0.34, h - 86, {
        font: "900 66px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.04,
      });
      if (t >= 78.75) {
        drawPopLine(ctx, "振りはしても", t, 78.75, w * 0.66, h - 86, {
          font: "700 66px 'EditorialSerif', serif",
          color: t >= 79.50 ? PALETTE.CARMINE : PALETTE.BRASS,
          stagger: 0.04,
        });
      }
    }
    drawPrintGrain(ctx, w, h, 0.045);
    return;
  }

  // === V2E (81.10–82.75s): 繋いでたいから — CONTINUOUS TRAIN WINDOW SNAG INTO CHORUS 2! ===
  {
    const local = t - 81.10;
    const p = easeOut3(clamp01(local / 1.65));

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Same dusk sky + vellum overlay so there is ZERO jarring jump from V2D!
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#182340");
    sky.addColorStop(0.65, "#2C4C8A");
    sky.addColorStop(1, "#D8A58E");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Vellum pattern sheet fades in smoothly to prepare Chorus 2 L1's exact Vellum corner!
    ctx.save();
    ctx.globalAlpha = 0.25 + p * 0.72;
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.fillRect(0, 0, w, h);
    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1220, 0.28 * p);
    }
    ctx.restore();

    // Carmine thread shoots straight to the bottom-right corner (w, h) and snags it!
    const tx = w * 0.14 + (w - w * 0.14) * Math.min(1, p * 1.45);
    const ty = h * 0.26 + (h - h * 0.26) * Math.min(1, p * 1.45);
    drawBastingStitch(ctx, w * 0.14, h * 0.26, tx, ty, 1, PALETTE.CARMINE);

    // Bottom-right corner lifts cleanly right before 82.75s so Chorus 2 L1 catches it seamlessly!
    const curl = Math.max(0, (p - 0.45) / 0.55) * 280;
    if (curl > 1) {
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.beginPath();
      ctx.moveTo(w, h); ctx.lineTo(w - curl, h); ctx.lineTo(w, h - curl); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#EAE1D3";
      ctx.beginPath();
      ctx.moveTo(w - curl, h);
      ctx.lineTo(w - curl * 0.88, h - curl * 0.88);
      ctx.lineTo(w, h - curl);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PALETTE.COBALT;
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Fast 0.025s stagger so every single character of 「繋いでたいから」 finishes well before 82.75s!
    drawPopLine(ctx, "繋いでたいから", t, 81.05, w * 0.44, h * 0.46, {
      font: "700 84px 'EditorialSerif', serif",
      color: PALETTE.MIDNIGHT,
      stagger: 0.025,
    });
    drawPrintGrain(ctx, w, h, 0.04);
  }
}

// ---------------------------------------------------------------------
// Bridge Pt 1 (1:48.50–1:56.00): MACRO SURGICAL SEAM-STITCH (Split-Word Pull!)
//   - Catches Chorus 2's vertical pivoted thread at x = w/2!
//   - Two opposing Vellum/Cobalt pattern sheets are pulled tighter on every heartbeat kick
//     while 「縫い合わせて」「編み合わせて」「繕ってさ 何が出来るだろう」 are split directly
//     across the open Midnight seam and physically stitched together!
//   - At 115.40–116.00s, the vertical seam glows red-hot -> Slice 2's shears enter on exact x=w/2!
// ---------------------------------------------------------------------
export function drawBridgePt1(ctx, t, w = 1920, h = 1080, A = {}) {
  const local = t - 108.50;
  const beats = [109.34, 110.25, 112.00, 113.41, 114.50, 115.40];
  let smoothPull = 0;
  for (const bt of beats) {
    if (t >= bt) {
      smoothPull += easeOut3(clamp01((t - bt) / 0.38));
    }
  }

  // Silky 60fps continuous gap closure (ZERO frozen/stepped lag!) + subtle camera push-in
  const halfGap = Math.max(8, 136 - smoothPull * 20 - clamp01(local / 7.5) * 10);
  const camZoom = 1.0 + clamp01(local / 7.5) * 0.055;

  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-w * 0.5, -h * 0.5);

  // Left pattern sheet (Cobalt blueprint)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w * 0.5 - halfGap, h);
  ctx.clip();
  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w * 0.5 - halfGap, h);
  if (A.pat_ena_cobalt) {
    drawBlueprint(ctx, A.pat_ena_cobalt, w * 0.25 - halfGap, h * 0.50, 1160, 0.28);
  }
  ctx.restore();

  // Right pattern sheet (Mizuki blueprint)
  ctx.save();
  ctx.beginPath();
  ctx.rect(w * 0.5 + halfGap, 0, w * 0.5 - halfGap, h);
  ctx.clip();
  ctx.fillStyle = "#F0E5E9";
  ctx.fillRect(w * 0.5 + halfGap, 0, w * 0.5 - halfGap, h);
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.75 + halfGap, h * 0.50, 1160, 0.28);
  }
  ctx.restore();

  // Crisp Brass seam-allowance borders flanking the open gap
  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w * 0.5 - halfGap, 0); ctx.lineTo(w * 0.5 - halfGap, h);
  ctx.moveTo(w * 0.5 + halfGap, 0); ctx.lineTo(w * 0.5 + halfGap, h);
  ctx.stroke();

  // Split-word typography printed DIRECTLY onto the two halves and pulled smoothly together!
  const drawSplitPhrase = (leftTxt, rightTxt, y, colL, colR, fontStr) => {
    ctx.save();
    ctx.font = fontStr;
    ctx.textBaseline = "middle";
    ctx.fillStyle = colL;
    ctx.textAlign = "right";
    ctx.fillText(leftTxt, w * 0.5 - halfGap - 22, y);
    ctx.fillStyle = colR;
    ctx.textAlign = "left";
    ctx.fillText(rightTxt, w * 0.5 + halfGap + 22, y);
    ctx.restore();
  };

  if (t >= 109.34 && t < 113.41) {
    drawSplitPhrase("縫い", "合わせて", h * 0.34, PALETTE.MIDNIGHT, PALETTE.COBALT, "900 124px 'EditorialSerif', serif");
    if (t >= 111.15) {
      drawSplitPhrase("編み", "合わせて", h * 0.64, PALETTE.COBALT, PALETTE.CARMINE, "900 124px 'EditorialSerif', serif");
    }
  } else if (t >= 113.41) {
    drawSplitPhrase("繕っ", "てさ", h * 0.34, PALETTE.MIDNIGHT, PALETTE.CARMINE, "900 132px 'EditorialSerif', serif");
    if (t >= 114.50) {
      drawSplitPhrase("何が出来る", "だろう", h * 0.64, PALETTE.MIDNIGHT, PALETTE.CARMINE, "700 94px 'EditorialSerif', serif");
    }
  }

  // Smoothly eased Carmine cross-stitches bridging the narrowing gap!
  ctx.save();
  ctx.strokeStyle = PALETTE.CARMINE;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  for (let i = 0; i < beats.length; i++) {
    if (t < beats[i]) continue;
    const sy = 150 + i * 155;
    const imp = easeOut3(clamp01((t - beats[i]) / 0.28));
    const span = halfGap + 56;
    ctx.beginPath();
    ctx.moveTo(w / 2 - span * imp, sy - 20);
    ctx.lineTo(w / 2 + span * imp, sy + 20);
    ctx.moveTo(w / 2 - span * imp, sy + 20);
    ctx.lineTo(w / 2 + span * imp, sy - 20);
    ctx.stroke();

    ctx.fillStyle = PALETTE.BRASS;
    ctx.beginPath();
    ctx.arc(w / 2 - span * imp, sy - 20, 5, 0, Math.PI * 2);
    ctx.arc(w / 2 + span * imp, sy + 20, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Center vertical tension thread glowing hot right before Slice 2's shears cut at 116.00s!
  const hot = t >= 115.40 ? easeOut3((t - 115.40) / 0.60) : 0;
  ctx.save();
  ctx.strokeStyle = hot > 0.3 ? PALETTE.CARMINE : "rgba(223, 46, 102, 0.55)";
  ctx.lineWidth = 3 + hot * 5;
  ctx.beginPath();
  ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
  drawPrintGrain(ctx, w, h, 0.045);
}

// ---------------------------------------------------------------------
// Instrumental Break (2:05.50–2:23.25): HIGH-DENSITY ATELIER MG SHOWSTOPPER!
//   Phase 1 (125.50–131.50s): Calibrated Brass Drafting Astrolabe + Scrolling Tailor-Tape Rails +
//                             171 BPM Stitch-Waveform + Zero-Z-Fighting 12-Card 2.5D Gallery Ring
//   Phase 2 (131.50–137.50s): 8 UNIQUE, NON-REPEATING 2-Beat Editorial Graphic Hits!
//   Phase 3 (137.50–143.25s): High-Speed 2.5D Dolly Through Gallery -> Chalk-Line Collapse into C-Section!
// ---------------------------------------------------------------------
function drawTailorTapeRails(ctx, t, w, h, alpha = 1) {
  const railH = 44;
  const shift = (t * 210) % 64;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#0D0C14";
  ctx.fillRect(0, 0, w, railH);
  ctx.fillRect(0, h - railH, w, railH);

  ctx.strokeStyle = PALETTE.BRASS;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, railH); ctx.lineTo(w, railH);
  ctx.moveTo(0, h - railH); ctx.lineTo(w, h - railH);
  ctx.stroke();

  // Scrolling brass ruler ticks + live 171 BPM Carmine stitch-waveform notches!
  const bp = beatPhase(t);
  const pulse = Math.pow(Math.sin(bp * Math.PI), 4);
  for (let x = -shift; x < w + 64; x += 32) {
    const idx = Math.round((x + shift) / 32);
    const major = Math.abs(idx) % 4 === 0;
    const th = major ? 20 : 10;
    ctx.strokeStyle = major ? PALETTE.BRASS : "rgba(198, 163, 92, 0.45)";
    ctx.beginPath();
    ctx.moveTo(x, railH - th); ctx.lineTo(x, railH);
    ctx.moveTo(x, h - railH);  ctx.lineTo(x, h - railH + th);
    ctx.stroke();

    // Subtle rhythmic stitch-meter bars along the top/bottom rails
    if (major) {
      const wave = (0.35 + 0.65 * Math.abs(Math.sin(idx * 0.7 + t * 8))) * (8 + pulse * 14);
      ctx.fillStyle = PALETTE.CARMINE;
      ctx.fillRect(x - 2, railH - wave - 4, 4, wave);
      ctx.fillRect(x - 2, h - railH + 4, 4, wave);
    }
  }

  // Editorial runway typography ticker gliding inside the top & bottom rails!
  const topTicker = "25:00 NIGHTCORD   //   IDSMILE   //   仮縫い BASTING STITCH   //   171 BPM   //   SECRET DISTANCE   //   ";
  const botTicker = "アイディスマイル   //   交わる線と線   //   重なる   //   隠れる   //   切り取る   //   繋がる   //   ";
  ctx.font = "700 15px 'EditorialBlack', monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const twTop = ctx.measureText(topTicker).width;
  const twBot = ctx.measureText(botTicker).width;
  const oxTop = -((t * 115) % twTop);
  const oxBot = ((t * 115) % twBot) - twBot;

  ctx.fillStyle = "rgba(244, 239, 230, 0.72)";
  for (let x = oxTop; x < w; x += twTop) {
    ctx.fillText(topTicker, x, railH * 0.42);
  }
  ctx.fillStyle = "rgba(198, 163, 92, 0.78)";
  for (let x = oxBot; x < w; x += twBot) {
    ctx.fillText(botTicker, x, h - railH * 0.42);
  }
  ctx.restore();
}

export function drawInstrumentalBreak(ctx, t, w = 1920, h = 1080, A = {}) {
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  // === PHASE 2 (131.50–137.50s): 8 UNIQUE, NON-REPEATING 2-BEAT EDITORIAL GRAPHIC HITS ===
  if (t >= 131.50 && t < 137.50) {
    const cutLen = 0.7017; // exact 2 beats at 171.01 BPM!
    const cutIdx = Math.min(7, Math.floor((t - 131.50) / cutLen));
    const cutLocal = (t - 131.50) - cutIdx * cutLen;
    const imp = easeOut3(clamp01(cutLocal / 0.18));

    if (cutIdx === 0) {
      // HIT 0: Illustrated Vintage Sewing Machine + Giant 「仮縫い」 Editorial Watermark + Bold Kinetic Stamp
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.fillStyle = "rgba(44, 76, 138, 0.12)";
      ctx.font = "900 420px 'EditorialSerif', serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("仮縫い", w / 2, h * 0.46);
      ctx.restore();
      if (A.fc_sewing_machine) {
        const mw = 980 * (0.93 + imp * 0.07);
        const mh = A.fc_sewing_machine.height * (mw / A.fc_sewing_machine.width);
        ctx.drawImage(A.fc_sewing_machine, (w - mw) / 2, (h - mh) / 2 + 20, mw, mh);
      }
      drawBastingStitch(ctx, 0, h * 0.74, w, h * 0.74, imp, PALETTE.CARMINE);
      drawSlamWord(ctx, "STITCH", t, 131.50, 290, 185, {
        font: "900 116px 'EditorialBlack', sans-serif",
        color: PALETTE.VELLUM,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.CARMINE,
        scaleFrom: 1.38,
        dur: 0.14,
      });
      drawPopLine(ctx, "01 // LOCKSTITCH", t, 131.58, w - 260, h - 135, {
        font: "700 32px 'EditorialBlack', monospace",
        color: PALETTE.MIDNIGHT,
        stagger: 0.015,
      });
    } else if (cutIdx === 1) {
      // HIT 1: Diagonal Cobalt/Vellum Blueprint Slash + Drafted French-Curve Arcs + Riding 「型紙 / PATTERN」
      ctx.fillStyle = PALETTE.COBALT;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.34, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(w * 0.66, h);
      ctx.closePath(); ctx.clip();
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.fillRect(0, 0, w, h);
      if (A.pat_mizuki_cobalt) {
        drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.72, h * 0.50, 1160, 0.45);
      }
      ctx.restore();
      // Drafted tailor's French-curve arcs on the Cobalt left half
      ctx.save();
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(220, h * 0.50, (140 + i * 95) * imp, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
      }
      ctx.restore();
      drawBastingStitch(ctx, w * 0.34, 0, w * 0.66, h, imp, PALETTE.CARMINE);
      // Giant vertical 「型紙」 + angled 「PATTERN」 riding the diagonal seam!
      drawVerticalPop(ctx, "型紙", t, 131.50 + cutLen, 210, 290, 215, {
        font: "900 180px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.06,
      });
      drawSlamWord(ctx, "PATTERN", t, 131.50 + cutLen + 0.08, w * 0.72, 185, {
        font: "900 104px 'EditorialBlack', sans-serif",
        color: PALETTE.MIDNIGHT,
        bg: PALETTE.VELLUM,
        accent: PALETTE.CARMINE,
        scaleFrom: 1.32,
        dur: 0.14,
      });
    } else if (cutIdx === 2) {
      // HIT 2: HIGH-FASHION 4-STRIP DIAGONAL NIIGO EDITORIAL SPREAD (ZERO boxy 2x2 pastel grid!)
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);

      const slant = 110;
      const stripW = w / 4;
      const strips = [
        { idx: 0, col: PALETTE.NIIGO_KANADE, bgTop: "#241624", bgBot: "#4A273E", img: A.kanade_reaching_soft || A.cast_kanade, pat: A.pat_kanade_cobalt, kanji: "奏",   en: "KANADE", th: 1020, by: h + 85,  dx: 12 },
        { idx: 1, col: PALETTE.NIIGO_MAFUYU, bgTop: "#181A33", bgBot: "#323562", img: A.mafuyu_gentle_side || A.cast_mafuyu,   pat: A.pat_mafuyu_cobalt, kanji: "真冬", en: "MAFUYU", th: 1030, by: h + 85,  dx: -8 },
        { idx: 2, col: PALETTE.NIIGO_ENA,    bgTop: "#241E1A", bgBot: "#4F4032", img: A.cast_ena,                              pat: A.pat_ena_cobalt,    kanji: "絵名", en: "ENA",    th: 1480, by: h + 610, dx: 0 },
        { idx: 3, col: PALETTE.NIIGO_MIZUKI, bgTop: "#2A1826", bgBot: "#5C2C49", img: A.mizuki_v1b_reach_forward || A.mizuki_v1a_smile, pat: A.pat_mizuki_cobalt, kanji: "瑞希", en: "MIZUKI", th: 1040, by: h + 85,  dx: -16 },
      ];

      for (const s of strips) {
        const x0 = s.idx * stripW;
        const x1 = x0 + stripW;
        const slideY = (1 - imp) * (s.idx % 2 === 0 ? -90 : 90);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x0 + (s.idx === 0 ? 0 : slant * 0.5), 0);
        ctx.lineTo(x1 + (s.idx === 3 ? 0 : slant * 0.5), 0);
        ctx.lineTo(x1 - (s.idx === 3 ? 0 : slant * 0.5), h);
        ctx.lineTo(x0 - (s.idx === 0 ? 0 : slant * 0.5), h);
        ctx.closePath();
        ctx.clip();

        // Rich dark atelier-to-Niigo editorial gradient backdrop
        const g = ctx.createLinearGradient(x0, 0, x1, h);
        g.addColorStop(0, s.bgTop);
        g.addColorStop(1, s.bgBot);
        ctx.fillStyle = g;
        ctx.fillRect(x0 - slant, 0, stripW + slant * 2, h);

        // Subtle unstretched garment blueprint watermark
        if (s.pat) {
          drawBlueprint(ctx, s.pat, x0 + stripW * 0.5, h * 0.50, 1080, 0.16);
        }

        // Giant vertical editorial Kanji watermark behind each portrait
        ctx.save();
        ctx.fillStyle = s.col;
        ctx.globalAlpha = 0.22;
        ctx.font = "900 220px 'EditorialSerif', serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const chars = [...s.kanji];
        chars.forEach((ch, ci) => {
          ctx.fillText(ch, x0 + stripW * 0.52, 230 + ci * 220 + slideY * 0.3);
        });
        ctx.restore();

        // Bold close-up editorial portrait with subtle drop shadow & unified warmth!
        ctx.save();
        ctx.shadowColor = "rgba(10, 9, 16, 0.55)";
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        drawSprite(ctx, s.img, x0 + stripW * 0.50 + s.dx, s.by + slideY, s.th * (0.96 + imp * 0.04), 0.98);
        ctx.restore();

        // Bottom vignette + sleek editorial member index & name
        const bv = ctx.createLinearGradient(0, h - 240, 0, h);
        bv.addColorStop(0, "rgba(18, 17, 26, 0)");
        bv.addColorStop(1, "rgba(18, 17, 26, 0.88)");
        ctx.fillStyle = bv;
        ctx.fillRect(x0 - slant, h - 240, stripW + slant * 2, 240);

        const lx = x0 + 46 - (s.idx === 0 ? 0 : 24);
        ctx.fillStyle = s.col;
        ctx.fillRect(lx, h - 132, 6, 60);
        ctx.fillStyle = PALETTE.VELLUM;
        ctx.font = "900 32px 'EditorialBlack', sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText(s.en, lx + 18, h - 132);
        ctx.fillStyle = s.col;
        ctx.font = "700 24px 'EditorialSerif', serif";
        ctx.fillText(`0${s.idx + 1} // ${s.kanji}`, lx + 18, h - 94);
        ctx.restore();

        // Razor Midnight + Brass diagonal divider between strips
        if (s.idx > 0) {
          ctx.save();
          ctx.strokeStyle = PALETTE.MIDNIGHT;
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.moveTo(x0 + slant * 0.5, 0); ctx.lineTo(x0 - slant * 0.5, h);
          ctx.stroke();
          ctx.strokeStyle = PALETTE.BRASS;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x0 + slant * 0.5, 0); ctx.lineTo(x0 - slant * 0.5, h);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Sleek high-fashion 「25:00 // NIGHTCORD」 brass-ruled top sash (unobstructed portraits!)
      ctx.save();
      ctx.fillStyle = "rgba(18, 17, 26, 0.86)";
      ctx.fillRect(w / 2 - 260, 62, 520, 68);
      ctx.fillStyle = PALETTE.BRASS;
      ctx.fillRect(w / 2 - 260, 62, 520, 3);
      ctx.fillRect(w / 2 - 260, 127, 520, 3);
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.font = "900 42px 'EditorialBlack', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("25:00  //  NIGHTCORD", w / 2, 97);
      ctx.restore();
    } else if (cutIdx === 3) {
      // HIT 3: Macro Eye + Calibrated Brass Viewfinder Iris + Radiating Carmine Thread Loom (clean, no text clutter!)
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);
      drawCover(ctx, A.p1_k09_eye_threads, 0, 0, w, h, 1.04 + imp * 0.12);
      ctx.save();
      ctx.strokeStyle = PALETTE.CARMINE;
      ctx.lineWidth = 3;
      for (let a = 0; a < 8; a++) {
        const ang = (a / 8) * Math.PI * 2 + 0.2;
        ctx.beginPath();
        ctx.moveTo(w / 2 + Math.cos(ang) * 230, h / 2 + Math.sin(ang) * 230);
        ctx.lineTo(w / 2 + Math.cos(ang) * 1100, h / 2 + Math.sin(ang) * 1100);
        ctx.stroke();
      }
      ctx.strokeStyle = PALETTE.BRASS;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 230 * (1.18 - imp * 0.18), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (cutIdx === 4) {
      // HIT 4: Illustrated Shears + Fanning Pattern Strips + Giant 「切り取る / CUT」 Editorial Impact!
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);
      const fanCols = [PALETTE.VELLUM, PALETTE.COBALT, PALETTE.CARMINE, PALETTE.VELLUM, PALETTE.BRASS];
      ctx.save();
      ctx.translate(w / 2, h * 0.88);
      for (let i = 0; i < 5; i++) {
        const ang = (-0.64 + i * 0.32) * imp;
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = fanCols[i];
        ctx.fillRect(-110, -820, 220, 820);
        ctx.strokeStyle = PALETTE.MIDNIGHT;
        ctx.lineWidth = 4;
        ctx.strokeRect(-110, -820, 220, 820);
        ctx.restore();
      }
      ctx.restore();
      if (A.outro_shears) {
        const sw = 880 * (0.92 + imp * 0.08);
        const sh = A.outro_shears.height * (sw / A.outro_shears.width);
        ctx.save();
        ctx.translate(w / 2, h * 0.52);
        ctx.rotate(-0.22 + imp * 0.14);
        ctx.drawImage(A.outro_shears, -sw / 2, -sh / 2, sw, sh);
        ctx.restore();
      }
      drawSlamWord(ctx, "切り取る", t, 131.50 + cutLen * 4, w * 0.22, 220, {
        font: "900 108px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.CARMINE,
        scaleFrom: 1.42,
        dur: 0.14,
      });
      drawSlamWord(ctx, "CUT // 05", t, 131.50 + cutLen * 4 + 0.06, w * 0.80, h - 180, {
        font: "900 72px 'EditorialBlack', sans-serif",
        color: PALETTE.CARMINE,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.BRASS,
        scaleFrom: 1.30,
        dur: 0.14,
      });
    } else if (cutIdx === 5) {
      // HIT 5: Kinetic Editorial Fashion-Spread Typography Waterfall (IDSMILE / アイディスマイル)
      ctx.fillStyle = PALETTE.CARMINE;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-0.14);
      const rows = [
        { txt: "IDSMILE   IDSMILE   IDSMILE", y: -320, dir: 1,  bg: PALETTE.MIDNIGHT, fg: PALETTE.VELLUM },
        { txt: "アイディスマイル   アイディスマイル", y: -110, dir: -1, bg: PALETTE.VELLUM,   fg: PALETTE.MIDNIGHT },
        { txt: "BASTING STITCH   SECRET DISTANCE", y: 100, dir: 1,  bg: PALETTE.MIDNIGHT, fg: PALETTE.BRASS },
        { txt: "アイディスマイル   アイディスマイル", y: 310, dir: -1, bg: PALETTE.COBALT,   fg: PALETTE.VELLUM },
      ];
      for (const r of rows) {
        ctx.fillStyle = r.bg;
        ctx.fillRect(-1300, r.y - 78, 2600, 156);
        ctx.fillStyle = r.fg;
        ctx.font = "900 96px 'EditorialBlack', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(r.txt, r.dir * (cutLocal * 360 - 120), r.y);
      }
      ctx.restore();
    } else if (cutIdx === 6) {
      // HIT 6: Macro Folding Hands + Symmetrical Pinching Brass Calipers + Clamped 「秘め事 / FOLD」!
      ctx.fillStyle = "#16203B";
      ctx.fillRect(0, 0, w, h);
      if (A.pat_ena_cobalt) {
        drawBlueprint(ctx, A.pat_ena_cobalt, w * 0.50, h * 0.50, 1160, 0.25);
      }
      drawSprite(ctx, A.k04_macro_fold_hands, w / 2, h + 30, 1020 * (0.94 + imp * 0.06), 0.96);
      const pinch = 180 + imp * 180;
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, pinch, h);
      ctx.fillRect(w - pinch, 0, pinch, h);
      ctx.fillStyle = PALETTE.BRASS;
      ctx.fillRect(pinch - 6, 0, 6, h);
      ctx.fillRect(w - pinch, 0, 6, h);
      // Bold vertical typography physically riding the inward-pinching caliper walls!
      drawVerticalPop(ctx, "秘め事", t, 131.50 + cutLen * 6, pinch * 0.50, 260, 175, {
        font: "900 124px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        stagger: 0.05,
      });
      drawVerticalPop(ctx, "仮縫い", t, 131.50 + cutLen * 6 + 0.06, w - pinch * 0.50, 260, 175, {
        font: "900 124px 'EditorialSerif', serif",
        color: PALETTE.CARMINE,
        stagger: 0.05,
      });
    } else {
      // HIT 7: Illustrated Hand + Brass Needle plunging diagonally + Massive 「繋ぐ / CONNECT」!
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.fillStyle = PALETTE.CARMINE;
      ctx.beginPath();
      ctx.moveTo(0, h); ctx.lineTo(w * 0.45, h); ctx.lineTo(w, 0); ctx.lineTo(w * 0.55, 0);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      drawBastingStitch(ctx, 0, h * 0.50, w, h * 0.50, imp, PALETTE.VELLUM);
      drawSlamWord(ctx, "繋ぐ", t, 131.50 + cutLen * 7, w * 0.26, h * 0.34, {
        font: "900 184px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        bg: PALETTE.MIDNIGHT,
        accent: PALETTE.BRASS,
        scaleFrom: 1.44,
        dur: 0.14,
      });
      drawSlamWord(ctx, "CONNECT", t, 131.50 + cutLen * 7 + 0.06, w * 0.32, h * 0.72, {
        font: "900 96px 'EditorialBlack', sans-serif",
        color: PALETTE.MIDNIGHT,
        bg: PALETTE.VELLUM,
        accent: PALETTE.CARMINE,
        scaleFrom: 1.32,
        dur: 0.14,
      });
      if (A.fc_hand_needle) {
        const hw = 920;
        const hh = A.fc_hand_needle.height * (hw / A.fc_hand_needle.width);
        const hx = w * 0.62 - imp * 160;
        ctx.drawImage(A.fc_hand_needle, hx, h * 0.50 - hh * 0.414, hw, hh);
      }
    }

    drawTailorTapeRails(ctx, t, w, h, 0.92);
    drawPrintGrain(ctx, w, h, 0.05);
    return;
  }

  // === PHASE 1 (125.50–131.50s) & PHASE 3 (137.50–143.25s): RICH ATELIER ASTROLABE + 2.5D GALLERY ===
  const local = t - 125.50;
  const dolly = t >= 137.50 ? easeOut3(clamp01((t - 137.50) / 5.75)) : 0;
  // Smooth gallery dissolve across 141.35 -> 142.75s so cards & hub never pop out suddenly!
  const galleryFade = t >= 141.35 ? 1 - easeOut3(clamp01((t - 141.35) / 1.40)) : 1;
  const bp = beatPhase(t);
  const pulse = Math.pow(Math.sin(bp * Math.PI), 4);
  const cam = new Camera25D(0, 0, -340 + dolly * 680, 920, w, h);

  // Subtle deep Cobalt radial atelier atmosphere
  const bg = ctx.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, w * 0.62);
  bg.addColorStop(0, `rgba(44, 76, 138, ${0.30 * galleryFade})`);
  bg.addColorStop(0.55, `rgba(24, 24, 42, ${0.65 * galleryFade})`);
  bg.addColorStop(1, "#12111A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Calibrated Brass Tailor's Astrolabe / Drafting Compass Arcs behind the 2.5D cards!
  if (galleryFade > 0.01) {
    ctx.save();
    ctx.globalAlpha = galleryFade;
    ctx.translate(w / 2, h / 2);
    ctx.strokeStyle = "rgba(198, 163, 92, 0.24)";
    ctx.lineWidth = 2;
    for (const [r, speed, dash] of [[310, 0.22, [18, 12]], [470, -0.15, [6, 10]], [640, 0.09, [32, 16]]]) {
      ctx.save();
      ctx.rotate(local * speed);
      ctx.setLineDash(dash);
      ctx.beginPath();
      ctx.arc(0, 0, r * (1 + dolly * 0.45 + pulse * 0.015), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.setLineDash([]);
    ctx.restore();

    drawPerspectiveGrid(ctx, cam, 480, -100, 2200, 220, 1500, 300, PALETTE.COBALT, 0.32 * (1 - dolly * 0.5) * galleryFade);

    // Center projected anchor for glowing basting threads linking orbiting cards to the Heart Pin!
    const hubProj = cam.project(0, 0, 760);

    const pats = [A.pat_kanade_cobalt, A.pat_mafuyu_cobalt, A.pat_ena_cobalt, A.pat_mizuki_cobalt];
    const threadCols = [PALETTE.NIIGO_KANADE, PALETTE.NIIGO_MAFUYU, PALETTE.NIIGO_ENA, PALETTE.NIIGO_MIZUKI];
    const cards = [];
    const total = 12;
    const radius = 760;
    for (let i = 0; i < total; i++) {
      const angle = (i / total) * Math.PI * 2 + local * 0.24 + dolly * 0.9;
      const wx = Math.cos(angle) * radius;
      const wz = 760 + Math.sin(angle) * radius * 0.65;
      const wy = Math.cos(angle * 2) * 38;

      // Smooth near-plane fade instead of abrupt clipping!
      const dz = wz - cam.z;
      if (dz < 60) continue;
      const nearFade = clamp01((dz - 60) / 300);
      const cardAlpha = nearFade * galleryFade;
      if (cardAlpha <= 0.01) continue;

      // Glowing basting thread linking every 3rd orbiting pattern card back to the Heart Pin hub!
      if (i % 3 === 0 && hubProj.visible) {
        const cp = cam.project(wx, wy, wz);
        if (cp.visible) {
          ctx.save();
          ctx.strokeStyle = threadCols[(i / 3) % 4];
          ctx.globalAlpha = 0.45 * cardAlpha;
          ctx.lineWidth = 2.2;
          ctx.setLineDash([12, 8]);
          ctx.beginPath();
          ctx.moveTo(hubProj.x, hubProj.y);
          ctx.lineTo(cp.x, cp.y);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }
      }

      const flipStart = 126.4 + (i % 6) * 0.85;
      const flipP = easeOut3(clamp01((t - flipStart) / 0.55));
      const rotY = flipP * Math.PI;

      cards.push({
        z: wz,
        draw: () => {
          ctx.save();
          ctx.globalAlpha = cardAlpha;
          drawTurningCard3D(ctx, cam, {
            x: wx, y: wy, z: wz,
            w: 205,
            h: 295,
            rotY,
            tiltZ: 0,
            frontColor: PALETTE.VELLUM,
            backColor: "#181B2C",
            frontBorder: PALETTE.COBALT,
            backBorder: PALETTE.CARMINE,
            frontImg: pats[i % 4],
            backImg: pats[(i + 2) % 4],
            frontAlpha: 0.96 * cardAlpha,
            thickness: 6,
          });
          ctx.restore();
        },
      });
    }

    // Center Hub at z=760: Illustrated Heart Pin (p0_heart_pin) inside a pulsing Brass Bezel!
    cards.push({
      z: 760,
      draw: () => {
        if (!hubProj.visible) return;
        const r = 155 * hubProj.scale * (1 + pulse * 0.04);
        ctx.save();
        ctx.globalAlpha = galleryFade;
        ctx.save();
        ctx.beginPath();
        ctx.arc(hubProj.x, hubProj.y, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = PALETTE.MIDNIGHT;
        ctx.fillRect(hubProj.x - r, hubProj.y - r, r * 2, r * 2);
        if (A.p0_heart_pin) {
          const sc = (r * 2.4) / Math.min(A.p0_heart_pin.width, A.p0_heart_pin.height);
          const dw = A.p0_heart_pin.width * sc;
          const dh = A.p0_heart_pin.height * sc;
          ctx.drawImage(A.p0_heart_pin, hubProj.x - dw / 2, hubProj.y - dh / 2, dw, dh);
        }
        ctx.restore();
        ctx.strokeStyle = PALETTE.BRASS;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(hubProj.x, hubProj.y, r, 0, Math.PI * 2);
        ctx.stroke();
        // Outer Carmine pulse halo
        ctx.strokeStyle = "rgba(223, 46, 102, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(hubProj.x, hubProj.y, r + 14 + pulse * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      },
    });

    cards.sort((a, b) => b.z - a.z);
    for (const c of cards) c.draw();

    // Giant outlined background ghost wordmark breathing subtly with the 171 BPM pulse!
    ctx.save();
    ctx.globalAlpha = galleryFade;
    ctx.translate(w / 2, h / 2);
    const ghostSc = 1 + dolly * 0.42 + pulse * 0.018;
    ctx.scale(ghostSc, ghostSc);
    ctx.font = "900 250px 'EditorialBlack', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = t < 131.50 ? "rgba(198, 163, 92, 0.16)" : "rgba(223, 46, 102, 0.22)";
    ctx.lineWidth = 2.5;
    ctx.strokeText("IDSMILE", 0, 0);
    ctx.restore();
  }

  // Phase 1 (125.50–131.50s): 4 Beat-Locked Motif Callouts popping cleanly in the open atelier corners!
  if (t < 131.50) {
    const p1Callouts = [
      { txt: "01 // 交わる",  tIn: 125.90, tEnd: 131.10, x: 265,     y: 138, col: PALETTE.NIIGO_KANADE },
      { txt: "02 // 重なる",  tIn: 127.30, tEnd: 131.10, x: w - 265, y: h - 138, col: PALETTE.NIIGO_MAFUYU },
      { txt: "03 // 隠れる",  tIn: 128.70, tEnd: 131.10, x: w - 265, y: 138, col: PALETTE.NIIGO_ENA },
      { txt: "04 // 切り取る", tIn: 130.10, tEnd: 131.25, x: 280,     y: h - 138, col: PALETTE.NIIGO_MIZUKI },
    ];
    for (const c of p1Callouts) {
      if (t >= c.tIn) {
        drawPopLine(ctx, c.txt, t, c.tIn, c.x, c.y, {
          font: "900 44px 'EditorialSerif', serif",
          color: PALETTE.VELLUM,
          stagger: 0.025,
          tEnd: c.tEnd,
          exitDur: 0.25,
          accentBar: { bg: "rgba(18, 17, 26, 0.88)", accent: c.col, padX: 28, padY: 12 },
        });
      }
    }
  } else {
    // Phase 3 (137.50–142.55s): Clean Typographic Handoff into C-Section (no redundant top title box!)
    if (t >= 139.25 && t < 141.45) {
      drawPopLine(ctx, "仮縫いの境界へ", t, 139.25, w / 2, h - 158, {
        font: "700 62px 'EditorialSerif', serif",
        color: PALETTE.BRASS,
        stagger: 0.04,
        tEnd: 141.15,
        exitDur: 0.28,
        accentBar: { bg: "rgba(18, 17, 26, 0.90)", accent: PALETTE.BRASS, padX: 36, padY: 14 },
      });
    }
    if (t >= 141.10) {
      const fadeOut = 1 - clamp01((t - 142.20) / 0.35);
      ctx.save();
      ctx.globalAlpha = easeOut3(clamp01((t - 141.10) / 0.35)) * fadeOut;
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.font = "200 44px 'EditorialThin', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("滲みだす、境界。", w / 2, h - 154);
      ctx.restore();
    }
  }

  // Smooth causal chalk-line & 2.35:1 letterbox emergence into C-Section (142.05 -> 143.25s)!
  if (t >= 142.05) {
    const collapse = easeOut3(clamp01((t - 142.05) / 1.15));
    const lineH = (h - 256) * collapse;
    ctx.save();
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.globalAlpha = 0.78 * collapse;
    ctx.fillRect(w / 2 - 2, h / 2 - lineH / 2, 4, lineH);
    ctx.globalAlpha = 1;
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, 128 * collapse);
    ctx.fillRect(0, h - 128 * collapse, w, 128 * collapse);
    ctx.restore();
  }

  drawTailorTapeRails(ctx, t, w, h, 0.95 * galleryFade);
  drawPrintGrain(ctx, w, h, 0.045);
}

// ---------------------------------------------------------------------
// Outro Coda (2:56.25–3:00.65) + Extended Editorial Credits Screen (3:00.65–3:05.63)
// Extended end animation so the snip, falling tail, and song decay breathe completely
// before the Midnight credits card rolls during the 5-second padded tail!
// ---------------------------------------------------------------------
export function drawOutroCoda(ctx, t, w = 1920, h = 1080, A = {}) {
  // === EDITORIAL CREDITS SCREEN (3:00.65–3:05.63, 5 full seconds!) ===
  if (t >= 180.65) {
    const local = t - 180.65;
    const enter = easeOut3(clamp01(local / 0.65));

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Subtle cobalt blueprint watermark in deep background
    if (A.pat_mizuki_cobalt) {
      drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1160, 0.08 * enter);
    }

    // Crisp 4-corner brass registration crosshairs
    ctx.save();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.globalAlpha = 0.45 * enter;
    ctx.lineWidth = 1.8;
    for (const [rx, ry] of [[86, 86], [w - 86, 86], [86, h - 86], [w - 86, h - 86]]) {
      ctx.beginPath();
      ctx.moveTo(rx - 22, ry); ctx.lineTo(rx + 22, ry);
      ctx.moveTo(rx, ry - 22); ctx.lineTo(rx, ry + 22);
      ctx.stroke();
    }
    ctx.restore();

    // Custom illustrated アイディスマイル wordmark centered cleanly above the stitch divider
    if (A.p0_title_wordmark_light) {
      const wmW = 520;
      const wmH = A.p0_title_wordmark_light.height * (wmW / A.p0_title_wordmark_light.width);
      ctx.save();
      ctx.globalAlpha = enter;
      ctx.drawImage(A.p0_title_wordmark_light, w / 2 - wmW / 2, 88 + (1 - enter) * 14, wmW, wmH);
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = enter;
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.font = "700 88px 'EditorialSerif', serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("アイディスマイル", w / 2, 240);
      ctx.restore();
    }

    // Hand-sewn Carmine basting stitch divider cleanly below the 2-line wordmark
    const stitchP = easeOut3(clamp01((local - 0.18) / 0.70));
    drawBastingStitch(ctx, w * 0.24, 474, w * 0.76, 474, stitchP, PALETTE.CARMINE);

    // Clean 2-column Japanese/English editorial credits grid
    const credits = [
      ["MUSIC & LYRICS", "とあ (toa)"],
      ["VOCALS", "25時、ナイトコードで。 × MEIKO"],
      ["CONCEPT", "「仮縫い / BASTING」 — Secret Distance"],
      ["DIRECTION & MV", "Hachimi Atelier"],
    ];

    ctx.save();
    credits.forEach(([role, val], i) => {
      const rowP = easeOut3(clamp01((local - 0.35 - i * 0.14) / 0.45));
      const ry = 562 + i * 84 + (1 - rowP) * 14;
      ctx.globalAlpha = rowP;

      ctx.fillStyle = PALETTE.BRASS;
      ctx.font = "600 22px 'EditorialBlack', sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(role, w * 0.45, ry);

      ctx.fillStyle = PALETTE.CARMINE;
      ctx.fillRect(w * 0.475, ry - 10, 3, 20);

      ctx.fillStyle = PALETTE.VELLUM;
      ctx.font = "700 32px 'EditorialSerif', serif";
      ctx.textAlign = "left";
      ctx.fillText(val, w * 0.50, ry);
    });

    // Subtle footer fin mark
    const finP = easeOut3(clamp01((local - 1.05) / 0.55));
    ctx.globalAlpha = finP * 0.55;
    ctx.fillStyle = PALETTE.VELLUM;
    ctx.font = "600 20px 'EditorialBlack', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("IDSMILE  //  FIN.", w / 2, h - 78);
    ctx.restore();

    drawPrintGrain(ctx, w, h, 0.04);
    return;
  }

  // === EXTENDED OUTRO CODA (2:56.25–3:00.65): QUIET KNOT & HOLD (NO confusing scissors!) ===
  // Both 「居たい」 & 「痛い」 are bound together by one continuous hand-sewn Carmine basting thread
  // that settles peacefully into a warm brass-lit knot before fading cleanly into Midnight Credits.
  const local = t - 176.25;
  const stitchP = easeOut3(clamp01(local / 1.85));
  const knotP = t >= 178.15 ? easeOut3(clamp01((t - 178.15) / 0.65)) : 0;
  const fadeOut = t >= 179.95 ? easeOut3(clamp01((t - 179.95) / 0.70)) : 0;

  ctx.fillStyle = PALETTE.VELLUM;
  ctx.fillRect(0, 0, w, h);

  // Subtle cobalt garment pattern blueprint on sunlit Vellum
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1200, 0.14);
  }

  // Quiet outer brass keepsake frame echoing Final Chorus F5
  ctx.save();
  ctx.strokeStyle = "rgba(198, 163, 92, 0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(110, 74, w - 220, h - 148);
  ctx.restore();

  // Single continuous Carmine stitch binding BOTH 居たい & 痛い permanently together!
  drawBastingStitch(ctx, 260, h * 0.56, 1660, h * 0.56, stitchP, PALETTE.CARMINE);

  // Warm brass-lit finishing knot settling gently at center once both words are bound
  if (knotP > 0) {
    ctx.save();
    ctx.globalAlpha = knotP;
    ctx.fillStyle = PALETTE.CARMINE;
    ctx.beginPath();
    ctx.arc(w * 0.50, h * 0.56, 8 + knotP * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.BRASS;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(w * 0.50, h * 0.56, 20 * knotP, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (t >= 176.85) {
    drawSlamWord(ctx, "居たい", t, 176.85, w * 0.34, h * 0.42, {
      font: "700 148px 'EditorialSerif', serif",
      color: PALETTE.MIDNIGHT,
      scaleFrom: 1.28,
    });
  }
  if (t >= 177.55) {
    drawSlamWord(ctx, "痛い", t, 177.55, w * 0.66, h * 0.42, {
      font: "700 148px 'EditorialSerif', serif",
      color: PALETTE.CARMINE,
      scaleFrom: 1.28,
    });
  }
  if (t >= 178.10) {
    drawPopLine(ctx, "のどっちだ", t, 178.10, w * 0.50, h * 0.72, {
      font: "700 52px 'EditorialSerif', serif",
      color: PALETTE.MIDNIGHT,
      stagger: 0.04,
    });
  }

  // Calm Midnight fade-out (179.95–180.65s) right as the final note decays into the Credits Screen!
  if (fadeOut > 0) {
    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.globalAlpha = fadeOut;
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;
  }

  drawPrintGrain(ctx, w, h, 0.04);
}
