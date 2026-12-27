import { awards, education } from '../data/site';
import { Chars, Words } from './Reveal';
import Tilt from './Tilt';

const TEXT = [
  'I’m a full-stack developer who works mostly with Next.js and the MERN stack. My main job is on a fintech platform in daily use, where I work with real payment and stock data.',
  'I also build websites for hospitals, schools and businesses in Nepal. I handle those projects from the first conversation to launch: requirements, design, development and deployment.',
  'Teaching is the other part of my work. At Niti Academy I teach web development, digital marketing and basic SEO, and I have trained insurance staff and school students to use AI tools.',
];

const Records = ({ title, items, from }) => (
  <div className="e" style={from}>
    <Tilt>
      <div className="panel">
        <h3>{title}</h3>
        <ul className="records">
          {items.map((r, i) => (
            <li className="e" key={r.title} style={{ '--i': 9 + i * 2, '--x': '80px', '--y': '0px' }}>
              <strong>{r.title}</strong><span className="meta">{r.org}{r.date && `, ${r.date}`}</span>
            </li>
          ))}
        </ul>
      </div>
    </Tilt>
  </div>
);

const About = () => (
  <div className="about">
    <div className="about-text">
      <h2><Chars text="About me" /></h2>
      {TEXT.map((p, i) => <p key={p}><Words text={p} delay={0.35 + i * 0.4} /></p>)}
    </div>
    <div className="about-side">
      <Records title="Awards" items={awards} from={{ '--i': 5, '--x': '45vw', '--ry': '-110deg', '--y': '-20vh' }} />
      <Records title="Education" items={education} from={{ '--i': 7, '--x': '45vw', '--ry': '-110deg', '--y': '20vh' }} />
    </div>
  </div>
);

export default About;
