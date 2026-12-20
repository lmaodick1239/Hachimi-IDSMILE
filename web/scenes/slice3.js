// IDSMILE — C-Section: 「滲みだした境界 / THE BOUNDARY BLEEDS」 (2:23.25–2:32.25)
// 9.0s zero-kick intimate emotional core:
//   - 143.25–145.80s: Cinematic 2.35:1 Midnight letterbox. A stark white chalk boundary line divides
//                     Mizuki (eyes closed, left) from Ena turning back (Cobalt silhouette, right).
//   - 145.80–149.94s: Mizuki opens her eyes unmasked; a Carmine ink-drop falls onto the boundary line
//                     and dissolves it into soft feathered watercolor rings reaching across to Ena.
//   - 149.94–152.25s: Hard cut to full-bleed vignetted macro of the Brass Heart Pin (zero crop edge!);
//                     「もうこのままじゃ ままじゃ」 slams in -> at 2:31.25 dead-stop silence, a bright
//                     metallic glint unclasps the pin & draws the center Brass hinge for Final Chorus!

import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3 } from "../lib/score.js";
import { drawBlueprint } from "../lib/cards.js?v=6";
import { getHideCharacters, drawPrintGrain } from "../lib/svg_mg.js";
import { drawWhisperLine, drawSlamWord } from "../lib/kinetic_type.js";

export const SLICE3_START = 143.25;
export const SLICE3_END = 152.25;

export const SLICE3_ASSETS = [
  "s3_c_eyes_closed",
  "mizuki_c_unmasked",
  "s4_ena_turn_back",
  "pat_mizuki_cobalt",
  "p0_heart_pin",
];

function drawSprite(ctx, img, cx, bottomY, targetH, alpha = 1) {
  if (!img || alpha <= 0 || getHideCharacters()) return;
  const sc = targetH / img.height;
  const dw = img.width * sc;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - dw / 2, bottomY - targetH, dw, targetH);
  ctx.restore();
}

/**
 * UNMISTAKABLE WET-ON-WET CARMINE INK BLEED ON ABSORBENT VELLUM PAPER!
 *   - 12 organic, irregular ink lobes with darker capillary outer rims (cauliflower backruns)
 *   - Vertical ink creep soaking straight along the chalk boundary seam first
 *   - Fine paper-fiber ink tendrils radiating into the warm cream vellum!
 */
function drawRealInkBleed(ctx, cx, cy, progress) {
  if (progress <= 0) return;
  const maxR = 680 * progress;
  ctx.save();

  // Organic multi-lobed watercolor/ink blotches (multiply blend on Vellum looks like REAL wet ink!)
  ctx.globalCompositeOperation = "multiply";
  const lobes = [
    { ang: 0.0,  dist: 0.12, rx: 1.25, ry: 0.92, col: "rgba(223, 46, 102, 0.52)" },
    { ang: 0.7,  dist: 0.24, rx: 0.95, ry: 1.15, col: "rgba(186, 26, 78, 0.44)" },
    { ang: 1.5,  dist: 0.18, rx: 1.18, ry: 0.85, col: "rgba(223, 46, 102, 0.46)" },
    { ang: 2.3,  dist: 0.28, rx: 0.88, ry: 1.08, col: "rgba(160, 22, 68, 0.42)" },
    { ang: 3.1,  dist: 0.20, rx: 1.32, ry: 0.90, col: "rgba(223, 46, 102, 0.48)" },
    { ang: 4.0,  dist: 0.26, rx: 1.02, ry: 1.22, col: "rgba(180, 24, 74, 0.40)" },
    { ang: 4.9,  dist: 0.22, rx: 1.15, ry: 0.88, col: "rgba(223, 46, 102, 0.45)" },
    { ang: 5.7,  dist: 0.30, rx: 0.92, ry: 1.05, col: "rgba(150, 18, 62, 0.38)" },
  ];

  for (const lb of lobes) {
    const lx = cx + Math.cos(lb.ang) * maxR * lb.dist;
    const ly = cy + Math.sin(lb.ang) * maxR * lb.dist * 0.72;
    const r = maxR * 0.62;
    const g = ctx.createRadialGradient(lx, ly, r * 0.15, lx, ly, r);
    g.addColorStop(0, lb.col);
    g.addColorStop(0.76, lb.col); // crisp pooled pigment near outer edge!
    g.addColorStop(0.92, "rgba(130, 14, 52, 0.58)"); // dark capillary wet-edge rim!
    g.addColorStop(1, "rgba(223, 46, 102, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(lx, ly, r * lb.rx, r * lb.ry, lb.ang * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vertical ink bleed soaking directly up & down the chalk boundary seam
  const seamH = 520 * progress;
  const sg = ctx.createLinearGradient(cx - 110 * progress, cy, cx + 110 * progress, cy);
  sg.addColorStop(0, "rgba(223, 46, 102, 0)");
  sg.addColorStop(0.5, `rgba(175, 22, 72, ${0.65 * clamp01(progress * 1.4)})`);
  sg.addColorStop(1, "rgba(223, 46, 102, 0)");
  ctx.fillStyle = sg;
  ctx.fillRect(cx - 120 * progress, cy - seamH, 240 * progress, seamH * 2);

  // Delicate capillary splatter & pigment specks soaking into paper grain
  ctx.fillStyle = "rgba(165, 20, 68, 0.55)";
  for (let i = 0; i < 18; i++) {
    const a = i * 2.39996; // golden angle
    const d = (0.35 + (i % 5) * 0.16) * maxR;
    const sx = cx + Math.cos(a) * d * 1.15;
    const sy = cy + Math.sin(a) * d * 0.78;
    const sr = (3 + (i % 4) * 2.5) * clamp01(progress * 1.3);
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawSlice3(ctx, t, w = 1920, h = 1080, A = {}) {
  const local = t - SLICE3_START;

  // === PART 2 (149.94–152.25s): もうこのままじゃ ままじゃ -> FULL-BLEED PIN UNCLASPS! ===
  if (t >= 149.94) {
    const pLoc = t - 149.94;
    const unclasp = t >= 151.25 ? easeOut3((t - 151.25) / 0.28) : 0;

    ctx.fillStyle = PALETTE.MIDNIGHT;
    ctx.fillRect(0, 0, w, h);

    // Full-bleed illustrated Brass Heart Pin with smooth radial vignette (ZERO rectangular crop edge!)
    if (A.p0_heart_pin && !getHideCharacters()) {
      ctx.save();
      const sc = Math.max(w / A.p0_heart_pin.width, h / A.p0_heart_pin.height) * (1.06 + pLoc * 0.04);
      const dw = A.p0_heart_pin.width * sc;
      const dh = A.p0_heart_pin.height * sc;
      ctx.globalAlpha = 0.86 * (1 - clamp01((t - 151.55) / 0.60));
      ctx.drawImage(A.p0_heart_pin, (w - dw) / 2, (h - dh) / 2, dw, dh);
      ctx.restore();

      const vg = ctx.createRadialGradient(w / 2, h / 2, 180, w / 2, h / 2, w * 0.54);
      vg.addColorStop(0, "rgba(18, 17, 26, 0.08)");
      vg.addColorStop(1, "rgba(18, 17, 26, 0.94)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }

    // Kinetic slams on 「もうこのままじゃ」 (149.94s) and 「ままじゃ」 (150.62s)
    if (t < 151.55) {
      drawSlamWord(ctx, "もうこのままじゃ", t, 149.94, w * 0.36, 210, {
        font: "700 72px 'EditorialSerif', serif",
        color: PALETTE.VELLUM,
        bg: "rgba(18, 17, 26, 0.85)",
        accent: PALETTE.BRASS,
        scaleFrom: 1.30,
      });
      if (t >= 150.62) {
        drawSlamWord(ctx, "ままじゃ", t, 150.62, w * 0.68, h - 190, {
          font: "900 96px 'EditorialSerif', serif",
          color: PALETTE.CARMINE,
          bg: "rgba(18, 17, 26, 0.90)",
          accent: PALETTE.CARMINE,
          scaleFrom: 1.42,
        });
      }
    }

    // EXACT 2:31.25 DEAD-STOP SILENCE: crisp metallic glint slash unclasps the pin!
    if (unclasp > 0 && t < 151.85) {
      const glintAlpha = Math.sin(clamp01((t - 151.25) / 0.45) * Math.PI);
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(-0.42);
      ctx.globalAlpha = glintAlpha * 0.92;
      ctx.fillStyle = PALETTE.VELLUM;
      ctx.fillRect(-520 * unclasp, -3, 1040 * unclasp, 6);
      ctx.fillStyle = PALETTE.BRASS;
      ctx.fillRect(-380 * unclasp, -1.5, 760 * unclasp, 3);
      ctx.restore();
    }

    // 151.55–152.25s: Dim smoothly to Midnight + draw center Brass book-hinge for Final Chorus flaps!
    if (t >= 151.55) {
      const closeP = easeOut3((t - 151.55) / 0.65);
      ctx.save();
      ctx.fillStyle = PALETTE.MIDNIGHT;
      ctx.globalAlpha = closeP;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      const seamP = easeOut3((t - 151.68) / 0.52);
      if (seamP > 0) {
        ctx.save();
        ctx.strokeStyle = PALETTE.BRASS;
        ctx.lineWidth = 4;
        const halfH = (h * 0.5) * seamP;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5 - halfH);
        ctx.lineTo(w * 0.5, h * 0.5 + halfH);
        ctx.stroke();
        ctx.restore();
      }
    }

    drawPrintGrain(ctx, w, h, 0.04);
    return;
  }

  // === PART 1 (143.25–149.94s): THE CHALK BOUNDARY DISSOLVES BETWEEN MIZUKI & ENA ===
  ctx.fillStyle = PALETTE.MIDNIGHT;
  ctx.fillRect(0, 0, w, h);

  const barH = 128; // Cinematic 2.35:1 letterbox framing
  const winY = barH;
  const winH = h - barH * 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, winY, w, winH);
  ctx.clip();

  // Midnight-to-Cobalt quiet atelier space inside the 2.35:1 cinema letterbox
  // As 「滲みだした境界」 plays, the crisp vertical boundary line ITSELF softens & blurs into warm rose-gold light!
  const enter = easeOut3(local / 0.70);
  const pBlur = t >= 145.40 ? easeOut3((t - 145.40) / 4.0) : 0;

  // Left half (Midnight) & Right half (Cobalt) — the sharp seam between them melts into a soft luminous blend!
  const bgGrad = ctx.createLinearGradient(0, 0, w, 0);
  bgGrad.addColorStop(0, "#12111A");
  bgGrad.addColorStop(Math.max(0.05, 0.50 - pBlur * 0.38), "#151624");
  bgGrad.addColorStop(0.50, pBlur > 0.02 ? `rgba(223, 46, 102, ${0.14 + pBlur * 0.24})` : "#181B2C");
  bgGrad.addColorStop(Math.min(0.95, 0.50 + pBlur * 0.38), "#22345E");
  bgGrad.addColorStop(1, "#2C4C8A");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, winY, w, winH);

  // Faint cobalt garment pattern behind the boundary
  if (A.pat_mizuki_cobalt) {
    drawBlueprint(ctx, A.pat_mizuki_cobalt, w * 0.50, h * 0.50, 1100, 0.12);
  }

  // Left of boundary: Mizuki — eyes closed (143.25–145.65) -> opens eyes unmasked (145.65+)
  const portrait = (t < 145.65 && A.s3_c_eyes_closed) ? A.s3_c_eyes_closed : A.mizuki_c_unmasked;
  drawSprite(ctx, portrait, w * 0.31 + pBlur * 48, h - barH + 55, 860, clamp01(enter * 1.4));

  // Right of boundary: Ena stepping softly closer as the boundary dissolves between them!
  const enaAlpha = 0.44 + pBlur * 0.52;
  drawSprite(ctx, A.s4_ena_turn_back, w * 0.77 - pBlur * 58, h - barH + 55, 800, enaAlpha * enter);

  // The vertical boundary line ITSELF widens from a razor 3px chalk line into a soft glowing 480px rose-gold veil!
  const seamW = 3 + pBlur * 520;
  const seamGrad = ctx.createLinearGradient(w * 0.50 - seamW / 2, 0, w * 0.50 + seamW / 2, 0);
  seamGrad.addColorStop(0, "rgba(244, 239, 230, 0)");
  seamGrad.addColorStop(0.5, `rgba(244, 210, 218, ${0.88 - pBlur * 0.62})`);
  seamGrad.addColorStop(1, "rgba(244, 239, 230, 0)");
  ctx.fillStyle = seamGrad;
  ctx.fillRect(w * 0.50 - seamW / 2, winY, seamW, winH);
  ctx.restore();

  // Crisp letterbox borders
  ctx.fillStyle = "#0B0A10";
  ctx.fillRect(0, 0, w, barH);
  ctx.fillRect(0, h - barH, w, barH);
  ctx.fillStyle = "rgba(198, 163, 92, 0.35)";
  ctx.fillRect(0, barH, w, 1.5);
  ctx.fillRect(0, h - barH, w, 1.5);

  // Delicate character-by-character blooming lyrics in the cinematic letterbox margins!
  if (t >= 144.34) {
    drawWhisperLine(ctx, "滲みだした境界", t, 144.34, w * 0.50, barH * 0.52, {
      font: "700 46px 'EditorialSerif', serif",
      color: PALETTE.VELLUM,
      stagger: 0.08,
    });
  }
  if (t >= 146.55) {
    drawWhisperLine(ctx, "揺らぐ未来　伝えたなら", t, 146.55, w * 0.50, h - barH * 0.48, {
      font: "700 44px 'EditorialSerif', serif",
      color: PALETTE.CARMINE,
      stagger: 0.075,
    });
  }

  drawPrintGrain(ctx, w, h, 0.04);
}
