type SectionHeadingProps = {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  tone?: 'light' | 'dark';
};

/**
 * Shared section opening: a numbered tracked eyebrow with a short silver rule,
 * a large quiet serif headline with an italic accent, and an optional lead
 * paragraph.
 */
export default function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  accent,
  intro,
  tone = 'light',
}: SectionHeadingProps) {
  const dark = tone === 'dark';

  return (
    <div className="max-w-3xl">
      <p className={`eyebrow flex items-center gap-3 ${dark ? 'text-silver' : 'text-silver-ink'}`}>
        <span
          className={`draw-rule h-px w-8 origin-left ${dark ? 'bg-silver/50' : 'bg-silver-ink/45'}`}
          aria-hidden="true"
        />
        {index ? (
          <span className="font-serif text-[0.95rem] font-normal italic leading-none tracking-normal opacity-75">
            {index}
          </span>
        ) : null}
        <span>{eyebrow}</span>
      </p>
      <h2 id={id} className={`t-h2 mt-6 ${dark ? 'text-ivory' : 'text-ink'}`}>
        {title} <em className="italic">{accent}</em>
      </h2>
      {intro ? (
        <p className={`t-lead mt-7 max-w-xl ${dark ? 'text-mist' : 'text-ink-soft'}`}>{intro}</p>
      ) : null}
    </div>
  );
}
