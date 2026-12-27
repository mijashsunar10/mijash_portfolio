const MSLogo = ({ size = 34 }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="msGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="var(--emerald)" />
        <stop offset="100%" stopColor="var(--purple)" />
      </linearGradient>
    </defs>
    <circle cx="50" cy="50" r="46" stroke="url(#msGrad)" strokeWidth="3" />
    <g stroke="url(#msGrad)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 25 70 L 25 35 L 38 55 L 50 35 L 50 70" />
      <path d="M 72 38 C 72 32, 58 30, 58 38 C 58 46, 75 44, 75 55 C 75 66, 56 66, 56 58" />
    </g>
  </svg>
);

export default MSLogo;
