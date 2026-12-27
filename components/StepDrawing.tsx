import { drawings, type DrawingName } from '@/lib/step-art';

/**
 * Technical line drawing for one Approach step.
 *
 * Pure server-rendered SVG, no JavaScript: the silver lines draw in on scroll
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
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
      className={`step-drawing ${className ?? ''}`}
    >
      <g className="step-guides">
        {drawing.guides.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g className="step-lines">
        {drawing.lines.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g className="step-accent">
        {drawing.accent.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>

      <g className="step-dots">
        {drawing.dots.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r ?? 3} className="step-dot" />
        ))}
      </g>
    </svg>
  );
}
