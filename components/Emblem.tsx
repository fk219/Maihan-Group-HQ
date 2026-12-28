/**
 * Engraved emblem rings for the hero: concentric silver guard circles, a
 * slowly turning tick ring, a dotted inner circle and two bright arcs.
 * The Mark itself is layered on top by the Hero, so the logo geometry stays
 * in one place (components/Logo.tsx).
 */
export default function Emblem({ className }: { className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const rad = (i * Math.PI * 2) / 72;
    const major = i % 6 === 0;
    const r1 = 249;
    const r2 = major ? 234 : 241;
    return {
      key: i,
      x1: 260 + Math.cos(rad) * r1,
      y1: 260 + Math.sin(rad) * r1,
      x2: 260 + Math.cos(rad) * r2,
      y2: 260 + Math.sin(rad) * r2,
      major,
    };
  });

  return (
    <svg
      viewBox="0 0 520 520"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="emblem-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f6fb" stopOpacity="0.9" />
          <stop offset="0.55" stopColor="#c9d3e0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#c9d3e0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="emblem-silver-b" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f2f6fb" stopOpacity="0.82" />
          <stop offset="0.55" stopColor="#c9d3e0" stopOpacity="0.3" />
          <stop offset="1" stopColor="#c9d3e0" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="260" cy="260" r="252" stroke="#c9d3e0" strokeOpacity="0.24" />
      <circle cx="260" cy="260" r="228" stroke="#c9d3e0" strokeOpacity="0.09" />

      <g className="emblem-ticks">
        {ticks.map((t) => (
          <line
            key={t.key}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="#c9d3e0"
            strokeOpacity={t.major ? 0.6 : 0.24}
            strokeWidth={t.major ? 1.2 : 0.8}
          />
        ))}
      </g>

      <circle
        cx="260"
        cy="260"
        r="208"
        stroke="#c9d3e0"
        strokeOpacity="0.34"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="0.4 8.4"
      />
      <circle cx="260" cy="260" r="192" stroke="#c9d3e0" strokeOpacity="0.12" />

      <path d="M 260 8 A 252 252 0 0 1 512 260" stroke="url(#emblem-silver)" strokeWidth="1.4" />
      <path d="M 8 260 A 252 252 0 0 0 260 512" stroke="url(#emblem-silver-b)" strokeWidth="1.4" />
    </svg>
  );
}
