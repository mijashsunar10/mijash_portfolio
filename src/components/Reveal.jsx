// Text that animates in each time its scene opens. Timing lives in App.css (.char, .word).
export const Chars = ({ text, start = 0, className = '' }) => (
  <span className={`chars ${className}`}>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">
      {text.split(' ').map((word, w, all) => {
        const offset = start + all.slice(0, w).join(' ').length;
        return (
          <span className="char-word" key={w}>
            {[...word].map((c, i) => <span className="char" key={i} style={{ '--n': offset + i }}>{c}</span>)}
          </span>
        );
      })}
    </span>
  </span>
);

export const Words = ({ text, delay = 0 }) =>
  text.split(' ').map((word, i) => (
    <span key={i}><span className="word" style={{ '--n': i, '--d': `${delay}s` }}>{word}</span>{' '}</span>
  ));
