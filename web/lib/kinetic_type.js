// IDSMILE — Kinetic Typography Engine (Vocaloid / Bilibili MG MV Grade)
// Lyrics POP OUT dynamically on vocal timestamps instead of sitting statically on screen.
// Modes:
//   - drawPopLine:    character-by-character elastic pop-in (scale overshoot + vertical snap)
//   - drawSlamWord:   punchy editorial word slam with clip-mask reveal & optional accent bar
//   - drawSliceLine:  razor Carmine/Brass line slices open and text emerges out of the cut
//   - drawVerticalPop: vertical Japanese characters popping in one-by-one from top to bottom
//   - drawWhisperLine: soft character-by-character bloom with subtle ink drift (for C-section)

import { PALETTE } from "./palette.js";
import { clamp01, easeOut3 } from "./score.js";

const VERT_MAP = {
  "ー": "｜", "（": "︵", "）": "︶", "「": "﹁", "」": "﹂",
  "…": "⋮", "・": "・", "〜": "⌇",
};

/** Elastic overshoot easing: 0 -> ~1.16 -> 1.0 */
export function easePopOut(x) {
  const u = clamp01(x);
  if (u === 0 || u === 1) return u;
  const c1 = 2.1;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
}

/**
 * Character-by-character elastic pop-in along a horizontal baseline.
 * Great for rhythmic phrases where every syllable pops out as it's sung.
 */
export function drawPopLine(ctx, text, t, tStart, x, y, opts = {}) {
  const {
    font = "700 54px 'EditorialSerif', serif",
    color = PALETTE.MIDNIGHT,
    align = "center",
    stagger = 0.045,      // seconds between consecutive characters
    popDur = 0.22,        // duration of each char's pop-in
    risePx = 28,          // vertical travel on pop
    accentBar = null,     // optional { bg, accent, padX, padY }
    tracking = 2,
    tEnd = Infinity,
    exitDur = 0.16,
  } = opts;

  if (t < tStart - 0.02 || t > tEnd + exitDur) return;

  const exitP = t > tEnd ? clamp01((t - tEnd) / exitDur) : 0;
  const exitAlpha = 1 - exitP;

  ctx.save();
  ctx.font = font;
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width + tracking);
  const totalW = widths.reduce((a, b) => a + b, 0) - tracking;

  let startX = x;
  if (align === "center") startX = x - totalW / 2;
  else if (align === "right") startX = x - totalW;

  // Optional animated editorial backing bar that wipes open ahead of the chars
  if (accentBar) {
    const barP = easeOut3((t - tStart) / 0.18);
    const padX = accentBar.padX ?? 30;
    const padY = accentBar.padY ?? 18;
    const fontSize = parseInt(font.match(/(\d+)px/)?.[1] || "54", 10);
    const bh = fontSize + padY * 2;
    const bw = (totalW + padX * 2 + 12) * barP;
    const bx = startX - padX - 10;
    const by = y - bh / 2;

    ctx.save();
    ctx.globalAlpha = exitAlpha;
    ctx.fillStyle = accentBar.bg || PALETTE.MIDNIGHT;
    ctx.fillRect(bx, by, bw, bh);
    if (accentBar.accent) {
      ctx.fillStyle = accentBar.accent;
      ctx.fillRect(bx, by, 10, bh);
    }
    ctx.restore();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;

  let curX = startX;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cw = widths[i];
    const cx = curX + (cw - tracking) / 2;
    curX += cw;

    if (ch === " " || ch === "　") continue;

    const dt = t - (tStart + i * stagger);
    if (dt <= 0) continue;

    const u = clamp01(dt / popDur);
    const sc = easePopOut(u);
    const dy = (1 - easeOut3(u)) * risePx - exitP * 14;
    const alpha = clamp01(u * 2.6) * exitAlpha;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, y + dy);
    ctx.scale(sc, sc);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Punchy editorial word slam (scale 1.55 -> 1.0 + crisp box stamp) for key hook words.
 */
export function drawSlamWord(ctx, text, t, tStart, x, y, opts = {}) {
  const {
    font = "900 112px 'EditorialBlack', sans-serif",
    color = PALETTE.VELLUM,
    bg = null,
    accent = PALETTE.CARMINE,
    align = "center",
    dur = 0.16,
    scaleFrom = 1.48,
    skewX = 0,
    rotate = 0,
    tEnd = Infinity,
    exitDur = 0.14,
  } = opts;

  if (t < tStart || t > tEnd + exitDur) return;

  const u = clamp01((t - tStart) / dur);
  const p = easeOut3(u);
  const sc = scaleFrom + (1 - scaleFrom) * p;
  const exitP = t > tEnd ? clamp01((t - tEnd) / exitDur) : 0;
  const alpha = clamp01(u * 3.5) * (1 - exitP);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (rotate) ctx.rotate(rotate);
  if (skewX) ctx.transform(1, 0, skewX, 1, 0, 0);
  ctx.scale(sc, sc);

  ctx.font = font;
  const m = ctx.measureText(text);
  const fontSize = parseInt(font.match(/(\d+)px/)?.[1] || "96", 10);

  if (bg) {
    const padX = 28, padY = 14;
    const bw = m.width + padX * 2;
    const bh = fontSize + padY * 2;
    const bx = align === "center" ? -bw / 2 : (align === "right" ? -bw : 0);
    ctx.fillStyle = bg;
    ctx.fillRect(bx, -bh / 2, bw, bh);
    if (accent) {
      ctx.fillStyle = accent;
      ctx.fillRect(bx, -bh / 2, 10, bh);
    }
  }

  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

/**
 * Razor line slices open horizontally and the lyric slides out from the seam!
 */
export function drawSliceLine(ctx, text, t, tStart, x, y, opts = {}) {
  const {
    font = "700 60px 'EditorialSerif', serif",
    color = PALETTE.VELLUM,
    lineColor = PALETTE.CARMINE,
    align = "center",
    dur = 0.28,
    fromBottom = true,
    tEnd = Infinity,
  } = opts;

  if (t < tStart || t > tEnd) return;
  const pLine = easeOut3((t - tStart) / (dur * 0.65));
  const pText = easeOut3((t - tStart - dur * 0.2) / (dur * 0.8));

  ctx.save();
  ctx.font = font;
  const fontSize = parseInt(font.match(/(\d+)px/)?.[1] || "60", 10);
  const tw = ctx.measureText(text).width + 48;
  const lx0 = align === "center" ? x - tw / 2 : (align === "right" ? x - tw : x);

  // Razor seam line
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(lx0, y);
  ctx.lineTo(lx0 + tw * pLine, y);
  ctx.stroke();

  // Clip region above (or below) the seam line so text physically emerges out of the cut!
  if (pText > 0) {
    ctx.save();
    ctx.beginPath();
    if (fromBottom) {
      ctx.rect(lx0 - 10, y - fontSize * 1.35, tw + 20, fontSize * 1.35);
    } else {
      ctx.rect(lx0 - 10, y, tw + 20, fontSize * 1.35);
    }
    ctx.clip();

    const offset = (1 - pText) * (fontSize * 1.15) * (fromBottom ? 1 : -1);
    const ty = fromBottom ? (y - fontSize * 0.56 + offset) : (y + fontSize * 0.56 + offset);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, ty);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Vertical Japanese characters popping in one-by-one from top to bottom.
 */
export function drawVerticalPop(ctx, text, t, tStart, x, y, stepY, opts = {}) {
  const {
    font = "700 84px 'EditorialSerif', serif",
    color = PALETTE.VELLUM,
    stagger = 0.065,
    popDur = 0.22,
    alpha = 1,
  } = opts;

  if (t < tStart) return;

  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const chars = [...text];
  for (let i = 0; i < chars.length; i++) {
    const dt = t - (tStart + i * stagger);
    if (dt <= 0) continue;
    const u = clamp01(dt / popDur);
    const sc = easePopOut(u);
    const dx = (1 - easeOut3(u)) * 18;
    ctx.save();
    ctx.globalAlpha = clamp01(u * 2.5) * alpha;
    ctx.translate(x + dx, y + i * stepY);
    ctx.scale(sc, sc);
    ctx.fillText(VERT_MAP[chars[i]] || chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Delicate character-by-character bloom with gentle downward ink drift (for quiet emotional beats).
 */
export function drawWhisperLine(ctx, text, t, tStart, x, y, opts = {}) {
  const {
    font = "700 52px 'EditorialSerif', serif",
    color = PALETTE.VELLUM,
    align = "center",
    stagger = 0.075,
    dur = 0.42,
    tracking = 6,
    alpha = 1,
  } = opts;

  if (t < tStart) return;

  ctx.save();
  ctx.font = font;
  const chars = [...text];
  const widths = chars.map((ch) => ctx.measureText(ch).width + tracking);
  const totalW = widths.reduce((a, b) => a + b, 0) - tracking;
  let curX = align === "center" ? x - totalW / 2 : (align === "right" ? x - totalW : x);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cw = widths[i];
    const cx = curX + (cw - tracking) / 2;
    curX += cw;
    if (ch === " " || ch === "　") continue;

    const dt = t - (tStart + i * stagger);
    if (dt <= 0) continue;
    const p = easeOut3(clamp01(dt / dur));
    const dy = (1 - p) * -12;
    ctx.save();
    ctx.globalAlpha = p * alpha;
    ctx.fillText(ch, cx, y + dy);
    ctx.restore();
  }
  ctx.restore();
}
