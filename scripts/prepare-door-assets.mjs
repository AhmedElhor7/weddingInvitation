/**
 * Splits the photographed arched double door (public/images/hero/door.webp)
 * into three lossless-pixel layers with alpha transparency, without altering
 * the wood colour, carvings, handles, or stonework:
 *
 *  - door-frame.webp  : stationary stone arch surround + threshold
 *  - door-left.webp   : left photographed door leaf
 *  - door-right.webp  : right photographed door leaf
 *
 * Original door.webp is never modified. Run with `node scripts/prepare-door-assets.mjs`.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = path.resolve('public/images/hero/door.webp');
const OUT_DIR = path.resolve('public/images/hero');

// Doorway silhouette measured from the photograph (335 x 597).
// Centre seam of the two leaves is x = 167.5, arch apex y ≈ 22, threshold y ≈ 550.
const CENTER_X = 165;
const SPLIT_X = 167.5;
const BOTTOM_Y = 550;
const HALF_WIDTH_PROFILE = [
  [22, 0],
  [35, 23],
  [50, 40],
  [70, 56],
  [95, 74],
  [120, 96],
  [145, 115],
  [170, 128],
  [200, 137],
  [230, 140],
  [260, 137],
  [300, 134],
  [420, 134],
  [544, 134],
  [BOTTOM_Y, 134],
];

function halfWidthAt(y) {
  if (y < HALF_WIDTH_PROFILE[0][0] || y > BOTTOM_Y) return 0;
  for (let i = 1; i < HALF_WIDTH_PROFILE.length; i += 1) {
    const [y1, w1] = HALF_WIDTH_PROFILE[i];
    if (y <= y1) {
      const [y0, w0] = HALF_WIDTH_PROFILE[i - 1];
      const t = (y - y0) / (y1 - y0);
      return w0 + (w1 - w0) * t;
    }
  }
  return HALF_WIDTH_PROFILE[HALF_WIDTH_PROFILE.length - 1][1];
}

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0, edge1, value) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

async function main() {
  const { data, info } = await sharp(SOURCE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const rgba = Buffer.from(data);

  const frame = Buffer.alloc(width * height * 4);
  const left = Buffer.alloc(width * height * 4);
  const right = Buffer.alloc(width * height * 4);

  // Soft feather at the outer photograph borders so the stone surround
  // blends naturally into the Alhambra courtyard backdrop.
  const outerFeatherX = 10;
  const outerFeatherTop = 8;
  const outerFeatherBottom = 8;

  let woodIncluded = 0;
  let woodTotal = 0;
  let stoneIncluded = 0;
  let stoneTotal = 0;

  for (let y = 0; y < height; y += 1) {
    const half = halfWidthAt(y);
    const doorLeft = CENTER_X - half;
    const doorRight = CENTER_X + half;

    // Antialias the arch, jamb and threshold edges over ~2.4 px.
    for (let x = 0; x < width; x += 1) {
      const src = (y * width + x) * channels;
      const r = rgba[src];
      const g = rgba[src + 1];
      const b = rgba[src + 2];
      const warmth = r - b;
      const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

      const insideOpening =
        smoothstep(doorLeft - 1.2, doorLeft + 1.2, x) *
        (1 - smoothstep(doorRight - 1.2, doorRight + 1.2, x)) *
        smoothstep(21, 24, y) *
        (1 - smoothstep(BOTTOM_Y - 1.5, BOTTOM_Y + 1.5, y));

      const edgeFeather =
        smoothstep(0, outerFeatherX, x) *
        (1 - smoothstep(width - outerFeatherX, width, x)) *
        smoothstep(0, outerFeatherTop, y) *
        (1 - smoothstep(height - outerFeatherBottom, height, y));

      // Keep only the photographed stone archivolt / jambs / threshold next to
      // the doorway, fading the surrounding wall smoothly into the courtyard.
      const horizontalDistance = Math.max(doorLeft - x, x - doorRight, 0);
      const verticalDistance = Math.max(22 - y, y - BOTTOM_Y, 0);
      const surroundDistance = Math.hypot(horizontalDistance, verticalDistance);
      const surroundFade = 1 - smoothstep(8, 48, surroundDistance);

      const frameAlpha = clamp01(
        (1 - insideOpening) * edgeFeather * surroundFade,
      );
      const leafSplit =
        smoothstep(SPLIT_X - 0.6, SPLIT_X + 0.6, x); // 0 = left, 1 = right

      const leftAlpha = clamp01(insideOpening * (1 - leafSplit));
      const rightAlpha = clamp01(insideOpening * leafSplit);

      const writePixel = (buffer, alpha) => {
        const dst = (y * width + x) * 4;
        buffer[dst] = r;
        buffer[dst + 1] = g;
        buffer[dst + 2] = b;
        buffer[dst + 3] = Math.round(alpha * 255);
      };

      writePixel(frame, frameAlpha);
      writePixel(left, leftAlpha);
      writePixel(right, rightAlpha);

      // Diagnostics: does the geometric opening match the photographic wood?
      if (x > 60 && x < 280 && y > 60 && y < 530) {
        const isWood = warmth > 45 && luminance < 205;
        const isStone = warmth < 24 && luminance > 165;
        if (isWood) {
          woodTotal += 1;
          if (insideOpening > 0.5) woodIncluded += 1;
        }
        if (isStone) {
          stoneTotal += 1;
          if (insideOpening < 0.5) stoneIncluded += 1;
        }
      }
    }
  }

  const encode = (buffer, name) =>
    sharp(buffer, { raw: { width, height, channels: 4 } })
      .webp({ quality: 94, effort: 6, alphaQuality: 100 })
      .toFile(path.join(OUT_DIR, name));

  await Promise.all([
    encode(frame, 'door-frame.webp'),
    encode(left, 'door-left.webp'),
    encode(right, 'door-right.webp'),
  ]);

  console.log('Wood pixels inside door opening:', ((woodIncluded / woodTotal) * 100).toFixed(1) + '%');
  console.log('Stone pixels outside door opening:', ((stoneIncluded / stoneTotal) * 100).toFixed(1) + '%');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
