// Design A — Baked Sprite & Lyrics Loader

const imageCache = new Map();

export function loadImage(url) {
  if (imageCache.has(url)) return imageCache.get(url);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null); // Graceful null fallback if card not baked yet
    img.src = url;
  });
  imageCache.set(url, p);
  return p;
}

export async function loadLyrics() {
  const res = await fetch("../work/audio/lyrics_timed.json");
  return res.json();
}

export async function loadBakedCards(names) {
  const out = {};
  await Promise.all(
    names.map(async (name) => {
      out[name] = await loadImage(`../art/baked/${name}.png?v=10`);
    })
  );
  return out;
}

/** Draw a baked sprite anchored at bottom-center (feet/waist baseline) with optional scale & alpha */
export function drawCard(ctx, img, cx, bottomY, heightPx, opts = {}) {
  if (!img) return;
  const { alpha = 1, flipX = false, shadow = false } = opts;
  const scale = heightPx / img.height;
  const w = img.width * scale;
  const h = heightPx;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, bottomY);
  if (flipX) ctx.scale(-1, 1);
  if (shadow) {
    ctx.shadowColor = "rgba(27,25,36,0.16)";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 6;
  }
  ctx.drawImage(img, -w / 2, -h, w, h);
  ctx.restore();
}

/** Draw a garment blueprint preserving its EXACT native aspect ratio (ZERO stretching!) */
export function drawBlueprint(ctx, img, cx, cy, targetH, alpha = 0.24) {
  if (!img || alpha <= 0) return;
  const dw = targetH * (img.width / img.height);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, cx - dw / 2, cy - targetH / 2, dw, targetH);
  ctx.restore();
}
