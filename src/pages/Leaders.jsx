import { BY_ID, TEAM_ORDER, LEADER_COUNT, ageText } from '../data.js';
import { SecHead, PageHead, Grp } from '../ui.jsx';

export default function Leaders() {
  return (
    <>
      <PageHead eyebrow="Leaders" title={<>{LEADER_COUNT} volunteers.<br />One promise.</>}
        lede="Our leaders are certified mentors dedicated to the Scouting method, ensuring a safe and adventurous environment for all age groups." />
      <div className="section wrap">
        <SecHead eyebrow="Leadership teams" title="Choose a team" />
        <div className="teams">
          {TEAM_ORDER.map((id) => { const t = BY_ID[id]; return (
            <a key={id} className="team" href={'#' + id} style={{ '--c': t.color }}>
              <div className="top"><Grp t={t} sizes="(max-width: 460px) 90vw, 280px" /></div>
              <div className="bd"><span className="k-mono">{ageText(t)}</span><h3>{t.name}</h3><ul>{t.leaders.map(([a, n]) => <li key={n}>{a} · {n}</li>)}</ul></div>
            </a>
          ); })}
        </div>
      </div>
    </>
  );
}
