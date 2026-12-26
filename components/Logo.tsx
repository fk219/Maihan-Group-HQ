import { site } from '@/content/site';

type LogoProps = {
  /** Unique per page, so each inline gradient definition has its own id. */
  id: string;
  /** silver: metallic mark for obsidian surfaces. ink: solid obsidian for ivory surfaces. */
  variant?: 'silver' | 'ink';
  /** stacked: mark above wordmark. horizontal: mark beside wordmark. mark: mark only. */
  layout?: 'stacked' | 'horizontal' | 'mark';
  className?: string;
};

const VIEWBOX = {
  stacked: '120 835 655 255',
  horizontal: '0 0 610 172',
  mark: '355 838 205 172',
} as const;

/**
 * The Maihan Capital mark and wordmark, drawn from the brand source at
 * design-review/maihan-logo-source.jpg. Inline SVG keeps the background
 * transparent and lets the site's serif font set the wordmark.
 */
export default function Logo({ id, variant = 'silver', layout = 'stacked', className }: LogoProps) {
  const gradientId = `${id}-silver`;
  const ink = variant === 'silver' ? `url(#${gradientId})` : '#0b0e12';
  const showWordmark = layout !== 'mark';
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
            <stop offset="0.48" stopColor="#aab2bb" />
            <stop offset="0.56" stopColor="#eceef1" />
            <stop offset="1" stopColor="#8a939d" />
          </linearGradient>
        </defs>
      ) : null}

      <g transform={horizontal ? 'translate(-355 -838)' : undefined}>
        <path d="M361.5 1008V862L445 972L526 898V1008" fill="none" stroke={ink} strokeWidth="13" />
        <path d="M526 898L550 856" fill="none" stroke={ink} strokeWidth="9" />
        <path d="M557 844L536 857L556 869Z" fill={ink} />
      </g>

      {showWordmark ? (
        horizontal ? (
          <text
            x="226"
            y="170"
            fill={ink}
            fontSize="40"
            fontWeight="400"
            textLength="372"
            lengthAdjust="spacing"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
          >
            MAIHAN CAPITAL
          </text>
        ) : (
          <text
            x="446.5"
            y="1078"
            textAnchor="middle"
            fill={ink}
            fontSize="58"
            fontWeight="400"
            textLength="631"
            lengthAdjust="spacing"
            style={{ fontFamily: 'var(--font-cormorant), Georgia, serif' }}
          >
            MAIHAN CAPITAL
          </text>
        )
      ) : null}
    </svg>
  );
}
