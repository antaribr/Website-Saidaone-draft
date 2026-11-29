// Builds leader images from the cut-out portraits in photos/leaders/ (transparent PNGs from one shoot):
//   public/img/leader-<slug>.webp  one portrait per leader for their card
//   photos/team-<id>.png           one group image per team: leader in front, assistants behind
// Then run `npm run images` to make the web sizes of the group images.
// Usage: node scripts/leaders.mjs [folder with new originals]   (originals are copied into photos/leaders first)
import sharp from 'sharp';
import { mkdir, readdir, rm } from 'node:fs/promises';
import { TEAMS } from '../src/data.js';

const DIR = 'photos/leaders', FRAME = [1800, 2400]; // every portrait is normalised to the same frame, so people keep the same scale
await mkdir(DIR, { recursive: true });

// 1. copy new originals in, named by their slug (file name → slug map lives in data.js as the 4th leader field)
const src = process.argv[2];
if (src) {
  const files = await readdir(src);
  for (const t of TEAMS) for (const [, name, , slug, file] of t.leaders) {
    if (!file || !files.includes(file)) { if (file) console.warn('missing', file, 'for', name); continue; }
    await sharp(`${src}/${file}`).resize(FRAME[0], FRAME[1], { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${DIR}/${slug}.png`);
  }
}

// 2. trimmed portrait per person, plus its box inside the frame
const box = {};
async function load(slug) {
  if (box[slug]) return box[slug];
  const { data, info } = await sharp(`${DIR}/${slug}.png`).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
  box[slug] = { buf: data, w: info.width, h: info.height, left: -info.trimOffsetLeft, top: -info.trimOffsetTop };
  await sharp(data).resize({ width: 480 }).webp({ quality: 74, alphaQuality: 85, effort: 6 }).toFile(`public/img/leader-${slug}.webp`);
  return box[slug];
}

// 3. group image: leader in the middle and in front; assistants alternate left/right, a little smaller and further back
// Everyone is first evened out to the same visible height (top of head to the bottom of the photo), then the leader
// is drawn largest and the assistants smaller. CLOSE_UP shrinks portraits taken nearer the camera than the rest.
const OVERLAP = 0.3, SCALE = [1, 0.8, 0.72], OUT = 0.9, REF_H = 2000;
const CLOSE_UP = { 'ahmad-antar': 0.84, 'mohammad-aswad': 0.84 };
for (const t of TEAMS) {
  const [lead, ...asst] = t.leaders.map((l) => l[3]);
  const order = [lead]; // build from the centre outwards
  asst.forEach((s, i) => (i % 2 ? order.push(s) : order.unshift(s))); // two people: assistant left, leader front right (as in the Figma)
  const li = order.indexOf(lead);
  const people = await Promise.all(order.map(async (slug, i) => {
    const b = await load(slug), d = Math.abs(i - li), s = SCALE[Math.min(d, 2)] * OUT * REF_H / (FRAME[1] - b.top) * (CLOSE_UP[slug] || 1);
    return { ...b, slug, d, s, W: Math.round(b.w * s), H: Math.round(b.h * s), bottom: Math.round((FRAME[1] - b.top - b.h) * s) };
  }));
  let x = 0;
  for (const [i, p] of people.entries()) { // place left to right with overlap between neighbours
    if (i) x -= Math.round(OVERLAP * Math.min(p.W, people[i - 1].W));
    p.x = x; x += p.W;
  }
  const height = Math.max(...people.map((p) => p.H + p.bottom));
  const layers = await Promise.all([...people].sort((a, b) => b.d - a.d).map(async (p) => ({
    input: await sharp(p.buf).resize(p.W, p.H).toBuffer(), left: p.x, top: height - p.bottom - p.H,
  })));
  await sharp({ create: { width: x, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(layers).png().toFile(`photos/team-${t.id}.png`);
  console.log(t.id.padEnd(16), order.join(' · '), `→ ${x}×${height}`);
}
// the old Figma group images are replaced by these
for (const f of await readdir('photos')) if (/^team-.*\.webp$/.test(f)) await rm(`photos/${f}`);
