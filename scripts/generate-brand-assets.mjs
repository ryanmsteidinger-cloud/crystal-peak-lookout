import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('public/og', { recursive: true });

await sharp('public/hero/crystal-peak-fire-lookout-hero-poster.jpg')
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile('public/og/crystal-peak-lookout.jpg');

await sharp('public/hero/crystal-peak-fire-lookout-hero-poster.jpg')
  .resize(960, 540, { fit: 'cover', position: 'centre' })
  .webp({ quality: 64 })
  .toFile('public/hero/crystal-peak-fire-lookout-hero-poster-960.webp');

await sharp('public/logo.svg').resize(512, 512).png().toFile('public/logo.png');
await sharp('public/logo.svg').resize(192, 192).png().toFile('public/icon-192.png');
await sharp('public/logo.svg').resize(180, 180).png().toFile('public/apple-touch-icon.png');

console.log('Brand assets written.');
