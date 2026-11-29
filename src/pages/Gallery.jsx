import { useState } from 'react';
import { PHOTOS } from '../data.js';
import { PageHead, Shots } from '../ui.jsx';

const FILTERS = [['all', 'All photos'], ['camps', 'Camps'], ['events', 'Events'], ['life', 'Group life'], ['saida', 'Saida']];

export default function Gallery() {
  const [f, setF] = useState('all');
  return (
    <>
      <PageHead eyebrow="Saida 1 gallery" title={<>Scout life,<br />as it happened.</>}
        lede="Seasonal camps, weekly meetings and association events. Tap any photo to open it full screen, then use the arrow keys to move through them." />
      <div className="section wrap">
        <div className="filters" role="group" aria-label="Filter photos">
          {FILTERS.map(([k, label]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{label}</button>)}
        </div>
        <Shots key={f} items={PHOTOS.filter((p) => f === 'all' || p.c === f)} className="masonry" />
      </div>
    </>
  );
}
