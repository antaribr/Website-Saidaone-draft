import { useEffect, useState } from 'react';
import { BY_ID, UNITS, FORM_ENDPOINT, MEETING, MEETING_TIME } from '../data.js';
import { Icon, Trail, PageHead, join } from '../ui.jsx';

const teamsFor = (a) => (a <= 6 ? ['beavers'] : a <= 10 ? ['cubs'] : a <= 15 ? ['boy-scouts', 'girl-scouts'] : ['rovers', 'pioneers']);
function suggest(a) {
  if (!a || a < 3) return null;
  if (a < 4) return { msg: 'Beavers start at age 4. Come back soon!' };
  if (a >= 19) return { msg: 'Too old for a youth unit, but perfect to become a leader.', id: 'leader' };
  const o = teamsFor(a);
  return { msg: `At ${a}, your scout fits the ${o.map((x) => BY_ID[x].name).join(' or ')}.`, id: o[0], color: BY_ID[o[0]].color };
}
const INFO = [
  ['pin', 'Our home', 'Saida, National Evangelical School area'],
  ['cal', 'Meeting schedule', `Every Saturday, ${MEETING_TIME}`],
  ['flag', 'Try it first', 'New scouts are welcome to attend a Saturday meeting before registering. Come ten minutes early and ask for the unit leader.'],
  ['hands', 'Adults welcome', 'Want to volunteer or train as a leader? Pick "Become a leader" in the form.'],
];

function Field({ id, label, err, children }) {
  return <div className={'field' + (err ? ' bad' : '')}><label htmlFor={id}>{label}</label>{children}{err && <span className="err">{err}</span>}</div>;
}

export default function Join() {
  const [preset] = useState(() => join.preset || ''); // unit picked via a "Join the X" button
  useEffect(() => { join.preset = null; }, []);
  const blank = { name: '', age: '', parent: '', email: '', phone: '', unit: preset, message: '' };
  const [d, setD] = useState(blank), [errs, setErrs] = useState({}), [touchedUnit, setTouchedUnit] = useState(!!preset), [done, setDone] = useState(null);
  const age = parseInt(d.age, 10), minor = age > 0 && age < 18, s = suggest(age);
  const set = (k) => (e) => {
    const v = e.target.value, next = { ...d, [k]: v };
    if (k === 'age' && !touchedUnit && suggest(parseInt(v, 10))?.id) next.unit = suggest(parseInt(v, 10)).id;
    if (k === 'unit') setTouchedUnit(true);
    setD(next);
  };

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (d.name.trim().length < 2) er.name = 'Please enter your full name.';
    if (!(age >= 3 && age <= 99)) er.age = 'Please enter an age between 3 and 99.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) er.email = 'Please enter an email like name@example.com.';
    if (!d.unit) er.unit = 'Please choose a unit, or "Become a leader".';
    if (minor && d.parent.trim().length < 2) er.parent = 'Scouts under 18 need a parent or guardian name.';
    setErrs(er);
    if (Object.keys(er).length) return document.getElementById('f-' + Object.keys(er)[0])?.focus();
    let sent = false;
    if (FORM_ENDPOINT) {
      try { sent = (await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) })).ok; } catch { sent = false; }
    }
    const first = d.name.trim().split(/\s+/)[0], who = d.unit === 'leader' ? 'group leader' : BY_ID[d.unit].name + ' leader';
    setDone({
      title: sent ? `You're on the list, ${first}!` : `Thanks, ${first}!`,
      text: sent ? `We'll be in touch at ${d.email} within a few days. In the meantime, come by on Saturday at ${MEETING.start} and ask for the ${who}.`
        : FORM_ENDPOINT ? `We couldn't send your application just now. Please try again later, or come by on Saturday at ${MEETING.start} and ask for the ${who}.`
          : `This form is in preview mode and isn't connected to an inbox yet, so nothing was sent. Come by on Saturday at ${MEETING.start} and ask for the ${who}.`,
    });
  }

  return (
    <>
      <PageHead eyebrow="Join us" title={<>Join the<br />adventure.</>}
        lede="Ready to embark on a journey of growth, friendship and service? Whether you're a young person looking for fun or an adult wanting to give back, there's a place for you in Saida 1." />
      <div className="section wrap">
        <div className="join-grid">
          <form className="form" noValidate onSubmit={submit}>
            {done ? (
              <div className="done">
                <span className="ic"><Icon n="check" /></span>
                <h2 className="h-md">{done.title}</h2>
                <p className="lede">{done.text}</p>
                <button className="btn btn--outline" type="button" onClick={() => { setD({ ...blank, unit: '' }); setTouchedUnit(false); setDone(null); }}>Submit another</button>
              </div>
            ) : (
              <>
                <div className="row">
                  <Field id="f-name" label="Name" err={errs.name}><input id="f-name" autoComplete="name" placeholder="Your full name" value={d.name} onChange={set('name')} /></Field>
                  <Field id="f-age" label="Age" err={errs.age}><input id="f-age" type="number" inputMode="numeric" min="3" max="99" placeholder="Enter age" value={d.age} onChange={set('age')} /></Field>
                </div>
                {s && <div className="suggest" style={{ '--c': s.color || 'var(--ink)' }}><i /><span>{s.msg}</span></div>}
                {minor && <Field id="f-parent" label="Parent or guardian" err={errs.parent}><input id="f-parent" placeholder="Parent or guardian's full name" value={d.parent} onChange={set('parent')} /></Field>}
                <div className="row">
                  <Field id="f-email" label="Email address" err={errs.email}><input id="f-email" type="email" autoComplete="email" placeholder="example@email.com" value={d.email} onChange={set('email')} /></Field>
                  <Field id="f-phone" label="Phone (optional)"><input id="f-phone" type="tel" autoComplete="tel" placeholder="+961 …" value={d.phone} onChange={set('phone')} /></Field>
                </div>
                <Field id="f-unit" label="Interested in" err={errs.unit}>
                  <select id="f-unit" value={d.unit} onChange={set('unit')}>
                    <option value="">Choose a unit…</option>
                    {UNITS.map((u) => <option key={u.id} value={u.id}>{u.name} (ages {u.age[0]}–{u.age[1]})</option>)}
                    <option value="leader">Become a leader or volunteer</option>
                  </select>
                </Field>
                <Field id="f-msg" label="Anything we should know? (optional)"><textarea id="f-msg" placeholder="Allergies, questions, how you heard about us…" value={d.message} onChange={set('message')} /></Field>
                <button className="btn" type="submit">Submit application <Trail /></button>
                <p className="fine">We only use your details to contact you about joining Saida 1.</p>
              </>
            )}
          </form>
          <div className="info-list">{INFO.map(([ic, b, p]) => <div key={b} className="info"><span className="ic"><Icon n={ic} /></span><div><b>{b}</b><p>{p}</p></div></div>)}</div>
        </div>
      </div>
    </>
  );
}
