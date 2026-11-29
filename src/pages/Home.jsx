import { useEffect, useRef, useState } from 'react';
import { BY_ID, TEAM_ORDER, HERO_SLIDES, PHOTOS, LEADER_COUNT, MEETING, MEETING_TIME, ageText } from '../data.js';
import { Icon, Trail, Eyebrow, SecHead, Img, Grp, Topo, Shots, nextMeeting, reduced } from '../ui.jsx';

const SLIDE_MS = 6500;
const WORDS = [['lead', '#e47534'], ['explore', '#26a44f'], ['serve', '#da6bff'], ['belong', '#fef84d'], ['be prepared', '#b91111']];
const PROGRESS = ['--u1', '--u3', '--u5', '--u2', '--u4'];

/* setInterval that pauses when `on` is false */
function useTick(fn, ms, on = true) {
  const cb = useRef(fn); cb.current = fn;
  useEffect(() => { if (!on) return; const t = setInterval(() => cb.current(), ms); return () => clearInterval(t); }, [ms, on]);
}

function Hero() {
  const [at, setAt] = useState(0), [word, setWord] = useState(0), [paused, setPaused] = useState(reduced), [now, setNow] = useState(new Date());
  useTick(() => setAt((i) => (i + 1) % HERO_SLIDES.length), SLIDE_MS, !paused);
  useTick(() => setWord((i) => (i + 1) % WORDS.length), 2400, !reduced);
  useTick(() => setNow(new Date()), 30000);
  const m = nextMeeting(now), ms = m.start - now;
  const pad = (n) => String(n).padStart(2, '0');
  const hold = { onPointerEnter: () => setPaused(true), onPointerLeave: () => setPaused(reduced), onFocus: () => setPaused(true), onBlur: () => setPaused(reduced) };
  return (
    <div className={'hero' + (paused ? ' paused' : '')}>
      {HERO_SLIDES.map(([f, , , pos], i) => (
        <div key={f} className={'h-slide' + (i === at ? ' is-on' : '')} aria-hidden="true">
          {Math.abs(i - at) <= 1 || i === 0 ? <Img name={f} pos={pos} eager={i === 0} /> : null}
        </div>
      ))}
      <div className="wrap h-inner">
        <div className="h-copy">
          <Eyebrow>Lebanese Scout Association · Saida One Group · Since 1961</Eyebrow>
          <h1 className="h-xl">Leaders and<br />legacy.</h1>
          <p className="h-rot">We help young people <span key={word} className="rot-word" style={{ '--rc': WORDS[word][1] }}>{WORDS[word][0]}</span></p>
          <p className="lede">Every Saturday, 120 scouts aged 4 to 18 meet in Saida to learn leadership, serve their city and get outdoors with the Lebanese Scout Association.</p>
          <div className="actions">
            <a className="btn btn--light" href="#finder">Find your unit <Trail /></a>
            <a className="btn btn--ghost" href="#about">About us</a>
          </div>
        </div>
        <aside className="h-card glass" aria-label="Next meeting">
          <span className="k">Next meeting</span>
          {m.live
            ? <div className="count live"><span><b>Happening now</b>until {MEETING.end}</span></div>
            : <div className="count"><span><b>{Math.floor(ms / 864e5)}</b>days</span><span><b>{pad(Math.floor(ms / 36e5) % 24)}</b>hrs</span><span><b>{pad(Math.floor(ms / 6e4) % 60)}</b>min</span></div>}
          <p className="h-when">{m.label}, {MEETING_TIME}</p>
          <p className="h-where"><Icon n="pin" />Saida · National Evangelical School area</p>
          <span className="stripe" aria-hidden="true" />
          <a className="btn btn--light btn--sm" href="#join">Plan your first visit <Trail /></a>
        </aside>
      </div>
      <div className="wrap h-bar" {...hold}>
        <div className="thumbs" role="group" aria-label="Choose a photo">
          {HERO_SLIDES.map(([f, t, sub, pos], i) => (
            <button key={f} type="button" className="thumb glass" aria-pressed={i === at} aria-label={'Show photo: ' + t} onClick={() => setAt(i)} style={{ '--pc': `var(${PROGRESS[i]})` }}>
              <Img name={f} pos={pos} sizes="56px" /><span><b>{t}</b>{sub}</span><i key={i === at ? at : 'x'} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ to, suffix = '', label }) {
  const ref = useRef(), [n, setN] = useState(to);
  useEffect(() => {
    if (reduced) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 1400); setN(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [to]);
  return <div className="stat" ref={ref}><b>{n}{suffix}</b><span>{label}</span></div>;
}

/* Find your unit: an age slider that shows the unit, its leaders and their photo. */
const TEAM_AGE = { beavers: 5, cubs: 9, 'boy-scouts': 13, 'girl-scouts': 13, pioneers: 17, rovers: 17, 'group-leaders': 19, administration: 19 };
const teamsFor = (a) => (a <= 6 ? ['beavers'] : a <= 10 ? ['cubs'] : a <= 15 ? ['boy-scouts', 'girl-scouts'] : a <= 18 ? ['rovers', 'pioneers'] : ['group-leaders', 'administration']);
const bandOf = (a) => (a <= 15 ? 11 : a <= 18 ? 16 : 19);

function Finder() {
  const [age, setAge] = useState(9), [pick, setPick] = useState({ 11: 'boy-scouts', 16: 'rovers', 19: 'group-leaders' });
  const opts = teamsFor(age), id = opts.includes(pick[bandOf(age)]) ? pick[bandOf(age)] : opts[0], t = BY_ID[id];
  const choose = (tid, a = age) => setPick((p) => ({ ...p, [bandOf(a)]: tid }));
  return (
    <div className="section wrap" id="finder">
      <SecHead eyebrow="Find your unit · Meet its leaders" title="How old is your scout?" link={['#leaders', 'All leaders']}
        lede="Slide to an age to see which unit they join and the leaders who will be waiting for them on Saturday. Or pick a team below." />
      <div className="finder" style={{ '--unit': t.color, '--unit-ink': t.ink }}>
        <Topo alpha={0.16} />
        <div className="finder-copy">
          <div className="finder-age"><output htmlFor="age">{age >= 19 ? '19+' : age}</output><span>years<br />old</span></div>
          <div>
            <label className="sr-only" htmlFor="age">Age</label>
            <input className="range" id="age" type="range" min="4" max="19" value={age} onChange={(e) => setAge(+e.target.value)} />
            <div className="ticks" aria-hidden="true"><span>4</span><span>7</span><span>11</span><span>15</span><span>18</span><span>Leaders</span></div>
          </div>
          <div className="finder-result" aria-live="polite">
            <Eyebrow>{t.kind === 'unit' ? ageText(t) : 'Adults · ' + ageText(t)}</Eyebrow>
            <h3>{t.name}</h3>
            {opts.length > 1 && <div className="pair">{opts.map((o) => <button key={o} type="button" aria-pressed={o === id} onClick={() => choose(o)}>{BY_ID[o].name}</button>)}</div>}
            <p>{t.blurb}{t.kind !== 'unit' && ' Too old for a youth unit? Volunteer and train as a leader.'}</p>
            <ul className="names-list" aria-label="Leaders">{t.leaders.map(([a, n]) => <li key={n}><small>{a}</small> <b>{n}</b></li>)}</ul>
          </div>
          <a className="btn" href={'#' + t.id}>Meet the {t.name} <Trail /></a>
        </div>
        <div className="stage"><div className="disc" /><Grp key={t.id} t={t} /></div>
      </div>
      <div className="chips" role="group" aria-label="Choose a team">
        {TEAM_ORDER.map((tid) => (
          <button key={tid} type="button" aria-pressed={tid === id} style={{ '--c': BY_ID[tid].color }} onClick={() => { setAge(TEAM_AGE[tid]); choose(tid, TEAM_AGE[tid]); }}>
            <i />{BY_ID[tid].name}
          </button>
        ))}
      </div>
    </div>
  );
}

const MARQUEE = ['Leadership', 'Adventure', 'Service', 'Friendship', 'Be prepared', 'Saida first'];
const TILES = [
  ['t1', 'legacy', 'Since 1961', 'A legacy of trust', 'Proudly part of the Lebanese Scout Association, bringing nearly a century of proven youth development to our community.', 'Scouts in uniform gathered in rows outside the school'],
  ['t2', 'heart-for-saida', 'Our city', 'Heart for Saida', "We don't just live in this city, we look after it. Clean-ups, fundraisers and service days keep our scouts close to their neighbours.", 'The old stone sea castle of Saida beside the harbour'],
  ['t3', 'friendships', 'For life', 'Lifelong friendships', 'Patrols become families. The people you camp with at twelve are the people you call at thirty.', 'A group of smiling scouts in red scarves'],
  ['t4', 'campfire', 'Learn by doing', 'Real-world skills', 'We take learning beyond the classroom. From outdoor survival to event planning, our scouts build confidence through hands-on challenges.', 'Scouts gathered around a large campfire at night', '50% 68%'],
];

export default function Home() {
  return (
    <>
      <Hero />
      <div className="marquee" aria-hidden="true">
        <div>{[...MARQUEE, ...MARQUEE].map((w, i) => <span key={i} style={{ '--c': `var(--u${(i % 6) + 1})` }}>{w}</span>)}</div>
      </div>
      <div className="section wrap">
        <div className="stats">
          <Stat to={60} suffix="+" label="Years active" /><Stat to={120} label="Members" /><Stat to={LEADER_COUNT} label="Leaders" /><Stat to={15} suffix="k" label="Impact hours" />
        </div>
      </div>
      <div className="section wrap">
        <SecHead eyebrow="Why Saida 1?" title="Shaping character. Building community. Inspiring leaders." link={['#about', 'More about us']} />
        <div className="bento">
          {TILES.map(([cls, img, tag, h, p, alt, pos]) => (
            <article key={cls} className={'tile ' + cls} tabIndex="0">
              <Img name={img} alt={alt} pos={pos} sizes={cls === 't4' ? '100vw' : '(max-width: 860px) 100vw, 60vw'} />
              <div className="tile-body"><span className="tag">{tag}</span><h3>{h}</h3><p>{p}</p></div>
            </article>
          ))}
        </div>
      </div>
      <Finder />
      <div className="section wrap">
        <SecHead eyebrow="Scout life gallery" title="Camps, meetings and the moments in between" link={['#gallery', 'View gallery']}
          lede="A glimpse into our seasonal camps, weekly meetings and the impact we create in Saida and beyond." />
        <Shots items={PHOTOS.slice(0, 6)} className="grid-3" />
      </div>
    </>
  );
}
