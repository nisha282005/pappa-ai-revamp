// Splits the campus illustration into a cleaned base + animated cutout layers.
const path = require('path');
const ROOT = process.argv[2];
const OUT = process.argv[3];          // public/images/hero-campus
const DBG = process.argv[4];          // scratch debug folder
const sharp = require(ROOT + '/node_modules/sharp');
const fs = require('fs');

(async () => {
  const { data, info } = await sharp(ROOT + '/content/hero-campus/campus-original.png').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  const px = (x, y) => (y * W + x) * 3;

  // "In front of the sky": anything noticeably warmer/greener than the lavender-blue sky.
  const fg = new Uint8Array(N);
  for (let i = 0; i < N; i++) { const r = data[i*3], g = data[i*3+1], b = data[i*3+2]; fg[i] = (r - b > 22 || g - b > 22) ? 1 : 0; }

  const label = new Int32Array(N).fill(-1);
  const comps = [];
  for (let s = 0; s < N; s++) {
    if (!fg[s] || label[s] >= 0) continue;
    const id = comps.length; const st = [s]; label[s] = id; let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0; const list = [];
    while (st.length) { const p = st.pop(); n++; list.push(p); const x = p % W, y = (p / W) | 0;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (const q of [p - 1, p + 1, p - W, p + W]) { if (q < 0 || q >= N) continue; if ((q % W === 0 && p % W === W - 1) || (p % W === 0 && q % W === W - 1)) continue; if (fg[q] && label[q] < 0) { label[q] = id; st.push(q); } } }
    comps.push({ id, n, x0, y0, x1, y1, list });
  }

  const masks = {};
  const blank = () => new Uint8Array(N);
  const addComp = (m, c) => { for (const p of c.list) m[p] = 1; };

  // Cherry branch: components in the top-left corner box that touch the top or left edge.
  masks.branch = blank();
  for (let y = 0; y < 340; y++) for (let x = 0; x < 400; x++) if (fg[y * W + x]) masks.branch[y * W + x] = 1;
  // Top-right foliage over the sky (touches right edge, above the hill line).
  masks.foliage = blank();
  for (let y = 200; y < 400; y++) for (let x = 1500; x < W; x++) if (fg[y * W + x]) masks.foliage[y * W + x] = 1;
  // Flag cloth (small box at the top of the pole).
  masks.flag = blank();
  for (let y = 286; y < 326; y++) for (let x = 1096; x < 1142; x++) { const i = px(x, y); const r = data[i], g = data[i+1], b = data[i+2];
    const sky = b > 225 && r > 190 && g > 200 && Math.abs(r - g) < 25; if (!sky) masks.flag[y * W + x] = 1; }
  // Loose leaves / petals floating in the sky.
  masks.leaves = blank(); const leafBoxes = [];
  for (const c of comps) {
    if (c.n < 60 || c.n > 4000) continue;
    if (masks.foliage[c.list[0]]) continue;
    const w = c.x1 - c.x0, h = c.y1 - c.y0; if (w > 90 || h > 90) continue;
    const cx = (c.x0 + c.x1) / 2, cy = (c.y0 + c.y1) / 2;
    if (cy > 560) continue; if (cx > 1080 && cx < 1150 && cy > 270 && cy < 340) continue;
    // must be surrounded by sky: check a ring
    let ok = true; for (let x = c.x0 - 6; x <= c.x1 + 6 && ok; x += 3) for (const y of [c.y0 - 6, c.y1 + 6]) { if (x < 0 || y < 0 || x >= W || y >= H || fg[y * W + x]) ok = false; }
    if (!ok) continue; for (const p of c.list) masks.branch[p] = 0; addComp(masks.leaves, c); leafBoxes.push({ x0: c.x0, y0: c.y0, x1: c.x1, y1: c.y1 });
  }
  // Clouds: near-white pixels in the upper sky, not in front of anything.
  const BOXES = [[1225, 85, W, 285], [630, 280, 910, 355]];
  const inBox = (x, y) => BOXES.some(([a, b, c, d]) => x >= a && x < c && y >= b && y < d);
  const feats = (x, y) => { const u = x / W, v = y / H; return [1, u, v, u*u, v*v, u*v]; };
  const sky = [null, null, null];
  { const A = Array.from({ length: 6 }, () => new Float64Array(6)); const B = [0,1,2].map(() => new Float64Array(6));
    for (let y = 0; y < 520; y += 3) for (let x = 0; x < W; x += 3) { const i = y * W + x; if (fg[i] || inBox(x, y)) continue;
      let near = false; for (let d = -8; d <= 8 && !near; d += 4) for (let e = -8; e <= 8; e += 4) { const xx = x + d, yy = y + e; if (xx >= 0 && yy >= 0 && xx < W && yy < H && fg[yy * W + xx]) { near = true; break; } }
      if (near) continue; const f = feats(x, y);
      for (let a = 0; a < 6; a++) { for (let b = 0; b < 6; b++) A[a][b] += f[a] * f[b]; for (let c = 0; c < 3; c++) B[c][a] += f[a] * data[i*3+c]; } }
    const solve = (M, v) => { const n = 6; const m = Array.from(M, (row, k) => [...row, v[k]]); for (let c = 0; c < n; c++) { let p = c; for (let r2 = c + 1; r2 < n; r2++) if (Math.abs(m[r2][c]) > Math.abs(m[p][c])) p = r2; [m[c], m[p]] = [m[p], m[c]]; for (let r2 = 0; r2 < n; r2++) if (r2 !== c) { const k = m[r2][c] / m[c][c]; for (let q = c; q <= n; q++) m[r2][q] -= k * m[c][q]; } } return m.map((row, k) => row[n] / row[k]); };
    for (let c = 0; c < 3; c++) sky[c] = solve(A, B[c]); }
  const skyAt = (x, y, c) => { const f = feats(x, y); let v = 0; for (let k = 0; k < 6; k++) v += f[k] * sky[c][k]; return v; };
  const CLOUD = [253, 251, 255];
  const cloudA = new Float32Array(N);
  masks.clouds = blank();
  for (const [a0, b0, c0, d0] of BOXES) for (let y = b0; y < d0; y++) for (let x = a0; x < c0; x++) { const i = y * W + x; if (fg[i]) continue;
    let num = 0, den = 0; for (let c = 0; c < 3; c++) { const sk = skyAt(x, y, c); num += (data[i*3+c] - sk) * (CLOUD[c] - sk); den += (CLOUD[c] - sk) ** 2; }
    const al = Math.max(0, Math.min(1, num / den)); if (al > 0.06) { cloudA[i] = al; masks.clouds[i] = 1; } }

  const dilate = (m, r) => { let a = m; for (let k = 0; k < r; k++) { const b = new Uint8Array(N); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (a[i] || (x > 0 && a[i-1]) || (x < W-1 && a[i+1]) || (y > 0 && a[i-W]) || (y < H-1 && a[i+W])) b[i] = 1; } a = b; } return a; };
  // keep only sizable cloud blobs: close small gaps then drop specks

  // Holes to fill in the base = every moving layer, a little bigger so no halo shows.
  const hole = blank();
  for (const k of ['branch', 'foliage', 'flag', 'leaves']) { const d = dilate(masks[k], 3); for (let i = 0; i < N; i++) if (d[i]) hole[i] = 1; }
  // Do not fill clouds where the fill would have nothing but more cloud around; normalized blur handles it.

  // Fill holes with a normalized multi-scale blur of the surrounding sky.
  const src = Buffer.from(data); for (let i = 0; i < N; i++) if (masks.clouds[i]) { const x = i % W, y = (i / W) | 0; for (let c = 0; c < 3; c++) src[i*3+c] = Math.max(0, Math.min(255, Math.round(skyAt(x, y, c)))); }
  const valid = Buffer.alloc(N), prem = Buffer.alloc(N * 3);
  for (let i = 0; i < N; i++) { const v = hole[i] ? 0 : 1; valid[i] = v * 255; for (let c = 0; c < 3; c++) prem[i*3+c] = v ? src[i*3+c] : 0; }
  const base = Buffer.from(src);
  const filled = new Uint8Array(N);
  for (const sigma of [6, 18, 48, 120]) {
    const bp = await sharp(prem, { raw: { width: W, height: H, channels: 3 } }).blur(sigma).raw().toBuffer();
    const bvr = await sharp(valid, { raw: { width: W, height: H, channels: 1 } }).blur(sigma).raw().toBuffer({ resolveWithObject: true }); const ch = bvr.info.channels, bv = bvr.data;
    for (let i = 0; i < N; i++) { if (!hole[i] || filled[i]) continue; const w = bv[i * ch]; if (w < 40) continue;
      for (let c = 0; c < 3; c++) base[i*3+c] = Math.min(255, Math.round(bp[i*3+c] * 255 / w)); filled[i] = 1; }
  }
  // soften the fill a touch so the blur pattern doesn't show
  const soft = await sharp(base, { raw: { width: W, height: H, channels: 3 } }).blur(3).raw().toBuffer();
  for (let i = 0; i < N; i++) if (hole[i]) for (let c = 0; c < 3; c++) base[i*3+c] = soft[i*3+c];

  fs.mkdirSync(OUT, { recursive: true });
  const meta = {};
  for (const w of [1672, 960]) await sharp(base, { raw: { width: W, height: H, channels: 3 } }).resize({ width: Math.min(w, W) }).webp({ quality: 80 }).toFile(`${OUT}/base-${w === 1672 ? 'full' : '960'}.webp`);
  await sharp(base, { raw: { width: W, height: H, channels: 3 } }).png().toFile(`${DBG}/base.png`);

  // Cutout layers (RGBA, soft 1px edge), cropped to their bounding box.
  const cloudLayer = async (name, x0, y0, x1, y1) => { const w = x1 - x0, h = y1 - y0; const rgba = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y + y0) * W + x + x0, d = (y * w + x) * 4; rgba[d] = CLOUD[0]; rgba[d+1] = CLOUD[1]; rgba[d+2] = CLOUD[2]; rgba[d+3] = Math.round(cloudA[i] * 255); }
    const inf = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 85, alphaQuality: 90 }).toFile(`${OUT}/${name}.webp`); meta[name] = { x: x0, y: y0, w, h, kb: Math.round(inf.size / 1024) }; };
  const layer = async (name, m, pad = 4) => {
    const md = dilate(m, 2); let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let i = 0; i < N; i++) if (md[i]) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < x0) { console.log("EMPTY", name); return; }
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W - 1, x1 + pad); y1 = Math.min(H - 1, y1 + pad);
    const w = x1 - x0 + 1, h = y1 - y0 + 1; const a = Buffer.alloc(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) a[y * w + x] = md[(y + y0) * W + x + x0] ? 255 : 0;
    const ar = await sharp(a, { raw: { width: w, height: h, channels: 1 } }).blur(0.8).raw().toBuffer({ resolveWithObject: true }); const ach = ar.info.channels; const alpha = { at: (k) => ar.data[k * ach] };
    const rgba = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = px(x + x0, y + y0), d = (y * w + x) * 4; rgba[d] = data[s]; rgba[d+1] = data[s+1]; rgba[d+2] = data[s+2]; rgba[d+3] = alpha.at(y * w + x); }
    const info2 = await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 82, alphaQuality: 90 }).toFile(`${OUT}/${name}.webp`);
    meta[name] = { x: x0, y: y0, w, h, kb: Math.round(info2.size / 1024) };
  };
  await layer('branch', masks.branch, 6);
  await layer('foliage', masks.foliage, 6);
  await layer('flag', masks.flag, 2);
  await cloudLayer('clouds-right', 1225, 85, W, 285);
  await cloudLayer('clouds-mid', 630, 280, 910, 355);
  let k = 0; for (const b of leafBoxes) { const m = blank(); for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) if (masks.leaves[y * W + x]) m[y * W + x] = 1; await layer('leaf-' + (k++), m, 3); }
  // debug overlay
  const dbg = Buffer.from(data); for (let i = 0; i < N; i++) if (hole[i]) { dbg[i*3] = 255; dbg[i*3+1] = 0; dbg[i*3+2] = 0; }
  await sharp(dbg, { raw: { width: W, height: H, channels: 3 } }).png().toFile(`${DBG}/holes.png`);
  console.log(JSON.stringify({ W, H, meta }, null, 1));
})();
