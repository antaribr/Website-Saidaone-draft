import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BY_ID, UNITS, ageText } from './data.js';
import { Icon, Trail, Cta, reduced } from './ui.jsx';
import './styles.css';

// Each page is its own chunk. After the first paint every chunk is fetched in the background,
// so moving between pages never waits on the network.
const loaders = {
  home: () => import('./pages/Home.jsx'), about: () => import('./pages/About.jsx'), history: () => import('./pages/History.jsx'),
  units: () => import('./pages/Units.jsx'), leaders: () => import('./pages/Leaders.jsx'), gallery: () => import('./pages/Gallery.jsx'),
  join: () => import('./pages/Join.jsx'), privacy: () => import('./pages/Privacy.jsx'), team: () => import('./pages/Team.jsx'),
};
const pages = Object.fromEntries(Object.entries(loaders).map(([k, f]) => [k, lazy(f)]));
const TITLES = { about: 'About us', history: 'History', units: 'Units', leaders: 'Leaders', gallery: 'Gallery', join: 'Join us', privacy: 'Privacy policy' };
const NAV = [['home', 'Home'], ['about', 'About us'], ['units', 'Units'], ['leaders', 'Leaders'], ['history', 'History'], ['gallery', 'Gallery']];
const isRoute = (id) => id in loaders || id in BY_ID;

function useRoute() {
  const read = () => { const h = decodeURIComponent(location.hash.slice(1)); return isRoute(h) && h !== 'team' ? h : 'home'; };
  const [id, setId] = useState(read);
  useEffect(() => {
    const on = () => { const h = location.hash.slice(1); if (!h || isRoute(h)) setId(read()); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return id;
}

function Header({ section }) {
  const [menu, setMenu] = useState(false), [drawer, setDrawer] = useState(false), [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(scrollY > 8);
    addEventListener('scroll', on, { passive: true });
    const close = () => { setMenu(false); setDrawer(false); };
    addEventListener('hashchange', close);
    return () => { removeEventListener('scroll', on); removeEventListener('hashchange', close); };
  }, []);
  const cur = (k) => (k === section ? 'page' : undefined);
  const logo = <a className="logo" href="#home" aria-label="Saida 1 home"><img className="logo-mark" src="img/lsa-logo.webp" alt="Lebanese Scout Association, South District, Saida One Group" width="524" height="160" /></a>;
  return (
    <>
      <header className={'site-header' + (scrolled ? ' is-scrolled' : '')} id="top">
        <div className="wrap nav">
          {logo}
          <ul className="nav-links">
            {NAV.map(([k, label]) => k === 'units' ? (
              <li key={k} className={'has-menu' + (menu ? ' is-open' : '')} onMouseEnter={() => setMenu(true)} onMouseLeave={() => setMenu(false)}>
                <button className={'nav-btn' + (section === k ? ' is-current' : '')} type="button" aria-expanded={menu} onClick={() => setMenu(!menu)}>Units <Icon n="down" /></button>
                <div className="menu">
                  {UNITS.map((t) => <a key={t.id} href={'#' + t.id} style={{ '--c': t.color }}><span className="swatch" /><span><b>{t.name}</b><span className="age">{ageText(t)}</span></span></a>)}
                  <a href="#units" className="all"><span className="swatch" style={{ background: `conic-gradient(${UNITS.map((u) => u.color)})` }} /><span><b>All units</b><span className="age">Compare every age group</span></span></a>
                </div>
              </li>
            ) : <li key={k}><a href={'#' + k} aria-current={cur(k)}>{label}</a></li>)}
          </ul>
          <a className="btn btn--sm nav-cta" href="#join">Join us <Trail /></a>
          <button className="burger" type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}><Icon n="menu" /></button>
        </div>
      </header>
      <div className={'drawer' + (drawer ? ' is-open' : '')} aria-hidden={!drawer}>
        <div className="drawer-top">{logo}<button className="close" type="button" aria-label="Close menu" onClick={() => setDrawer(false)}><Icon n="x" /></button></div>
        <nav>
          {NAV.map(([k, label]) => (
            <div key={k}>
              <a href={'#' + k} aria-current={cur(k)}>{label}</a>
              {k === 'units' && <div className="units-mini">{UNITS.map((t) => <a key={t.id} href={'#' + t.id} style={{ '--c': t.color, '--ci': t.ink }}>{t.name}<small>{ageText(t)}</small></a>)}</div>}
            </div>
          ))}
          <a href="#join" aria-current={cur('join')}>Join us</a>
        </nav>
      </div>
    </>
  );
}

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap foot">
      <div>
        <a href="#home"><img className="foot-logo" src="img/lsa-logo-white.webp" alt="Lebanese Scout Association, South District, Saida One Group" width="498" height="160" loading="lazy" /></a>
        <p>Empowering the youth of Saida through scout values and outdoor leadership since 1961.</p>
      </div>
      <div><h4>Explore</h4><ul>{[['about', 'About us'], ['units', 'Units'], ['leaders', 'Leaders'], ['history', 'History'], ['gallery', 'Gallery']].map(([k, l]) => <li key={k}><a href={'#' + k}>{l}</a></li>)}</ul></div>
      <div><h4>Visit</h4><ul><li><a href="#join">Join us</a></li><li><a href="#join">Location</a></li><li><a href="#about">Questions</a></li><li><a href="#privacy">Privacy policy</a></li></ul></div>
      <div>
        <h4>Stay connected</h4>
        {/* TODO: replace with the group's real Instagram and Facebook pages */}
        <div className="socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram"><Icon n="ig" /></a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook"><Icon n="fb" /></a>
        </div>
      </div>
    </div>
    <div className="wrap foot-bottom">
      <span>© {new Date().getFullYear()} Lebanese Scout Association – Saida 1. All rights reserved.</span>
      <a className="gone-home" href="#top"><Icon n="home" />Gone home · Back to top</a>
    </div>
  </footer>
);

function App() {
  const id = useRoute();
  const team = BY_ID[id];
  const Page = pages[team ? 'team' : id];
  const section = team ? (team.kind === 'unit' ? 'units' : 'leaders') : id;

  useEffect(() => {
    document.title = id === 'home' ? 'Saida 1 Scouts' : `${team ? team.name : TITLES[id]} · Saida 1 Scouts`;
    scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  useEffect(() => {
    // in-page anchors that are not pages (#finder, #top, #main) scroll instead of routing
    const click = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const h = a.getAttribute('href').slice(1);
      if (isRoute(h) && h !== location.hash.slice(1)) return;
      e.preventDefault();
      const el = h === 'top' || isRoute(h) ? null : document.getElementById(h);
      el ? el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }) : scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    };
    addEventListener('click', click);
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1200));
    idle(() => Object.values(loaders).forEach((f) => f()));
    return () => removeEventListener('click', click);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only">Skip to content</a>
      <Header section={section} />
      <main id="main" key={id} className="view">
        <Suspense fallback={<div className="page-loading" />}>
          <Page team={team} />
          {id !== 'join' && id !== 'privacy' && <Cta />}
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
