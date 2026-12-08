/**
 * Builds the web images for the Home hero showcase from the original screenshots in
 * content/hero-showcase-sources/, and writes src/data/heroShowcaseManifest.json
 * (file, size and srcset for each image).
 *
 *   node scripts/optimize-hero-showcase.mjs
 *
 * The screens themselves are never redrawn: images are only cropped (to remove surrounding
 * app chrome) and compressed.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('content/hero-showcase-sources');
const OUT = path.resolve('public/images/hero/showcase');
const MANIFEST = path.resolve('src/data/heroShowcaseManifest.json');
fs.mkdirSync(OUT, { recursive: true });

// How wide each screen is shown (the `sizes` attribute), so the browser picks the smallest
// file that is still sharp. Desktop (lg+) uses the layered layout; under 640px the phone layout.
// The Home page preload (vite.config.js) reads the dashboard value from the manifest too.
const SIZES = {
  dashboard: '(min-width: 1280px) 520px, (min-width: 1024px) 38vw, (min-width: 640px) 64vw, 60vw',
  attendance: '(min-width: 1280px) 272px, (min-width: 1024px) 20vw, (min-width: 640px) 33vw, 44vw',
  fees: '(min-width: 1280px) 256px, (min-width: 1024px) 19vw, (min-width: 640px) 31vw, 44vw',
  announcement: '(min-width: 1280px) 226px, (min-width: 1024px) 17vw, (min-width: 640px) 28vw, 60vw',
  phone: '(min-width: 1280px) 150px, (min-width: 1024px) 11vw, (min-width: 640px) 18vw, 25vw',
};

const manifest = {};

/** Writes <name>-<w>w.webp for each width and records the largest as the default. */
async function build(name, input, { widths, quality = 88 }) {
  const meta = await sharp(input).metadata();
  const variants = [];
  for (const w of widths.filter((x) => x <= meta.width)) {
    const file = `${name}-${w}w.webp`;
    const info = await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality, effort: 6, smartSubsample: true }).toFile(path.join(OUT, file));
    variants.push({ w, file, bytes: info.size });
  }
  const big = variants[variants.length - 1];
  manifest[name] = {
    width: meta.width,
    height: meta.height,
    src: `/images/hero/showcase/${big.file}`,
    srcSet: variants.map((v) => `/images/hero/showcase/${v.file} ${v.w}w`).join(', '),
    sizes: SIZES[name],
  };
  console.log(name.padEnd(13), `${meta.width}x${meta.height}`, variants.map((v) => `${v.w}w ${(v.bytes / 1024).toFixed(0)} KB`).join(', '));
}

// 1. Main desktop dashboard: whole screen.
await build('dashboard', path.join(SRC, 'dashboard-admin.png'), { widths: [640, 1280] });

// 2. Attendance: the Campus Check-In content area (the sidebar is cropped away).
const attendance = await sharp(path.join(SRC, 'attendance-campus-check-in.png')).extract({ left: 256, top: 0, width: 1024, height: 830 }).png().toBuffer();
await build('attendance', attendance, { widths: [512, 1024] });

// 3. Fees overview: whole screen.
await build('fees', path.join(SRC, 'fees-overview.png'), { widths: [403, 806], quality: 90 });

// 4. Announcement: just the 10th Anniversary announcement card from the mobile screen,
//    with the white outside its rounded corners made transparent.
const CARD = { left: 14, top: 106, width: 364, height: 118, radius: 22 };
const cardRaw = await sharp(path.join(SRC, 'mobile-notifications.png')).extract({ left: CARD.left, top: CARD.top, width: CARD.width, height: CARD.height }).ensureAlpha().png().toBuffer();
const mask = Buffer.from(`<svg width="${CARD.width}" height="${CARD.height}"><rect width="${CARD.width}" height="${CARD.height}" rx="${CARD.radius}" ry="${CARD.radius}" fill="#fff"/></svg>`);
const announcement = await sharp(cardRaw).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
await build('announcement', announcement, { widths: [364], quality: 92 });

// 5. Mobile app: the whole notifications screen.
await build('phone', path.join(SRC, 'mobile-notifications.png'), { widths: [391], quality: 90 });

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log('manifest:', path.relative(process.cwd(), MANIFEST));
