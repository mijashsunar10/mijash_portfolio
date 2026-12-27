import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Drop from './Drop';
import { Chars } from './Reveal';

// Two screens: [lines, how long it stays (ms), its two small touches of colour]
const SCREENS = [
  [['Welcome to'], 800, '#1fd9a0', '#2f7bff'],
  [['Mijash Sunar’s', 'portfolio'], 1150, '#1fd9a0', '#f2b705'],
];
const LAST = SCREENS.length - 1;
const DIVE_MS = 1100;
const SHARP = 2.5; // the text is drawn this much larger for the flight, so it stays sharp

// Where the hole inside the middle "o" of "portfolio" is on the screen.
const findHole = (word) => {
  const box = word.querySelectorAll('.chars:last-child .char')[5].getBoundingClientRect();
  const style = getComputedStyle(word);
  const size = parseFloat(style.fontSize);
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
  const m = ctx.measureText('o');
  const baseline = box.top + (box.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
  const stroke = size * 0.1;
  return {
    x: box.left + box.width / 2,
    y: baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    rx: (m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / 2 - stroke,
    ry: (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 2 - stroke,
  };
};

// "Welcome to Mijash Sunar’s portfolio", then the camera flies through the "o"
// and the main page is on the other side. Escape or the button skips the words.
const Intro = ({ opening, onFinish }) => {
  const [step, setStep] = useState(-1);
  const root = useRef(null);
  const shown = opening ? LAST : step;

  // Start once the heading font is there, or after a second without it.
  useEffect(() => {
    let live = true;
    const begin = () => live && setStep((s) => Math.max(s, 0));
    document.fonts.load('700 100px "Space Grotesk"').then(begin, begin);
    const timer = setTimeout(begin, 1000);
    return () => { live = false; clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (opening || step < 0) return undefined;
    // Count from when the text is really on the screen, so a slow computer never skips it.
    // It never waits more than half a second for that.
    let timer;
    const next = () => (step === LAST ? onFinish() : setStep(step + 1));
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => { timer = setTimeout(next, SCREENS[step][1]); });
    });
    const latest = setTimeout(next, SCREENS[step][1] + 500);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); clearTimeout(latest); };
  }, [step, opening, onFinish]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onFinish(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onFinish]);

  useLayoutEffect(() => {
    if (!opening) return undefined;
    const el = root.current;
    const word = el.querySelector('.beat:last-of-type p');
    el.getAnimations({ subtree: true }).forEach((a) => a.finish());
    const { x, y, rx, ry } = findHole(word);
    word.style.fontSize = `${parseFloat(getComputedStyle(word).fontSize) * SHARP}px`;
    const big = findHole(word);
    const box = word.getBoundingClientRect();
    word.style.willChange = 'transform'; // scale the drawn word instead of redrawing huge letters
    word.style.transformOrigin = `${big.x - box.left}px ${big.y - box.top}px`;
    const { innerWidth: w, innerHeight: h } = window;
    const reach = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const zoom = Math.log((reach / Math.min(rx, ry)) * 1.1);
    const start = performance.now();
    let frame;
    const draw = (now) => {
      const t = Math.min(1, Math.max(0, now - start) / DIVE_MS);
      const scale = Math.exp(zoom * t ** 1.7);
      const open = Math.min(1, t / 0.14) * scale;
      const [a, b] = [rx * open, ry * open];
      word.style.transform = `translate(${x - big.x}px, ${y - big.y}px) scale(${scale / SHARP})`;
      el.style.clipPath = `path(evenodd, "M0 0H${w}V${h}H0Z M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z")`;
      if (t < 1) frame = requestAnimationFrame(draw);
    };
    draw(start); // now, so the enlarged text is never seen at full size
    return () => cancelAnimationFrame(frame);
  }, [opening]);

  return (
    <div className={`intro ${opening ? 'opening' : ''}`} ref={root}>
      <p className="sr-only">Welcome to Mijash Sunar’s portfolio</p>
      <div aria-hidden="true">
        {SCREENS.map(([lines, , accent, accent2], i) => i <= shown && i >= (opening ? LAST : shown - 1) && (
          <div key={lines[0]} className={`beat ${i < shown ? 'past' : ''}`} style={{ '--accent': accent, '--accent-2': accent2 }}><Drop /><p>{lines.map((line, l) => <Chars key={line} text={line} start={l * 9} />)}</p></div>
        ))}
      </div>
      <button type="button" className="film-skip" onClick={onFinish}>Skip intro</button>
    </div>
  );
};

export default Intro;
