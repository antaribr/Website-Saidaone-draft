import { useEffect, useRef, useState } from 'react';
import { HISTORY } from '../data.js';
import { PageHead, Img } from '../ui.jsx';

export default function History() {
  const ref = useRef(), [p, setP] = useState(0);
  useEffect(() => { // fill the trail line as the visitor scrolls
    const on = () => { const r = ref.current.getBoundingClientRect(); setP(Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height))); };
    on(); addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <PageHead eyebrow="Saida 1 history" title={<>Marking the milestones<br />that defined us.</>}
        lede="From the founding of the Lebanese Scout Association to the scouts on our field this Saturday. Scroll down the trail." />
      <div className="section wrap">
        <div className="timeline" ref={ref}>
          <div className="tl-bar" style={{ height: p * 100 + '%' }} />
          {HISTORY.map(([yr, t, text, img], i) => (
            <div key={yr} className={'tl-item' + ((i + 0.5) / HISTORY.length <= p ? ' lit' : '')}>
              <div className="pin" />
              <article><span className="yr">{yr}</span><h3>{t}</h3><p>{text}</p>{img && <Img name={img} alt={t} sizes="(max-width: 760px) 90vw, 560px" />}</article>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
