import { FileText, Mail } from 'lucide-react';
import photo from '../assets/mijash.webp';
import Counter from './Counter';
import { Chars, Words } from './Reveal';
import Tilt from './Tilt';
import { profile, stack, stats } from '../data/site';

const INTRO =
  'I lead the import, export and integration work on Splitgrid, a live fintech platform in Sweden. I have also designed, built and launched more than 20 websites for hospitals, schools and businesses in Nepal, and I teach web development and AI tools.';

const Hero = ({ active, onViewResume }) => (
  <div className="hero">
    <div className="hero-text">
      <h1><Chars text="Mijash" /> <Chars text="Sunar" start={6} className="glow" /></h1>
      <p className="hero-role"><Words text="Software engineer and tech lead in Pokhara, Nepal" delay={0.5} /></p>
      <ul className="tags">
        {stack.map((s, i) => <li className="e pop" key={s} style={{ '--i': 6 + i }}>{s}</li>)}
      </ul>
      <p className="hero-intro"><Words text={INTRO} delay={0.9} /></p>
      <div className="hero-actions">
        <a className="btn btn-primary e pop" style={{ '--i': 15 }} href="#work">See my work</a>
        <button type="button" className="btn e pop" style={{ '--i': 16 }} onClick={onViewResume}><FileText size={17} aria-hidden="true" /> View CV</button>
        <a className="btn e pop" style={{ '--i': 17 }} href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" /> Email me</a>
      </div>
    </div>
    <div className="hero-photo e" style={{ '--i': 2, '--x': '45vw', '--ry': '-95deg', '--z': '-500px', '--y': '0px' }}>
      <span className="ring" aria-hidden="true" /><span className="ring ring-2" aria-hidden="true" />
      <Tilt><img src={photo} alt="Mijash Sunar" width="882" height="1024" fetchPriority="high" /></Tilt>
    </div>
    <dl className="stats">
      {stats.map((s, i) => (
        <div className="e" key={s.label} style={{ '--i': 18 + i * 1.5, '--rx': '-80deg' }}>
          <dt>{s.label}</dt>
          <dd className={s.to ? 'stat-number' : ''}>{s.to ? <Counter to={s.to} suffix={s.suffix} run={active} /> : s.value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default Hero;
