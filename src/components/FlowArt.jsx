import { useEffect, useRef } from 'react';
import { logo } from '../data/site';

const SOURCES = ['Shopify', 'Zettle', 'Sitoo', 'Fortnox'];
const OUTPUTS = ['Settlements', 'Invoices', 'Reports'];

const Node = ({ x, y, label }) => (
  <g>
    <rect x={x} y={y - 19} width="124" height="38" rx="9" />
    <text x={x + 62} y={y + 5} textAnchor="middle">{label}</text>
  </g>
);

const FlowArt = () => {
  const svg = useRef(null);
  useEffect(() => {
    // The moving dots rest while the drawing is off screen.
    const el = svg.current;
    const observer = new IntersectionObserver(([e]) => (e.isIntersecting ? el.unpauseAnimations() : el.pauseAnimations()));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const paths = [
    ...SOURCES.map((_, i) => `M126 ${40 + i * 60} C 170 ${40 + i * 60}, 165 130, 208 130`),
    ...OUTPUTS.map((_, i) => `M412 130 C 455 130, 450 ${60 + i * 70}, 494 ${60 + i * 70}`),
  ];
  return (
    <svg ref={svg} className="flow" viewBox="-14 -20 648 300" role="img" aria-label="Shopify, Zettle, Sitoo and Fortnox connect to Splitgrid, which produces settlements, invoices and reports">
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} />
          <circle r="4">
            <animateMotion dur="2.6s" begin={`-${i * 0.37}s`} repeatCount="indefinite" path={d} />
          </circle>
        </g>
      ))}
      {SOURCES.map((s, i) => <Node key={s} x={2} y={40 + i * 60} label={s} />)}
      <rect className="flow-core" x="208" y="88" width="204" height="84" rx="14" />
      <image href={logo('splitgrid')} x="228" y="100" width="164" height="60" />
      {OUTPUTS.map((s, i) => <Node key={s} x={494} y={60 + i * 70} label={s} />)}
    </svg>
  );
};

export default FlowArt;
