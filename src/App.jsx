import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Clapperboard, Menu, Moon, Pause, Play, Sparkles, Sun, X } from 'lucide-react';
import './App.css';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import Starfield from './components/Starfield';
import Drop from './components/Drop';
import Intro from './components/Intro';
import MSLogo from './components/MSLogo';        
import ResumeModal from './components/ResumeModal';
import { experience, workPages } from './data/site';
import { still, toggleMotion } from './motion';
import { useAutoplay, useSwap } from './useSwap';

// Scrolling goes through a scene's `steps` before it moves to the next scene.
// `swap` is how a scene takes over the screen (see SWAPS in App.css).
const SCENES = [
  { id: 'home', label: 'Home', Scene: Hero, swap: 'zoom' },
  { id: 'work', label: 'Work', Scene: Portfolio, swap: 'zoom', steps: workPages.length },
  { id: 'experience', label: 'Experience', Scene: Experience, swap: 'cube', steps: experience.length },
  { id: 'skills', label: 'Skills', Scene: Skills, swap: 'spin' },
  { id: 'about', label: 'About', Scene: About, swap: 'flip' },
  { id: 'contact', label: 'Contact', Scene: Contact, swap: 'zoom' },
];
const STEPS = SCENES.flatMap(({ id, steps = 1 }, scene) =>
  Array.from({ length: steps }, (_, step) => ({ id: step ? `${id}-${step + 1}` : id, scene, step })));
const IDS = STEPS.map((s) => s.id);

function App() {
  const [intro, setIntro] = useState(still ? 'done' : 'play');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [touring, setTouring] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [at, from, go] = useSwap(IDS, showResume || menuOpen || intro !== 'done');
  const { scene: current, step } = STEPS[at];
  const last = from < 0 ? -1 : STEPS[from].scene;
  const playing = intro === 'play';
  const { swap } = SCENES[Math.max(current, last)];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Introduction: 'play', then 'open' (the camera flies through the word), then 'done'.
  const openSite = useCallback(() => setIntro('open'), []);
  useEffect(() => {
    if (intro !== 'open') return undefined;
    const timer = setTimeout(() => setIntro('done'), 1200);
    return () => clearTimeout(timer);
  }, [intro]);

  // Play: the site swaps through its scenes by itself until the visitor takes over.
  useAutoplay(touring && !showResume && !menuOpen, 7000, () => (at === IDS.length - 1 ? setTouring(false) : go(at + 1)));
  useEffect(() => {
    if (!touring) return undefined;
    const stop = (e) => { if (e.type === 'wheel' || !e.target.closest?.('.play-btn')) setTouring(false); };
    const names = ['wheel', 'pointerdown', 'keydown'];
    names.forEach((n) => window.addEventListener(n, stop, { passive: true }));
    return () => names.forEach((n) => window.removeEventListener(n, stop));
  }, [touring]);

  return (
    <>
      <div id="page" className={`on-${SCENES[current].id} ${playing ? 'intro-on' : ''}`} style={{ '--dir': current >= last ? 1 : -1 }}>
        <div className="ambient" aria-hidden="true"><i /><i /><i /></div>
        {!playing && <Starfield scene={at} cruise={0.04} />}

        <header className="site-header">
          <a className="brand" href="#home"><MSLogo /> Mijash Sunar</a>
          <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Main">
            {SCENES.slice(1).map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={SCENES[current].id === id ? 'true' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <button type="button" className="btn btn-small" onClick={() => setShowResume(true)}>View CV</button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        <main className="stage" data-swap={swap}>
          {SCENES.map(({ id, label, Scene }, i) => {
            const state = playing ? '' : i === current ? 'active' : i === last ? 'leaving' : '';
            return (
              <section key={id} id={`scene-${id}`} className={`scene ${state} ${last < 0 ? 'opening-scene' : ''}`} aria-label={label} inert={playing || i !== current}>
                <div className="scene-inner">
                  <Scene active={!playing && i === current} step={i === current ? step : i === last ? STEPS[from].step : 0} onViewResume={() => setShowResume(true)} />
                </div>
              </section>
            );
          })}
        </main>

        {last >= 0 && !playing && (
          <div className="title-card" key={`${last}-${current}`} aria-hidden="true">
            <Drop /><i className="portal-rim" /><p>{SCENES[current].label}</p>
          </div>
        )}

        <div className="player">
          {!still && (
            <button type="button" className="play-btn" onClick={() => setTouring(!touring)} aria-label={touring ? 'Pause' : 'Play the whole site by itself'}>
              {touring ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
              <span>{touring ? 'Pause' : 'Play'}</span>
            </button>
          )}
          <nav className="timeline" aria-label="Scenes">
            {SCENES.map(({ id, label, steps = 1 }, i) => (
              <a key={id} href={`#${id}`} style={{ '--seen': i < current ? 1 : i > current ? 0 : (step + 1) / steps }} aria-current={i === current ? 'true' : undefined}>
                <span>{label}</span><b><i /></b>
              </a>
            ))}
          </nav>
          {at === 0 && <span className="scroll-cue">Scroll to explore</span>}
          {!still && (
            <button type="button" className="icon-btn" onClick={() => setIntro('play')} aria-label="Watch the introduction again" title="Watch the introduction again">
              <Clapperboard size={18} />
            </button>
          )}
          <button type="button" className={`icon-btn motion-btn ${still ? 'off' : ''}`} onClick={toggleMotion} aria-pressed={!still} aria-label="Animations" title={still ? 'Turn animations on' : 'Turn animations off'}><Sparkles size={18} /></button>
          <button type="button" className="icon-btn" disabled={at === 0} onClick={() => go(at - 1)} aria-label="Previous"><ArrowUp size={18} /></button>
          <button type="button" className="icon-btn next" disabled={at === IDS.length - 1} onClick={() => go(at + 1)} aria-label="Next"><ArrowDown size={18} /></button>
        </div>
      </div>

      {intro !== 'done' && <Intro opening={intro === 'open'} onFinish={openSite} />}
      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}
    </>
  );
}

export default App;
