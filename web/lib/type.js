// Design A — Diegetic Japanese Typography Engine (Horizontal + Vertical + Onset-Legible)
import { PALETTE } from "./palette.js";
import { clamp01, FPS } from "./score.js";

const VERT_PUNCT = {
  "ー": "｜",
  "（": "︵",
  "）": "︶",
  "「": "﹁",
  "」": "﹂",
  "、": "︑",
  "。": "︒",
};

/**
 * Draw a diegetic horizontal sung lyric line with per-character onset timing.
 * Per RepressedAlliance rule: every character is fully legible on its exact onset frame floor(t*30).
 */
export function drawSungRow(ctx, lineEntry, t, x, y, opts = {}) {
  if (!lineEntry || lineEntry.clear_marker || t < lineEntry.t - 1 / FPS) return;
  const {
    font = "700 46px 'Shippori Mincho', 'Hiragino Mincho ProN', serif",
    color = PALETTE.CARBON_INK,
    accentColor = PALETTE.CARMINE_THREAD,
    align = "left",
    letterSpacing = 6,
    highlightAccent = false,
  } = opts;

  ctx.save();
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";

  const chars = lineEntry.chars || [];
  const widths = chars.map((c) => ctx.measureText(c.ch).width + letterSpacing);
  const totalW = widths.reduce((a, b) => a + b, 0) - letterSpacing;
  let curX = align === "center" ? x - totalW / 2 : align === "right" ? x - totalW : x;

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    // Legible on exact onset frame (pre-roll 1 frame = 0.033s)
    const dt = t - c.t;
    if (dt >= -1 / FPS) {
      const pop = clamp01((dt + 1 / FPS) / (2 / FPS));
      const yOff = (1 - pop) * 4;
      ctx.globalAlpha = pop;
      ctx.fillStyle = highlightAccent ? accentColor : color;
      ctx.fillText(c.ch, curX, y + yOff);
    }
    curX += widths[i];
  }
  ctx.restore();
}

/**
 * Draw a diegetic vertical Japanese lyric column (top-to-bottom, safe margin >= 60px).
 */
export function drawSungColumn(ctx, lineEntry, t, x, y, opts = {}) {
  if (!lineEntry || lineEntry.clear_marker || t < lineEntry.t - 1 / FPS) return;
  const {
    fontSize = 44,
    fontFamily = "'Shippori Mincho', 'Hiragino Mincho ProN', serif",
    color = PALETTE.CARBON_INK,
    stepY = 52,
  } = opts;

  ctx.save();
  ctx.font = `700 ${fontSize}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const chars = lineEntry.chars || [];
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    const dt = t - c.t;
    if (dt >= -1 / FPS) {
      const pop = clamp01((dt + 1 / FPS) / (2 / FPS));
      const glyph = VERT_PUNCT[c.ch] || c.ch;
      ctx.globalAlpha = pop;
      ctx.fillStyle = color;
      ctx.fillText(glyph, x, y + i * stepY + (1 - pop) * 4);
    }
  }
  ctx.restore();
}

/** Find active lyric line entry at time t from loaded lyrics_timed.json */
export function activeLineAt(lyricsData, t) {
  if (!lyricsData || !lyricsData.lines) return null;
  let active = null;
  for (const line of lyricsData.lines) {
    if (t >= line.t - 1 / FPS && t < line.t_end) {
      active = line;
    }
  }
  return active && !active.clear_marker ? active : null;
}

/** Lookup lyric line by exact LRC id (e.g., "1", "11", "43a") */
export function lineById(lyricsData, id) {
  if (!lyricsData || !lyricsData.lines) return null;
  return lyricsData.lines.find((l) => l.id === String(id)) || null;
}
