// Turns the source photos in photos/ into WebP files at a few widths in public/img, and writes src/img-sizes.json:
// which widths exist (never upscaled), each photo's proportions, and a tiny blurred preview that shows instantly
// while the real photo loads. Run after adding or replacing photos: npm run images
import sharp from 'sharp';
import { readdir, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'photos', OUT = 'public/img';
const PHOTO_WIDTHS = [640, 1280, 1920]; // 1920 covers a full-width banner on retina laptops
const TEAM_WIDTHS = [600, 1200, 1800];
await mkdir(OUT, { recursive: true });
for (const f of await readdir(OUT)) if (!f.startsWith('leader-')) await rm(`${OUT}/${f}`); // clear old sizes

const sizes = {};
const files = (await readdir(SRC, { withFileTypes: true })).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => e.name);
for (const file of files) {
  const { name } = path.parse(file);
  const src = path.join(SRC, file), meta = await sharp(src).metadata();
  if (name.startsWith('lsa-logo')) {
    await sharp(src).resize({ height: 160 }).webp({ quality: 90, alphaQuality: 100 }).toFile(`${OUT}/${name}.webp`);
    continue;
  }
  const team = name.startsWith('team-'), max = team ? 1800 : 1920;
  const done = [...new Set([...(team ? TEAM_WIDTHS : PHOTO_WIDTHS).filter((w) => w < meta.width), Math.min(meta.width, max)])].sort((a, b) => a - b);
  // the 1920 size is only used by big retina screens, so it can take stronger compression
  for (const w of done) await sharp(src).resize({ width: w }).webp({ quality: team ? 76 : w >= 1900 ? 58 : 70, effort: 6, smartSubsample: true }).toFile(`${OUT}/${name}-${w}.webp`);
  const tiny = await sharp(src).resize({ width: 24 }).webp({ quality: 40 }).toBuffer(); // ~300 bytes, inlined in the page
  sizes[name] = { w: done, r: +(meta.height / meta.width).toFixed(4), p: 'data:image/webp;base64,' + tiny.toString('base64') };
  console.log(name.padEnd(20), meta.width + 'px ->', done.join(', '));
}
await writeFile('src/img-sizes.json', JSON.stringify(sizes) + '\n');
