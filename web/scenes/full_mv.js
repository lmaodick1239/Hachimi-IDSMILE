// IDSMILE — Master Full-MV Deterministic Router (0:00.00–3:00.63, 171.01 BPM)
// Includes a deterministic dual-buffer atelier transition compositor for smooth scene handoffs!
import { PALETTE } from "../lib/palette.js";
import { clamp01, easeOut3, DURATION_SEC, songToChoreo, choreoToSong } from "../lib/score.js?v=9";
import { drawSlice1, SLICE1_ASSETS } from "./slice1.js?v=6";
import { drawSlice2, SLICE2_ASSETS } from "./slice2.js?v=6";
import { drawSlice3, SLICE3_ASSETS } from "./slice3.js?v=6";
import { SLICE4_ASSETS } from "./slice4.js?v=6";
import { drawC1Proof, C1_ASSETS } from "./c1_proof.js?v=6";
import { drawC2Labyrinth, C2_ASSETS } from "./c2_labyrinth.js?v=6";
import { drawC3Connection, C3_ASSETS } from "./c3_connection.js?v=6";
import {
  drawVerse1B,
  drawChorus1Tag,
  drawVerse2,
  drawBridgePt1,
  drawInstrumentalBreak,
  drawOutroCoda,
} from "./slice5.js?v=6";

export const AUDIO_PAD_START = 0.0;
export const FULL_START = 0.0;
export const FULL_DURATION = DURATION_SEC;

export const FULL_ASSETS = [...new Set([
  ...SLICE1_ASSETS,
  ...SLICE2_ASSETS,
  ...SLICE3_ASSETS,
  ...SLICE4_ASSETS,
  ...C1_ASSETS,
  ...C2_ASSETS,
  ...C3_ASSETS,
  "outro_shears",
  "mizuki_v1b_reach_forward",
  "mizuki_v2_train_window",
  "mizuki_c2_peek_back",
  "mizuki_fc_embrace_warm",
  "mafuyu_gentle_side",
  "kanade_reaching_soft",
  "ena_sketching_warm",
])];

const FULL_SECTIONS_CHOREO = [
  { id: "S01", t0: 0.00,   t1: 17.25,  label: "01 Intro → Verse 1A" },
  { id: "S02", t0: 17.25,  t1: 35.75,  label: "02 Verse 1B" },
  { id: "S03", t0: 35.75,  t1: 38.75,  label: "03 Pre-Chorus 1" },
  { id: "S04", t0: 38.75,  t1: 61.50,  label: "04 Chorus 1 (Lightbox)" },
  { id: "S05", t0: 61.50,  t1: 64.75,  label: "05 Chorus 1 Tag (居たい/痛い)" },
  { id: "S06", t0: 64.75,  t1: 82.75,  label: "06 Verse 2 & Train Booth" },
  { id: "S07", t0: 82.75,  t1: 85.75,  label: "07 Pre-Chorus 2" },
  { id: "S08", t0: 85.75,  t1: 108.50, label: "08 Chorus 2 (隠れんぼ)" },
  { id: "S09", t0: 108.50, t1: 116.00, label: "09 Bridge Pt 1 (Heartbeat)" },
  { id: "S10", t0: 116.00, t1: 125.50, label: "10 Bridge Pt 2 (Slice 2 Shears)" },
  { id: "S11", t0: 125.50, t1: 143.25, label: "11 Instrumental Break" },
  { id: "S12", t0: 143.25, t1: 152.25, label: "12 C-Section (Slice 3 Ink-Bleed)" },
  { id: "S13", t0: 152.25, t1: 176.25, label: "13 Final Chorus (Climax)" },
  { id: "S14", t0: 176.25, t1: DURATION_SEC, label: "14 Outro Coda" },
];

export const FULL_SECTIONS = FULL_SECTIONS_CHOREO.map((s) => ({
  ...s,
  t0: choreoToSong(s.t0),
  t1: choreoToSong(s.t1),
}));

export function activeSectionAt(t) {
  for (const s of FULL_SECTIONS) {
    if (t >= s.t0 && t < s.t1) return s;
  }
  return FULL_SECTIONS[FULL_SECTIONS.length - 1];
}

// Ordered scene table + tailored atelier transitions at every boundary!
const SCENES = [
  { t0: -1.00,  t1: 17.25,  draw: (ctx, t, w, h, A) => drawSlice1(ctx, t, w, h, A),            tr: { dur: 0.38, kind: "iris" } },
  { t0: 17.25,  t1: 35.75,  draw: (ctx, t, w, h, A) => drawVerse1B(ctx, t, w, h, A),           tr: { dur: 0.42, kind: "dissolve" } },
  { t0: 35.75,  t1: 61.50,  draw: (ctx, t, w, h, A) => drawC1Proof(ctx, t, w, h, A),           tr: { dur: 0.30, kind: "wipeR" } },
  { t0: 61.50,  t1: 64.75,  draw: (ctx, t, w, h)    => drawChorus1Tag(ctx, t, w, h),           tr: { dur: 0.32, kind: "shutter" } },
  { t0: 64.75,  t1: 82.75,  draw: (ctx, t, w, h, A) => drawVerse2(ctx, t, w, h, A),            tr: { dur: 0.32, kind: "dissolve" } },
  { t0: 82.75,  t1: 108.50, draw: (ctx, t, w, h, A) => drawC2Labyrinth(ctx, t, w, h, A),       tr: { dur: 0.36, kind: "seamSplit" } },
  { t0: 108.50, t1: 116.00, draw: (ctx, t, w, h, A) => drawBridgePt1(ctx, t, w, h, A),         tr: { dur: 0.32, kind: "dissolve" } },
  { t0: 116.00, t1: 125.50, draw: (ctx, t, w, h, A) => drawSlice2(ctx, t, w, h, A),            tr: { dur: 0.40, kind: "iris" } },
  { t0: 125.50, t1: 143.25, draw: (ctx, t, w, h, A) => drawInstrumentalBreak(ctx, t, w, h, A), tr: { dur: 0.48, kind: "dissolve" } },
  { t0: 143.25, t1: 152.25, draw: (ctx, t, w, h, A) => drawSlice3(ctx, t, w, h, A),            tr: { dur: 0.14, kind: "dissolve" } },
  { t0: 152.25, t1: 176.25, draw: (ctx, t, w, h, A) => drawC3Connection(ctx, t, w, h, A),      tr: { dur: 0.65, kind: "dissolve" } },
  { t0: 176.25, t1: 999.00, draw: (ctx, t, w, h, A) => drawOutroCoda(ctx, t, w, h, A),         tr: null },
];

let _bufA = null;
let _bufB = null;
function ensureBuffers(w, h) {
  if (!_bufA || _bufA.width !== w || _bufA.height !== h) {
    _bufA = document.createElement("canvas");
    _bufA.width = w; _bufA.height = h;
    _bufB = document.createElement("canvas");
    _bufB.width = w; _bufB.height = h;
  }
}

function easeInOut3(x) {
  const u = clamp01(x);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
}

export function drawFullMV(ctx, songTime, w = 1920, h = 1080, A = {}) {
  const t = songToChoreo(songTime);
  // Check if t lies inside a smooth boundary transition window [t1 - dur/2, t1 + dur/2]
  for (let i = 0; i < SCENES.length - 1; i++) {
    const sc = SCENES[i];
    const next = SCENES[i + 1];
    if (!sc.tr) continue;
    const half = sc.tr.dur * 0.5;
    if (t >= sc.t1 - half && t < sc.t1 + half) {
      const p = easeInOut3((t - (sc.t1 - half)) / sc.tr.dur);
      ensureBuffers(w, h);
      const ctxA = _bufA.getContext("2d");
      const ctxB = _bufB.getContext("2d");
      ctxA.clearRect(0, 0, w, h);
      ctxB.clearRect(0, 0, w, h);

      // Clamp timestamps slightly inside each scene's valid range so neither scene jumps at its edge
      sc.draw(ctxA, Math.min(t, sc.t1 - 0.001), w, h, A);
      next.draw(ctxB, Math.max(t, next.t0 + 0.001), w, h, A);

      // Composite outgoing (_bufA) -> incoming (_bufB) using the boundary's tailored atelier move!
      ctx.drawImage(_bufA, 0, 0);
      const kind = sc.tr.kind;

      if (kind === "dissolve") {
        ctx.save();
        ctx.globalAlpha = p;
        ctx.drawImage(_bufB, 0, 0);
        ctx.restore();
      } else if (kind === "iris") {
        const maxR = Math.hypot(w * 0.5, h * 0.5) + 20;
        const r = p * maxR;
        ctx.save();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(_bufB, 0, 0);
        ctx.restore();
        if (p > 0.02 && p < 0.96) {
          ctx.save();
          ctx.strokeStyle = PALETTE.BRASS;
          ctx.lineWidth = 4 * (1 - p);
          ctx.beginPath();
          ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      } else if (kind === "wipeR") {
        const edgeX = w * (1 - p);
        ctx.save();
        ctx.beginPath();
        ctx.rect(edgeX, 0, w - edgeX, h);
        ctx.clip();
        ctx.drawImage(_bufB, 0, 0);
        ctx.restore();
        if (p > 0.02 && p < 0.98) {
          ctx.fillStyle = PALETTE.BRASS;
          ctx.fillRect(edgeX - 3, 0, 6, h);
        }
      } else if (kind === "shutter") {
        const halfH = (h * 0.5) * p;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, h * 0.5 - halfH, w, halfH * 2);
        ctx.clip();
        ctx.drawImage(_bufB, 0, 0);
        ctx.restore();
        if (p > 0.02 && p < 0.98) {
          ctx.strokeStyle = PALETTE.BRASS;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, h * 0.5 - halfH); ctx.lineTo(w, h * 0.5 - halfH);
          ctx.moveTo(0, h * 0.5 + halfH); ctx.lineTo(w, h * 0.5 + halfH);
          ctx.stroke();
        }
      } else if (kind === "seamSplit") {
        const halfW = (w * 0.5) * p;
        ctx.save();
        ctx.beginPath();
        ctx.rect(w * 0.5 - halfW, 0, halfW * 2, h);
        ctx.clip();
        ctx.drawImage(_bufB, 0, 0);
        ctx.restore();
        if (p > 0.02 && p < 0.98) {
          ctx.fillStyle = PALETTE.CARMINE;
          ctx.fillRect(w * 0.5 - halfW - 2, 0, 4, h);
          ctx.fillRect(w * 0.5 + halfW - 2, 0, 4, h);
        }
      }
      return;
    }
  }

  // Normal single-scene render (zero offscreen overhead outside transition windows!)
  for (const sc of SCENES) {
    if (t < sc.t1) return sc.draw(ctx, t, w, h, A);
  }
  return drawOutroCoda(ctx, t, w, h, A);
}
