import { useEffect, useState } from 'react';
import { still } from '../motion';

// Counts up from 0 each time `run` turns true.
const Counter = ({ to, suffix = '', run }) => {
  const [value, setValue] = useState(to);
  useEffect(() => {
    if (!run || still) return undefined;
    let frame;
    const start = performance.now() + 700;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1300));
      setValue(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); setValue(to); };
  }, [run, to]);
  return <>{value}{suffix}</>;
};

export default Counter;
