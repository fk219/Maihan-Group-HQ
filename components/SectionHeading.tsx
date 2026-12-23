type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
};

/** Shared section heading: gold eyebrow, serif title with italic accent, thin gold rule. */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
  intro,
  tone = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const dark = tone === 'dark';
  const centered = align === 'center';

  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-deep'}`}>{eyebrow}</p>
      <h2
        id={id}
        className={`mt-4 font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] tracking-[-0.01em] ${
          dark ? 'text-ivory' : 'text-navy'
        }`}
      >
        {title}{' '}
        <em className={`italic ${dark ? 'text-gold-light' : 'text-gold-dark'}`}>{accent}</em>
      </h2>
      <span
        className={`gold-rule mt-7 ${centered ? 'gold-rule-center' : ''}`}
        aria-hidden="true"
      />
      {intro ? (
        <p
          className={`mt-6 text-base leading-relaxed md:text-[17px] ${
            dark ? 'text-slate' : 'text-ink-soft'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
