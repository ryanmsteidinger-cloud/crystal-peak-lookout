import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

// Rebuild the smaller rasters, icons, and share card from the committed 640px badges.
// The 4096px masters and the 1MB color SVG stay out of the repo.
const color = 'public/brand/badge-color-640.png';
const cream = { r: 250, g: 237, b: 216, alpha: 1 };

await mkdir('public/brand', { recursive: true });
await mkdir('public/og', { recursive: true });

const colorBuf = await sharp(color).png().toBuffer();
const meta = await sharp(colorBuf).metadata();
const width = meta.width ?? 640;
const height = meta.height ?? 656;

for (const size of [160, 320]) {
  const h = Math.round(size * (height / width));
  const resized = sharp(colorBuf).resize(size, h, { fit: 'fill' });
  await resized.clone().webp({ quality: 82 }).toFile(`public/brand/badge-color-${size}.webp`);
  await resized.clone().png({ compressionLevel: 9, palette: true }).toFile(`public/brand/badge-color-${size}.png`);
}

const side = Math.round(Math.min(width, height) * 0.62);
const tower = await sharp(colorBuf)
  .extract({
    left: Math.round((width - side) / 2),
    top: Math.round(height * 0.255),
    width: side,
    height: Math.min(side, height - Math.round(height * 0.255)),
  })
  .png()
  .toBuffer();
await sharp(tower).resize(32, 32).png().toFile('public/favicon-32.png');

async function icon(size, out) {
  const badge = await sharp(colorBuf)
    .resize(Math.round(size * 0.86), Math.round(size * 0.86), { fit: 'inside' })
    .png()
    .toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background: cream },
  })
    .composite([{ input: badge, gravity: 'centre' }])
    .png()
    .toFile(out);
}

await icon(180, 'public/apple-touch-icon.png');
await icon(192, 'public/icon-192.png');
await icon(512, 'public/logo.png');

const ogBadge = await sharp(colorBuf).resize(560, 560, { fit: 'inside' }).png().toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 4, background: cream },
})
  .composite([{ input: ogBadge, gravity: 'centre' }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile('public/og/crystal-peak-lookout.jpg');

console.log('Brand assets written.');
