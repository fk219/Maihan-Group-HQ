import { stepCut } from '@/lib/gem-geometry';

const mark = stepCut({ cx: 14, cy: 18, width: 25, height: 33, corner: 7 }, [0, 6]);

/**
 * Small step-cut line emblem (from the zip's gem geometry). Used as a
 * typographic ornament on the contact folio and the pending leadership card;
 * it is not a replacement for the official Maihan wordmark.
 */
export default function GemMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {mark.rings.map((ring) => (
        <path key={ring} d={ring} />
      ))}
      <path d={mark.ribs} />
    </svg>
  );
}
