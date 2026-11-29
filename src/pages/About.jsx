import { UNITS } from '../data.js';
import { Icon, Eyebrow, SecHead, PageHead, Img } from '../ui.jsx';

const PILLARS = [
  ['users', 'Leadership', 'Develop essential leadership skills through team challenges, community projects and peer mentorship. Every scout leads something before they leave us.'],
  ['mountain', 'Adventure', "Experience outdoor adventures in Lebanon's mountains and coast through camping, hiking and survival skills."],
  ['heart', 'Service', 'Make a real impact through community service projects that strengthen Saida and support those in need.'],
];
const METHOD = ['Scout Promise and Law', 'Learning by doing', 'The team (patrol) system', 'A symbolic framework for each age', 'Personal progression', 'Nature and the outdoors', 'Support from adult leaders', 'Community involvement'];
const WEEK = [
  ['3:00 PM', 'Gathering', 'Units line up, uniforms are checked and the flag goes up.'],
  ['3:15 PM', 'Unit programme', 'Each unit splits off for its own activity, badge work or project.'],
  ['4:15 PM', 'Games and skills', 'Knots, first aid, navigation or a big game in the yard.'],
  ['4:50 PM', 'Closing circle', 'Announcements, a song and everyone heads home by five.'],
];
const FAQ = [
  ['Where and when do you meet?', 'Every Saturday from 3:00 to 5:00 PM in Saida, in the National Evangelical School area. Camps and trips are announced to families in advance.'],
  ['What age can my child join?', 'From 4 years old. Beavers take ages 4 to 6, Cubs 7 to 11, Boy Scouts and Girl Scouts 11 to 15, and Pioneers and Rovers 16 to 18. Use the unit finder on the home page to see where your child fits.'],
  ['Who looks after the children?', 'Our leaders are certified mentors dedicated to the Scouting method, ensuring a safe and adventurous environment for all age groups. Each unit has a unit leader and assistants.'],
  ['What does my child need?', 'For the first few meetings, just comfortable clothes and a water bottle. Ask the unit leader about the uniform, scarf and membership when you visit.'],
  ['Can adults get involved?', 'Yes. Former scouts, parents and anyone who wants to give back can join as a volunteer or train as a leader. Choose "Become a leader" on the join form.'],
];

export default function About() {
  return (
    <>
      <PageHead eyebrow="About Saida 1" title={<>Building a lovely<br />community since 1961.</>}
        lede="Saida 1 scouts learn leadership, teamwork and community service through hands-on outdoor adventures in the mountains of Lebanon. We're dedicated to developing confident, responsible youth who serve their communities." />
      <div className="section wrap">
        <div className="cards-3">{PILLARS.map(([ic, h, p]) => <article key={h} className="card"><span className="ic"><Icon n={ic} /></span><h3 className="h-sm">{h}</h3><p>{p}</p></article>)}</div>
      </div>
      <div className="section wrap">
        <div className="split">
          <div className="split-photo"><Img name="opening-2" alt="Scouts standing in formation under the trees at a monthly group opening" sizes="(max-width: 860px) 100vw, 600px" /></div>
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="h-lg">One group, six units, one city.</h2>
            <p className="lede">Saida 1 is a member group of the Lebanese Scout Association. We take children from age four and walk with them until they are ready to lead others. Each age has its own unit, its own leaders and its own programme, and the whole group gathers every month to open the season together.</p>
            <div className="ladder" aria-label="Units by age">
              {UNITS.map((t) => <a key={t.id} href={'#' + t.id} style={{ '--c': t.color }}><i style={{ height: 40 + (t.age[1] - 3) * 9 }} /><b>{t.name}</b><span>{t.age[0]}–{t.age[1]}</span></a>)}
            </div>
          </div>
        </div>
      </div>
      <div className="section wrap">
        <div className="method">
          <span className="eyebrow">The Scout Method</span>
          <blockquote>Scouting is a way of learning, not a subject. These are the eight elements every unit at Saida 1 works with, from Beavers to Rovers.</blockquote>
          <ol>{METHOD.map((m) => <li key={m}>{m}</li>)}</ol>
        </div>
      </div>
      <div className="section wrap">
        <SecHead eyebrow="A typical Saturday" title="Two hours that shape a week" />
        <div className="week">{WEEK.map(([time, h, p]) => <div key={time}><time>{time}</time><h3 className="h-sm">{h}</h3><p>{p}</p></div>)}</div>
      </div>
      <div className="section wrap">
        <SecHead eyebrow="Questions from parents" title="Before you visit" />
        <div className="faq">{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    </>
  );
}
