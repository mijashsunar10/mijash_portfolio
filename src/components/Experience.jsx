import { experience } from '../data/site';
import { usePrevious } from '../useSwap';
import { Chars } from './Reveal';

const Job = ({ job, state }) => (
  <article className={`panel job-${state}`} inert={state === 'old'}>
    <h3><Chars text={job.role} /></h3>
    <p className="meta">{job.company}, {job.place}. {job.date}</p>
    <ul className="points">
      {job.points.map((p, i) => <li className="e" key={p} style={{ '--i': 3 + i * 1.6, '--x': '120px', '--y': '0px' }}>{p}</li>)}
    </ul>
  </article>
);

// Scrolling moves through the jobs one at a time (`step`).
const Experience = ({ active, step }) => {
  const old = usePrevious(step, active);
  return (
    <div className="career">
      <h2><Chars text="Experience" /></h2>
      <ol className="career-list">
        {experience.map((j, i) => (
          <li className="e" key={j.company} style={{ '--i': 2 + i * 1.6, '--x': '-50vw', '--y': '0px', '--ry': '70deg' }}>
            <a href={i ? `#experience-${i + 1}` : '#experience'} aria-current={i === step ? 'step' : undefined}>
              <span>{j.date}</span><strong>{j.company}</strong>
            </a>
          </li>
        ))}
      </ol>
      <div className="career-stage e" data-dir={old > step ? -1 : 1} style={{ '--i': 4, '--x': '50vw', '--y': '0px', '--ry': '-70deg' }}>
        {old >= 0 && <Job key={old} job={experience[old]} state="old" />}
        <Job key={step} job={experience[step]} state="now" />
      </div>
    </div>
  );
};

export default Experience;
