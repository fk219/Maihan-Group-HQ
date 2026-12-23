import { drawings, type DrawingName } from '@/lib/gem-geometry';

/**
 * Technical line drawing for one Approach step.
 *
 * Pure server-rendered SVG, no JavaScript: the gold lines draw in on scroll
 * only where CSS scroll-driven animations exist. Everywhere else, and with
 * reduced motion, the drawing is shown complete.
 */
export default function StepDrawing({
  name,
  className,
}: {
  name: DrawingName;
  className?: string;
}) {
  const drawing = drawings[name];

  return (
    <svg
      viewBox="36 0 248 300"
      fill="none"
      aria-hidden="true"
      className={`step-drawing ${className ?? ''}`}
    >
      {drawing.guides.length > 0 ? (
        <g className="step-guides" strokeDasharray="3 5">
          {drawing.guides.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      ) : null}

      {drawing.lit.map(({ d, opacity }) => (
        <path key={d} d={d} className="step-lit" fillOpacity={opacity} />
      ))}

      <g className="step-still">
        {drawing.still.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g className="step-drawn">
        {drawing.drawn.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
    </svg>
  );
}
