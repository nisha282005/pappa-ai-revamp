/**
 * Creates responsive WebP versions of the site's heavy images.
 *
 *   node scripts/optimize-images.mjs
 *
 * For every image listed in IMAGES it writes `<name>-<width>w.webp` next to the
 * original (originals are never changed or deleted) and records the variants in
 * src/data/imageManifest.json. <OptimizedImg> and the Home hero read that manifest
 * to output `srcset`, `sizes`, `width` and `height`, so phones download small files
 * and the browser can reserve space before the image arrives.
 *
 * To optimize another image: add it to IMAGES and run the script again.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC = path.resolve('public');
const MANIFEST = path.resolve('src/data/imageManifest.json');

// widths: output widths (never larger than the original).
// quality: WebP quality. UI screenshots get a higher value so small text stays crisp.
const IMAGES = [
  // Home hero slides (full-bleed on desktop, card on phones)
  { src: '/images/hero/hero-teacher-student-learning.jpg', widths: [640, 960, 1376], quality: 78 },
  { src: '/images/hero/hero-classroom-teacher-tablet.jpg', widths: [640, 960, 1376], quality: 78 },
  { src: '/images/hero/hero-school-pickup-safety.jpg', widths: [640, 960, 1376], quality: 78 },
  { src: '/images/hero/characters/school-backdrop.jpg', widths: [640, 960, 1376, 1920], quality: 78 },
  // Home "Why Choose" slides
  { src: '/images/why-choose/slide1-dashboard.png', widths: [640, 1091], quality: 86 },
  { src: '/images/why-choose/slide2-safety.jpg', widths: [640, 1024, 1376], quality: 78 },
  { src: '/images/why-choose/slide3-support.jpg', widths: [640, 1024, 1376], quality: 78 },
  // Home "Who It's For" cards (shown at about 200px)
  ...['schools', 'colleges', 'academies', 'training-centers', 'event-programs', 'community-learning'].map((n) => ({
    src: `/images/audiences/${n}.jpg`, widths: [300, 450], quality: 76,
  })),
  // How It Works step pictures (already WebP; add a smaller size for phones)
  ...['setup', 'connect', 'operations', 'anywhere'].map((n) => ({
    src: `/images/features/how-it-works-${n}.webp`, widths: [700], quality: 82, keepOriginal: true,
  })),
];

const manifest = {};
let before = 0;
let after = 0;

for (const item of IMAGES) {
  const file = path.join(PUBLIC, item.src);
  if (!fs.existsSync(file)) {
    console.warn('missing, skipped:', item.src);
    continue;
  }
  const { width: W, height: H } = await sharp(file).metadata();
  const dir = path.dirname(item.src);
  const name = path.basename(item.src, path.extname(item.src));
  const variants = [];

  for (const w of item.widths.filter((x) => x <= W)) {
    const outRel = `${dir}/${name}-${w}w.webp`;
    await sharp(file)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: item.quality, effort: 6, smartSubsample: true })
      .toFile(path.join(PUBLIC, outRel));
    variants.push({ w, src: outRel, bytes: fs.statSync(path.join(PUBLIC, outRel)).size });
  }
  // An existing WebP original is already well compressed: use it as the largest size.
  if (item.keepOriginal) variants.push({ w: W, src: item.src, bytes: fs.statSync(file).size });

  variants.sort((a, b) => a.w - b.w);
  const largest = variants[variants.length - 1];
  manifest[item.src] = {
    width: W,
    height: H,
    src: largest.src,
    srcSet: variants.map((v) => `${v.src} ${v.w}w`).join(', '),
  };

  const orig = fs.statSync(file).size;
  before += orig;
  after += largest.bytes;
  console.log(
    `${item.src}  ${W}x${H}  ${(orig / 1024).toFixed(0)} KB -> ` +
      variants.map((v) => `${v.w}w ${(v.bytes / 1024).toFixed(0)} KB`).join(', ')
  );
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`\nLargest sizes: ${(before / 1048576).toFixed(2)} MB -> ${(after / 1048576).toFixed(2)} MB`);
console.log(`Manifest: ${path.relative(process.cwd(), MANIFEST)} (${Object.keys(manifest).length} images)`);
