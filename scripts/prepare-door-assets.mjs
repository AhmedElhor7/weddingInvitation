/**
 * Splits a photographed Arabic palace double door into three alpha layers
 * without altering the wood colour, carvings, handles, or stonework:
 *
 *  - door-frame.webp       : stationary stone surround + threshold
 *  - door-left.webp        : left photographed door leaf
 *  - door-right.webp       : right photographed door leaf
 *  - door2-wallpaper.webp  : soft full-bleed atmospheric wallpaper from door2.webp
 *
 * Usage:
 *   node scripts/prepare-door-assets.mjs          # door2.webp (default)
 *   node scripts/prepare-door-assets.mjs door1     # original door.webp
 *
 * Source photographs are never modified. Assumes `sharp` (bundled with Next.js).
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const HERO_DIR = path.resolve('public/images/hero');

const PRESETS = {
  // Wide, high-resolution carved double gate in door2.webp (1980 x 1320).
  door2: {
    source: path.join(HERO_DIR, 'door2.webp'),
    crop: { left: 620, top: 465, width: 740, height: 745 },
    opening: { left: 40, right: 700, top: 40, bottom: 715 },
    splitX: 370,
    surroundFade: [6, 38],
    outerFeather: { x: 6, top: 6, bottom: 6 },
    aspectLabel: '740 / 745',
    hingeOrigin: { left: '5.4% 50%', right: '94.6% 50%' },
  },
  // Tall pointed Moorish arched double door in door.webp (335 x 597).
  door1: {
    source: path.join(HERO_DIR, 'door.webp'),
    crop: { left: 0, top: 0, width: 335, height: 597 },
    arch: {
      centerX: 165,
      splitX: 167.5,
      apexY: 22,
      bottomY: 550,
      halfWidthProfile: [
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
        [550, 134],
      ],
    },
    surroundFade: [8, 48],
    outerFeather: { x: 10, top: 8, bottom: 8 },
    aspectLabel: '335 / 597',
    hingeOrigin: { left: '9.5% 50%', right: '90.5% 50%' },
  },
};

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(edge0, edge1, value) {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function archHalfWidthAt(profile, y) {
  if (y < profile[0][0] || y > profile[profile.length - 1][0]) return 0;
  for (let i = 1; i < profile.length; i += 1) {
    const [y1, w1] = profile[i];
    if (y <= y1) {
      const [y0, w0] = profile[i - 1];
      return w0 + (w1 - w0) * ((y - y0) / (y1 - y0));
    }
  }
  return 0;
}

async function main() {
  const presetName = process.argv[2] === 'door1' ? 'door1' : 'door2';
  const preset = PRESETS[presetName];

  let pipeline = sharp(preset.source).ensureAlpha();
  if (
    preset.crop.left ||
    preset.crop.top ||
    preset.crop.width ||
    preset.crop.height
  ) {
    pipeline = pipeline.extract(preset.crop);
  }

  const { data, info } = await pipeline.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const rgba = Buffer.from(data);
  const frame = Buffer.alloc(width * height * 4);
  const left = Buffer.alloc(width * height * 4);
  const right = Buffer.alloc(width * height * 4);

  const [fadeStart, fadeEnd] = preset.surroundFade;
  const feather = preset.outerFeather;

  for (let y = 0; y < height; y += 1) {
    let doorLeft;
    let doorRight;
    let topY;
    let bottomY;

    if (preset.arch) {
      const half = archHalfWidthAt(preset.arch.halfWidthProfile, y);
      doorLeft = preset.arch.centerX - half;
      doorRight = preset.arch.centerX + half;
      topY = preset.arch.apexY;
      bottomY = preset.arch.bottomY;
    } else {
      doorLeft = preset.opening.left;
      doorRight = preset.opening.right;
      topY = preset.opening.top;
      bottomY = preset.opening.bottom;
    }

    for (let x = 0; x < width; x += 1) {
      const src = (y * width + x) * channels;
      const r = rgba[src];
      const g = rgba[src + 1];
      const b = rgba[src + 2];

      const insideOpening =
        smoothstep(doorLeft - 1.2, doorLeft + 1.2, x) *
        (1 - smoothstep(doorRight - 1.2, doorRight + 1.2, x)) *
        smoothstep(topY - 1.5, topY + 1.5, y) *
        (1 - smoothstep(bottomY - 1.5, bottomY + 1.5, y));

      const edgeFeather =
        smoothstep(0, feather.x, x) *
        (1 - smoothstep(width - feather.x, width, x)) *
        smoothstep(0, feather.top, y) *
        (1 - smoothstep(height - feather.bottom, height, y));

      // Keep the photographed stone surround next to the doorway and fade the
      // remaining wall smoothly into the Alhambra courtyard backdrop.
      const horizontalDistance = Math.max(doorLeft - x, x - doorRight, 0);
      const verticalDistance = Math.max(topY - y, y - bottomY, 0);
      const surroundDistance = Math.hypot(horizontalDistance, verticalDistance);
      const surroundFade =
        1 - smoothstep(fadeStart, fadeEnd, surroundDistance);

      const frameAlpha = clamp01(
        (1 - insideOpening) * edgeFeather * surroundFade,
      );
      const leafSplit = smoothstep(preset.splitX - 0.6, preset.splitX + 0.6, x);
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
    }
  }

  const encode = (buffer, name) =>
    sharp(buffer, { raw: { width, height, channels: 4 } })
      .webp({ quality: 94, effort: 6, alphaQuality: 100 })
      .toFile(path.join(HERO_DIR, name));

  await Promise.all([
    encode(frame, 'door-frame.webp'),
    encode(left, 'door-left.webp'),
    encode(right, 'door-right.webp'),
    buildWallpaper(path.join(HERO_DIR, 'door2.webp'), path.join(HERO_DIR, 'door2-wallpaper.webp')),
  ]);

  console.log(
    `Prepared ${presetName} (${width}x${height}) -> door-{frame,left,right}.webp + door2-wallpaper.webp`,
  );
  console.log('Aspect:', preset.aspectLabel, 'Hinges:', preset.hingeOrigin);
}

/**
 * Turns the full door2 photograph into a softly defocused, gently vignetted
 * full-bleed wallpaper: same stone, sky and warm light as the door, with the
 * closed gate blurred into an atmospheric wash so the animated leaves can
 * open onto the courtyard light without showing a duplicate door behind them.
 */
async function buildWallpaper(source, destination) {
  const width = 1920;
  const height = 1280;
  const vignette = Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="v" cx="50%" cy="46%" r="72%">
          <stop offset="0%" stop-color="#3a2814" stop-opacity="0"/>
          <stop offset="62%" stop-color="#3a2814" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#24180c" stop-opacity="0.42"/>
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#v)"/>
    </svg>`,
  );

  await sharp(source)
    .resize(width, height, { fit: 'cover', position: 'centre' })
    .blur(30)
    .composite([{ input: vignette, blend: 'over' }])
    .webp({ quality: 86, effort: 6 })
    .toFile(destination);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
