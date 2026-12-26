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
  stacked: '128 858 656 252',
  horizontal: '0 0 540 168',
  mark: '355 856 223 184',
} as const;

const SERIF = 'var(--font-cormorant), Georgia, serif';

/**
 * The Maihan Capital mark and wordmark. Coordinates are measured from the brand
 * source at design-review/maihan-logo-source.jpg, in source pixels:
 * - the left stem and diagonal form one mitred path with a sharp peak;
 * - the right diagonal is one straight line from the V to the arrowhead base;
 * - the arrowhead and the right stem are separate, with the source's gap.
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

      <g transform={horizontal ? 'translate(-363 -864)' : undefined}>
        <path d="M371.5 1032V902L457 988L540 902" fill="none" stroke={ink} strokeWidth="16" />
        <path d="M571 865L521 889L559 916Z" fill={ink} />
        <path d="M529 1032V934L546 917V1032Z" fill={ink} />
      </g>

      {layout === 'stacked' ? (
        <text
          x="135"
          y="1104"
          fill={ink}
          fontSize="63"
          fontWeight="400"
          textLength="642"
          lengthAdjust="spacing"
          style={{ fontFamily: SERIF }}
        >
          MAIHAN CAPITAL
        </text>
      ) : null}

      {horizontal ? (
        <g fill={ink} style={{ fontFamily: SERIF }} fontWeight="400">
          <text x="236" y="120" fontSize="80" textLength="300" lengthAdjust="spacing">
            MAIHAN
          </text>
          <text x="236" y="168" fontSize="40" textLength="300" lengthAdjust="spacing">
            CAPITAL
          </text>
        </g>
      ) : null}
    </svg>
  );
}
