// Seg 05 — Chorus 1 (0:38.75–1:01.50): 2.5D Multi-Plane Atelier Gallery (0:38.75–0:50.50) -> Flatbed Translucent Veil (0:50.50–1:01.50)
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, beatImpulse, beatAt } from "../lib/score.js";
import { drawVellumBase, drawBastingStitch } from "../lib/pattern.js";
import { project25D, smoothPan } from "../lib/camera.js";
import { drawSungRow, drawSungColumn, activeLineAt } from "../lib/type.js";
import { drawCard } from "../lib/cards.js";

export const name = "seg_05";
export const start = 38.75;
export const duration = 22.75; // 38.75 -> 61.50

export function draw(ctx, t, w = 1920, h = 1080, res = {}) {
  drawVellumBase(ctx, w, h, false);

  const line = activeLineAt(res.lyrics, t);

  if (t < 50.50) {
    // Part A: 2.5D Multi-Plane Atelier Dress-Form Gallery
    const camX = smoothPan(t, 38.75, 50.50, -140, 140);
    const hit = beatImpulse(t, 38.75, 0.28);

    // 4 depth-sorted planes: 3 background slate dress-forms + Mizuki's center crinoline form
    const forms = [
      { x: -580, z: 420, alpha: 0.42 },
      { x: 560,  z: 360, alpha: 0.48 },
      { x: -240, z: 180, alpha: 0.72 },
      { x: 260,  z: 120, alpha: 0.88 },
    ];
    for (const f of forms) {
      const p = project25D(f.x, 420, f.z, camX, 0, -hit * 40, 900, w / 2, h / 2);
      drawCard(ctx, res.cards?.crinoline_dressform, p.x, p.y, 760 * p.scale, { alpha: f.alpha });
    }

    // Concentric drafting circles rippling subtly on beat
    const b = beatAt(t);
    const pulse = 1 + 0.015 * Math.sin(b * Math.PI * 2);
    ctx.save();
    ctx.strokeStyle = PALETTE.CARMINE_THREAD;
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(w / 2 - camX * 0.25, h * 0.52, 340 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Hero Mizuki foreground plane (z = -20)
    const mp = project25D(-40, 560, -20, camX, 0, -hit * 40, 900, w / 2, h / 2);
    drawCard(ctx, res.cards?.mizuki_v1a_smile, mp.x, mp.y, 960 * mp.scale, { shadow: true });

    // Sheer foreground translucent vellum curtains drifting left/right
    ctx.save();
    ctx.fillStyle = "rgba(244,239,230,0.48)";
    ctx.fillRect(0, 0, 170 - camX * 0.2, h);
    ctx.fillRect(w - 170 - camX * 0.2, 0, 220, h);
    ctx.restore();

    // Diegetic lyrics + parallax ghost echo
    if (line) {
      drawSungRow(ctx, line, t, w / 2, 130, { align: "center", font: "700 48px serif" });
      if (line.echo && t >= line.t + 1.4) {
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = PALETTE.SLATE_CHALK;
        ctx.font = "700 34px serif";
        ctx.textAlign = "center";
        ctx.fillText(`（${line.echo}）`, w / 2 + 120, 188);
        ctx.restore();
      }
    }
  } else {
    // Part B (0:50.50–1:01.50): Flatbed 2D Translucent Tracing-Paper Veil ("淡い期待にとうせんぼ / 知らん顔")
    const pVeil = easeOut3((t - 50.50) / 0.75);
    drawCard(ctx, res.cards?.mizuki_pin_hesitate, w * 0.52, h + 20, 980, { shadow: true });

    // Translucent vellum sheet sliding down over half her face
    const veilH = h * 0.52 * pVeil;
    ctx.save();
    ctx.fillStyle = "rgba(244,239,230,0.82)";
    ctx.fillRect(80, 60, w - 160, veilH);
    ctx.strokeStyle = PALETTE.CARBON_INK;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(80, 60, w - 160, veilH);
    ctx.restore();

    // Delicate loose basting stitch across the veil edge ("こうやって繋いで いられたなら")
    drawBastingStitch(ctx, 120, 60 + veilH, w - 120, 60 + veilH, clamp01((t - 56.77) / 2.2));

    if (line) {
      drawSungColumn(ctx, line, t, 220, 160, { fontSize: 44, color: PALETTE.CARBON_INK });
    }
  }
}
