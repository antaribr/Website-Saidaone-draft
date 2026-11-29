import { useEffect, useRef } from 'react';
import { BY_ID, UNITS, ageText, initials } from '../data.js';
import { Icon, Trail, Eyebrow, SecHead, Grp, Topo, join, reduced } from '../ui.jsx';
import SIZES from '../img-sizes.json';

// The hero is drawn on the 1440 × 957 frame from the Figma file. The group photo stands on the bottom edge,
// centred in the right-hand area (x 420–1420), at most 800 tall and 1000 wide.
const FRAME_W = 1440, FRAME_H = 957;
const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
function groupBox(id) {
  const r = SIZES['team-' + id].r, gw = Math.min(1000, 800 / r), gh = gw * r;
  return [420 + (1000 - gw) / 2, FRAME_H - gh, gw, gh];
}

export default function Team({ team: t }) {
  const hero = useRef();
  const unit = t.kind === 'unit', i = UNITS.indexOf(t), n = UNITS.length;
  const nav = unit ? [UNITS[(i - 1 + n) % n], UNITS[(i + 1) % n]] : [BY_ID[t.id === 'group-leaders' ? 'administration' : 'group-leaders'], BY_ID.beavers];
  const [gx, gy, gw, gh] = groupBox(t.id);

  useEffect(() => { // gentle parallax on the group photo
    const el = hero.current;
    if (reduced || matchMedia('(hover: none)').matches) return;
    const [people, disc] = [el.querySelector('.people'), el.querySelector('.disc')];
    const move = (e) => {
      const r = el.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
      people.style.transform = `translate(${dx * -18}px, ${dy * -8}px)`; disc.style.transform = `translate(${dx * 26}px, ${dy * 18}px)`;
    };
    const reset = () => { people.style.transform = disc.style.transform = ''; };
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', reset);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); };
  }, [t]);

  return (
    <div style={{ '--unit': t.color, '--unit-ink': t.ink }}>
      <div className="u-hero" ref={hero} style={{ '--gx': gx / FRAME_W, '--gr2': (gx + gw) / FRAME_W, '--gar': `${gw} / ${gh}` }}>
        <Topo color={t.ink} alpha={0.14} seed={t.id.length} />
        <div className="wrap u-grid">
          <div className="u-copy">
            <Eyebrow>{unit ? 'Unit' : 'Team'} · {ageText(t)}</Eyebrow>
            <h1>{t.name}</h1>
            <p className="desc">{t.desc}</p>
            <ul className="names-list">{t.leaders.map(([a, name]) => <li key={name}><small>{a}</small> <b>{name}</b></li>)}</ul>
            <a className="btn" href="#join" onClick={() => (join.preset = unit ? t.id : 'leader')}>{unit ? `Join the ${t.name}` : 'Volunteer with us'} <Trail /></a>
          </div>
          <div className="u-stage">
            <div className="disc" />
            <div className="people"><Grp t={t} eager sizes="(max-width: 900px) 100vw, 64vw" style={{ left: pct(gx, FRAME_W), top: pct(gy, FRAME_H), width: pct(gw, FRAME_W) }} /></div>
          </div>
        </div>
      </div>

      <div className="section wrap">
        <SecHead eyebrow={unit ? 'A season with the ' + t.name : 'What we do'} title={t.blurb} />
        <div className="cards-4">{t.does.map(([ic, h, p]) => <article key={h} className="card"><span className="ic"><Icon n={ic} /></span><h3 className="h-sm">{h}</h3><p>{p}</p></article>)}</div>
      </div>

      <div className="section wrap">
        <SecHead eyebrow={unit ? 'Unit leaders' : 'The team'} title="Meet the team" lede="Our leaders are certified mentors dedicated to the Scouting method, ensuring a safe and adventurous environment for all age groups." />
        <div className="leader-grid" style={{ '--n': t.leaders.length }}>
          {t.leaders.map(([, name, role, slug]) => (
            <article key={name} className="leader">
              <div className="ph"><img src={`img/leader-${slug}.webp`} alt={name} width="600" height="900" loading="lazy" decoding="async" /></div>
              <div className="bd"><span className="role">{role}</span><h3>{name}</h3></div>
            </article>
          ))}
        </div>
      </div>

      {t.reason && (
        <div className="section wrap">
          <SecHead eyebrow="The reason" title="The reason we do this" />
          <div className="names">{t.reason.map((name) => <div key={name}><i aria-hidden="true">{initials(name)}</i><b>{name}</b></div>)}</div>
        </div>
      )}

      <div className="section wrap">
        <nav className="u-nav" aria-label="More teams">
          {nav.map((x, k) => (
            <a key={x.id} href={'#' + x.id} style={{ '--c': x.color, '--ci': x.ink }}>
              <small>{k ? (unit ? 'Next unit →' : 'Then meet →') : (unit ? '← Previous unit' : '← Also meet')}</small><b>{x.name}</b>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
