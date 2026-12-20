// IDSMILE — Vector Motion Graphics (MG / PV) Library Wrapper
// Built on vendored flubber, svg-path-properties, opentype.js, and native Path2D.

import { interpolate as flubberInterpolate } from "../vendor/flubber.mjs";
import { svgPathProperties } from "../vendor/svg-path-properties.mjs";
import * as opentype from "../vendor/opentype.mjs";

// Global QA flag: "The MV should still be visually fascinating even when character PNGs are hidden."
let _hideCharacters = false;
export function setHideCharacters(v) { _hideCharacters = !!v; }
export function getHideCharacters() { return _hideCharacters; }

const _pathCache = new Map();
export function cachedPath2D(d) {
  let p = _pathCache.get(d);
  if (!p) {
    p = new Path2D(d);
    if (_pathCache.size > 512) _pathCache.clear();
    _pathCache.set(d, p);
  }
  return p;
}

/**
 * Arbitrary SVG-to-SVG path morpher powered by flubber.
 * Returns { at(u) -> Path2D, dAt(u) -> string }.
 */
export function makeMorph(dA, dB, opts = { maxSegmentLength: 8 }) {
  const fn = flubberInterpolate(dA, dB, opts);
  return {
    dAt(u) {
      const cu = Math.max(0, Math.min(1, u));
      return fn(cu);
    },
    at(u) {
      return new Path2D(this.dAt(u));
    },
  };
}

/**
 * Exact Bézier/Arc motion & trim path powered by svg-path-properties.
 */
export function makeMotionPath(d) {
  const props = new svgPathProperties(d);
  const totalLen = Math.max(1e-3, props.getTotalLength());
  const path2d = new Path2D(d);
  return {
    d,
    path2d,
    length: totalLen,
    point(u) {
      const cu = Math.max(0, Math.min(1, u));
      return props.getPointAtLength(cu * totalLen);
    },
    tangent(u) {
      const cu = Math.max(0, Math.min(1, u));
      return props.getTangentAtLength(cu * totalLen);
    },
    angle(u) {
      const t = this.tangent(u);
      return Math.atan2(t.y, t.x);
    },
    /**
     * After-Effects style Trim Paths [u0..u1] on Canvas 2D.
     */
    drawTrim(ctx, u0, u1, strokeStyle, lineWidth = 3, lineCap = "round") {
      const a = Math.max(0, Math.min(1, u0));
      const b = Math.max(a, Math.min(1, u1));
      const seg = (b - a) * totalLen;
      if (seg < 0.5) return;
      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = lineCap;
      ctx.lineJoin = "round";
      ctx.setLineDash([seg, totalLen + 10]);
      ctx.lineDashOffset = -a * totalLen;
      ctx.stroke(path2d);
      ctx.restore();
    },
  };
}

/**
 * Async Japanese font loader + glyph-to-SVG-path cache powered by opentype.js.
 * Loads our local MPLUS1p-Black.ttf so Japanese glyphs become real Path2D objects
 * for outline drawing, clipping masks, and kinetic MG reveals.
 */
const _fontPromises = new Map();
const _loadedFonts = new Map();
const _glyphCache = new Map();

export function preloadVectorFont(key, url) {
  if (_fontPromises.has(key)) return _fontPromises.get(key);
  const p = fetch(url)
    .then((r) => {
      if (!r.ok) throw new Error(`Font HTTP ${r.status}`);
      return r.arrayBuffer();
    })
    .then((buf) => {
      const font = opentype.parse(buf);
      _loadedFonts.set(key, font);
      return font;
    })
    .catch((err) => {
      console.warn(`[svg_mg] Font ${key} failed:`, err);
      return null;
    });
  _fontPromises.set(key, p);
  return p;
}

export function getLoadedFont(key) {
  return _loadedFonts.get(key) || null;
}

/**
 * Returns { d, path2d, width, ascender, descender } for a Japanese string centered or left-aligned.
 * Falls back gracefully to null if font is still loading.
 */
export function getGlyphVector(fontKey, text, fontSize) {
  const font = _loadedFonts.get(fontKey);
  if (!font) return null;
  const cacheKey = `${fontKey}|${fontSize}|${text}`;
  if (_glyphCache.has(cacheKey)) return _glyphCache.get(cacheKey);
  const path = font.getPath(text, 0, 0, fontSize);
  const d = path.toPathData(2);
  const bb = path.getBoundingBox();
  const obj = {
    d,
    path2d: new Path2D(d),
    x1: bb.x1, y1: bb.y1, x2: bb.x2, y2: bb.y2,
    w: bb.x2 - bb.x1,
    h: bb.y2 - bb.y1,
  };
  if (_glyphCache.size > 256) _glyphCache.clear();
  _glyphCache.set(cacheKey, obj);
  return obj;
}

/**
 * Cached subtle woodblock / Risograph paper tooth texture (world.execute(me) 版畫 inspiration).
 * Zero per-frame allocation; drawn as a fast pattern fill.
 */
let _paperPattern = null;
export function drawPrintGrain(ctx, w, h, alpha = 0.055) {
  if (typeof document === "undefined") return;
  if (!_paperPattern) {
    const tc = document.createElement("canvas");
    tc.width = 160; tc.height = 160;
    const tctx = tc.getContext("2d");
    const img = tctx.createImageData(160, 160);
    let s = 1337;
    for (let i = 0; i < img.data.length; i += 4) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const v = (s >>> 24);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    tctx.putImageData(img, 0, 0);
    _paperPattern = ctx.createPattern(tc, "repeat");
  }
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.globalCompositeOperation = "overlay";
  ctx.fillStyle = _paperPattern;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
