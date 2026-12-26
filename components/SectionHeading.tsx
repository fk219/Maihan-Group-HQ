type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  tone?: 'light' | 'dark';
};

/**
 * Shared section opening: a tracked eyebrow, a large quiet headline with an
 * italic accent, and an optional lead paragraph. Always left aligned.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  intro,
  tone = 'light',
}: SectionHeadingProps) {
  const dark = tone === 'dark';

  return (
    <div className="max-w-3xl">
      <p className={`eyebrow ${dark ? 'text-brass' : 'text-brass-ink'}`}>{eyebrow}</p>
      <h2 id={id} className={`t-h2 mt-7 ${dark ? 'text-ivory' : 'text-ink'}`}>
        {title} <em className="italic">{accent}</em>
      </h2>
      {intro ? (
        <p className={`t-lead mt-8 max-w-xl ${dark ? 'text-mist' : 'text-ink-soft'}`}>{intro}</p>
      ) : null}
    </div>
  );
}
