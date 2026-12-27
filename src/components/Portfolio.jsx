import { useEffect } from 'react';
import { ArrowUpRight, Check, Mic, Video } from 'lucide-react';
import FlowArt from './FlowArt';
import { Chars } from './Reveal';
import Tilt from './Tilt';
import { logo, projects, shot, workPages } from '../data/site';
import { usePrevious } from '../useSwap';

const domain = (url) => new URL(url).hostname.replace(/^www\./, '');

// Small animated drawings for projects that have no public website.
const ART = {
  splitgrid: FlowArt,
  fetcher: () => (
    <ol className="art art-steps">
      {['Fetch stock from POS', 'Match the item', 'Link the agreement'].map((s, i) => (
        <li key={s} style={{ '--n': i }}><i><Check size={14} strokeWidth={3} aria-hidden="true" /></i>{s}</li>
      ))}
    </ol>
  ),
  story: () => (
    <div className="art art-story" aria-hidden="true">
      {[92, 74, 86, 48].map((w, i) => <i key={w} style={{ '--w': `${w}%`, '--n': i }} />)}
    </div>
  ),
  mental: () => (
    <div className="art art-call" aria-hidden="true">
      <div><Video size={30} strokeWidth={1.5} /></div>
      <div><Mic size={30} strokeWidth={1.5} /></div>
      <p><i /><i /><i /></p>
    </div>
  ),
  training: () => (
    <div className="art art-logos">
      <img src={logo('citizen')} alt="Citizen Life Insurance" width="92" height="92" />
      <img src={logo('naav')} alt="NAAV school" width="92" height="92" />
    </div>
  ),
};

const Picture = ({ p }) => {
  const Art = ART[p.id];
  if (Art) return <div className="picture dark"><Art /></div>;
  return (
    <div className="picture">
      {shot(p.id)
        ? <img src={shot(p.id)} alt={`${p.name} homepage`} />
        : <img className="logo-only" src={logo(p.id)} alt="" />}
    </div>
  );
};

const Card = ({ p }) => {
  const body = (
    <>
      <Picture p={p} />
      <div className="card-body">
        <h3>{p.name}</h3>
        <p>{p.desc}</p>
        {p.url && <span className="card-link">{domain(p.url)} <ArrowUpRight size={15} aria-hidden="true" /></span>}
      </div>
    </>
  );
  return (
    <Tilt>
      {p.url
        ? <a className="card" href={p.url} target="_blank" rel="noopener noreferrer">{body}</a>
        : <article className="card">{body}</article>}
    </Tilt>
  );
};

// One screen of cards. They fly out of a far-away pile, and leave past the camera.
const Deck = ({ list, state, dir }) => {
  const cols = list.length % 4 ? 3 : 4;
  const rows = Math.ceil(list.length / cols);
  return (
    <ul className={`deck deck-${state}`} data-dir={dir} inert={state === 'old'} style={{ '--cols': cols, '--rows': rows, '--phone-rows': Math.ceil(list.length / 2) }}>
      {list.map((p, i) => {
        const row = Math.floor(i / cols);
        const inRow = Math.min(cols, list.length - row * cols);
        const dx = (inRow - 1) / 2 - (i % cols);
        const dy = (rows - 1) / 2 - row;
        return <li key={p.id} style={{ '--n': i, '--dx': `${dx * 100}%`, '--dy': `${dy * 100}%`, '--turn-z': `${dx * 24 + (i % 2 ? 10 : -10)}deg` }}><Card p={p} /></li>;
      })}
    </ul>
  );
};

// Decode the pictures while the visitor is still on another scene, so the swap stays smooth.
const ready = projects.flatMap((p) => [shot(p.id), logo(p.id)]).filter(Boolean).map((src) => Object.assign(new Image(), { src }));

// Scrolling deals the next screen of cards (`step`).
const Portfolio = ({ active, step }) => {
  const old = usePrevious(step, active);
  const dir = old > step ? -1 : 1;
  const { title, list } = workPages[step];
  const before = workPages.slice(0, step).reduce((sum, page) => sum + page.list.length, 0);

  useEffect(() => { ready.forEach((img) => img.decode().catch(() => {})); }, []);

  return (
    <div className="work">
      <div className="work-head">
        <h2><Chars text="My work" /></h2>
        <p className="work-title" key={step}><Chars text={title} /></p>
        <p className="meta">{before + 1}–{before + list.length} of {projects.length}</p>
      </div>
      <div className="decks">
        {old >= 0 && <Deck key={old} list={workPages[old].list} state="old" dir={dir} />}
        <Deck key={step} list={list} state="now" dir={dir} />
      </div>
    </div>
  );
};

export default Portfolio;
