import { site } from '@/content/site';

type LogoProps = {
  /** Unique per page, so each inline gradient definition has its own id. */
  id: string;
  /** silver: metallic mark for obsidian surfaces. ink: solid obsidian for ivory surfaces. */
  variant?: 'silver' | 'ink';
  /** stacked: mark above wordmark. horizontal: mark beside a two-line wordmark. mark: mark only. */
  layout?: 'stacked' | 'horizontal' | 'mark';
  className?: string;
};

const VIEWBOX = {
  stacked: '120 830 655 260',
  horizontal: '0 0 540 170',
  mark: '348 834 218 178',
} as const;

const MARK_STROKE = 17;
const SERIF = 'var(--font-cormorant), Georgia, serif';

/**
 * The Maihan Capital mark and wordmark, drawn from the brand source at
 * design-review/maihan-logo-source.jpg. The mark uses a heavier stroke and a
 * larger arrowhead than the source so it holds up at header size. Inline SVG
 * keeps the background transparent and lets the site's serif set the wordmark.
 */
export default function Logo({ id, variant = 'silver', layout = 'stacked', className }: LogoProps) {
  const gradientId = `${id}-silver`;
  const ink = variant === 'silver' ? `url(#${gradientId})` : '#0b0e12';
  const horizontal = layout === 'horizontal';

  return (
    <svg
      role="img"
      aria-label={site.logo.alt}
      viewBox={VIEWBOX[layout]}
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      className={className}
    >
      {variant === 'silver' ? (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7f8f9" />
            <stop offset="0.46" stopColor="#aab2bb" />
            <stop offset="0.56" stopColor="#eef0f3" />
            <stop offset="1" stopColor="#8a939d" />
          </linearGradient>
        </defs>
      ) : null}

      <g transform={horizontal ? 'translate(-353 -838)' : undefined}>
        <path
          d="M361.5 1008V862L445 972L526 898V1008"
          fill="none"
          stroke={ink}
          strokeWidth={MARK_STROKE}
          strokeLinejoin="miter"
        />
        <path d="M526 898L546 863" fill="none" stroke={ink} strokeWidth="12" />
        <path d="M562 838L533.5 855.5L558.8 871.5Z" fill={ink} />
      </g>

      {layout === 'stacked' ? (
        <text
          x="446.5"
          y="1078"
          textAnchor="middle"
          fill={ink}
          fontSize="58"
          fontWeight="400"
          textLength="631"
          lengthAdjust="spacing"
          style={{ fontFamily: SERIF }}
        >
          MAIHAN CAPITAL
        </text>
      ) : null}

      {horizontal ? (
        <g fill={ink} style={{ fontFamily: SERIF }} fontWeight="400">
          <text x="236" y="118" fontSize="80" textLength="300" lengthAdjust="spacing">
            MAIHAN
          </text>
          <text x="236" y="170" fontSize="40" textLength="300" lengthAdjust="spacing">
            CAPITAL
          </text>
        </g>
      ) : null}
    </svg>
  );
}
