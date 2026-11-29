// Small shared building blocks used across pages.
import { useEffect, useRef, useState } from 'react';
import SIZES from './img-sizes.json';
import { MEETING } from './data.js';

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const join = { preset: null }; // unit chosen by a "Join the X" button, read by the Join page

/* Icons come from the SVG sprite in index.html, so they cost no JavaScript. */
export const Icon = ({ n }) => <svg aria-hidden="true"><use href={`#i-${n}`} /></svg>;
export const Trail = () => <Icon n="trail" />;

export const Eyebrow = ({ children, style }) => <span className="eyebrow" style={style}><Trail />{children}</span>;

export const SecHead = ({ eyebrow, title, lede, link }) => (
  <div className="sec-head">
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="h-lg">{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </div>
    {link && <a className="trail-link" href={link[0]}>{link[1]} <Trail /></a>}
  </div>
);

/* Responsive WebP photo: the browser downloads only the width it needs. */
// Shared by Img and Grp: picks the right width, and shows a ~300-byte blurred preview until the real photo arrives.
function Pic({ name, sizes, alt, eager, className, style, fit = 'cover', pos = '50% 50%' }) {
  const { w, r, p } = SIZES[name];
  const src = (x) => `img/${name}-${x}.webp`;
  return (
    <img className={className} src={src(w[Math.min(1, w.length - 1)])} srcSet={w.map((x) => `${src(x)} ${x}w`).join(', ')}
      sizes={sizes} alt={alt} width={w.at(-1)} height={Math.round(w.at(-1) * r)}
      style={{ objectPosition: pos, background: `url(${p}) ${pos} / ${fit} no-repeat`, ...style }}
      onLoad={(e) => { e.currentTarget.style.background = 'none'; }}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />
  );
}

/* Responsive WebP photo: the browser downloads only the width it needs. */
export const Img = ({ name, sizes = '100vw', alt = '', eager, pos, className }) => <Pic {...{ name, sizes, alt, eager, pos, className }} />;

/* A team's leaders, composited from the Figma layers at their exact positions. */
export const Grp = ({ t, sizes = '(max-width: 860px) 90vw, 560px', style, eager }) => (
  <Pic name={'team-' + t.id} className="grp" alt={`${t.name} leaders`} sizes={sizes} style={style} eager={eager} fit="contain" pos="50% 100%" />
);

/* Topographic contour lines, drawn once per size on a canvas when the browser is idle. */
const field = (seed) => {
  const r = (n) => { const x = Math.sin(seed * 9301 + n * 49297) * 233280; return x - Math.floor(x); };
  const k = [1, 2, 3, 4, 5, 6, 7, 8].map(r);
  return (x, y) => Math.sin(x * (1.3 + k[0]) + k[1] * 6) * Math.cos(y * (1.1 + k[2]) + k[3] * 6)
    + 0.6 * Math.sin((x * 0.7 + y * 1.3) * (1.6 + k[4]) + k[5] * 6) + 0.35 * Math.cos((x * 2.1 - y * 1.7) * (1 + k[6]) + k[7] * 6);
};
function drawTopo(cv, color, alpha, seed) {
  const { width: W, height: H } = cv.parentElement.getBoundingClientRect();
  if (!W || !H) return;
  const dpr = Math.min(devicePixelRatio || 1, 2), ctx = cv.getContext('2d');
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.strokeStyle = color.startsWith('--') ? getComputedStyle(cv).getPropertyValue(color) : color;
  ctx.globalAlpha = alpha; ctx.lineWidth = 1.2;
  const f = field(seed), c = 12, cols = Math.ceil(W / c) + 1, rows = Math.ceil(H / c) + 1, v = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) v[j * cols + i] = f(i * c / 260, j * c / 260);
  ctx.beginPath();
  const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
  for (let L = -1.8; L <= 1.8; L += 0.22) {
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const a = v[j * cols + i], b = v[j * cols + i + 1], d2 = v[(j + 1) * cols + i + 1], d = v[(j + 1) * cols + i];
      const idx = (a > L) * 8 | (b > L) * 4 | (d2 > L) * 2 | (d > L);
      if (!idx || idx === 15) continue;
      const x = i * c, y = j * c;
      const T = [x + c * (L - a) / (b - a), y], R = [x + c, y + c * (L - b) / (d2 - b)], B = [x + c * (L - d) / (d2 - d), y + c], Lf = [x, y + c * (L - a) / (d - a)];
      const s = { 1: [Lf, B], 14: [Lf, B], 2: [B, R], 13: [B, R], 3: [Lf, R], 12: [Lf, R], 4: [T, R], 11: [T, R], 6: [T, B], 9: [T, B], 7: [Lf, T], 8: [Lf, T] }[idx];
      if (s) seg(...s); else if (idx === 5) { seg(Lf, T); seg(B, R); } else { seg(T, R); seg(Lf, B); }
    }
  }
  ctx.stroke();
}
export function Topo({ color = '#fff', alpha = 0.12, seed = 3 }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current;
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60)), cancel = window.cancelIdleCallback || clearTimeout;
    let id;
    const ro = new ResizeObserver(() => { cancel(id); id = idle(() => drawTopo(cv, color, alpha, seed)); });
    ro.observe(cv.parentElement);
    return () => { cancel(id); ro.disconnect(); };
  }, [color, alpha, seed]);
  return <canvas ref={ref} className="topo" aria-hidden="true" />;
}

export const PageHead = ({ eyebrow, title, lede }) => (
  <div className="page-head">
    <Topo color="--ink" alpha={0.07} />
    <div className="wrap"><Eyebrow>{eyebrow}</Eyebrow><h1 className="h-xl">{title}</h1>{lede && <p className="lede">{lede}</p>}</div>
  </div>
);

/* Next weekly meeting (see MEETING in data.js), in the visitor's local time. */
export function nextMeeting(now = new Date()) {
  const start = new Date(now); start.setHours(MEETING.from, 0, 0, 0);
  start.setDate(now.getDate() + ((MEETING.day - now.getDay() + 7) % 7));
  const end = new Date(start); end.setHours(MEETING.to);
  if (now >= end) start.setDate(start.getDate() + 7);
  return { start, live: now.getDay() === MEETING.day && now >= start && now < end, label: start.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }) };
}

export const Cta = () => (
  <div className="wrap">
    <div className="cta">
      <Topo alpha={0.1} seed={7} />
      <div>
        <Eyebrow style={{ color: 'rgb(255 255 255 / .7)' }}>Ready to start the journey?</Eyebrow>
        <h2>Your first Saturday is the hardest one to skip.</h2>
        <p>We are always welcoming new members to all our units. Join Saida 1 and become part of a tradition that lasts a lifetime.</p>
        <div className="meet"><small>Next meeting</small><b>{nextMeeting().label}, {MEETING.start}</b><span>{MEETING.place}</span></div>
      </div>
      <div className="cta-actions">
        <a className="btn" href="#join">Inquire now <Trail /></a>
        <a className="btn btn--ghost" href="#units">Meet the units</a>
      </div>
    </div>
  </div>
);

/* Photo grid + full-screen viewer (arrow keys, Escape). */
export function Shots({ items, className, sizes = '(max-width: 520px) 100vw, (max-width: 860px) 50vw, 420px' }) {
  const [open, setOpen] = useState(-1);
  const step = (d) => setOpen((i) => (i + d + items.length) % items.length);
  useEffect(() => {
    if (open < 0) return;
    const key = (e) => { if (e.key === 'Escape') setOpen(-1); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    addEventListener('keydown', key); document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [open >= 0]);
  const p = items[open];
  return (
    <>
      <div className={className}>
        {items.map((s, i) => (
          <button key={s.f + i} className="shot" type="button" onClick={() => setOpen(i)}>
            <Img name={s.f} alt={s.t} sizes={sizes} pos={s.pos} />
            <span className="cap"><b>{s.t}</b><span>{s.tag}</span></span>
          </button>
        ))}
      </div>
      {p && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={(e) => e.target.classList.contains('lb-stage') && setOpen(-1)}>
          <div className="lb-top"><p>{open + 1} / {items.length}</p><button className="close" type="button" aria-label="Close photo" autoFocus onClick={() => setOpen(-1)}><Icon n="x" /></button></div>
          <div className="lb-stage"><Img key={p.f} name={p.f} alt={p.t} sizes="100vw" eager /></div>
          <div className="lb-bottom">
            <div><h3>{p.t}</h3><p>{p.tag}</p></div>
            <div className="arrows">
              <button className="arrow" type="button" aria-label="Previous photo" onClick={() => step(-1)}><Icon n="left" /></button>
              <button className="arrow" type="button" aria-label="Next photo" onClick={() => step(1)}><Icon n="right" /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
