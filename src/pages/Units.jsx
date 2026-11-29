import { UNITS, ageText } from '../data.js';
import { Trail, PageHead, Grp } from '../ui.jsx';

export default function Units() {
  return (
    <>
      <PageHead eyebrow="Our units" title={<>A unit for<br />every age.</>}
        lede="Each unit wears its own colour and follows a programme built for its age. Pick one to meet its leaders and see what a season looks like." />
      <div className="section wrap">
        <div className="unit-grid">
          {UNITS.map((t) => (
            <a key={t.id} className="unit-card" href={'#' + t.id} style={{ '--c': t.color, '--ci': t.ink }}>
              <span className="k-mono">{ageText(t)}</span><h3>{t.name}</h3><p>{t.blurb}</p>
              <span className="go"><Trail /></span><span className="disc" />
              <Grp t={t} sizes="(max-width: 600px) 80vw, 340px" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
