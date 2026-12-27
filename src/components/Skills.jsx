import { skills } from '../data/site';
import { Chars } from './Reveal';
import Tilt from './Tilt';

const Skills = () => (
  <div>
    <h2><Chars text="Skills" /></h2>
    <div className="skills">
      {skills.map((group, g) => (
        // The six cards start stacked in the middle, then burst out to their places.
        <div className="e burst" key={group.name} style={{ '--i': 3 + g, '--x': `${(1 - (g % 3)) * 100}%`, '--y': g < 3 ? '55%' : '-55%', '--r': `${(g - 2.5) * 34}deg`, '--z': '-900px' }}>
          <Tilt>
            <div className="panel">
              <h3>{group.name}</h3>
              <ul className="tags">
                {group.items.map((s, i) => <li className="e pop" key={s} style={{ '--i': 12 + g + i }}>{s}</li>)}
              </ul>
            </div>
          </Tilt>
        </div>
      ))}
    </div>
  </div>
);

export default Skills;
