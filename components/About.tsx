import { site } from '@/content/site';
import Reveal from '@/components/Reveal';

/**
 * Intro (About). A light platinum opening, then a deep navy statement band
 * carrying the vision, then the audiences and principles set as hairlines.
 */
export default function About() {
  const { about } = site;
  const [lead, body] = about.paragraphs;

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="focus-on-light section-y surface-platinum relative text-ink"
    >
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-4 text-silver-ink">
              <span className="draw-rule h-px w-8 origin-left bg-silver-ink/45" aria-hidden="true" />
              {about.eyebrow}
            </p>
            <h2 id="about-heading" className="t-h2 mt-6">
              {about.title} <em className="italic">{about.titleAccent}</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="t-lead text-ink">{lead}</p>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed statement band: the vision, between two hairlines. */}
      <Reveal className="mt-16 lg:mt-24">
        <div className="surface-band relative text-ivory">
          <div className="rule-gradient absolute inset-x-0 top-0" aria-hidden="true" />
          <div className="container-x grid gap-8 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-3">
              <p className="eyebrow flex items-center gap-4 text-silver">
                <span className="draw-rule h-px w-8 origin-left bg-silver/50" aria-hidden="true" />
                {about.visionLabel}
              </p>
            </div>
            <p className="t-statement lg:col-span-9 lg:max-w-4xl">{about.vision}</p>
          </div>
          <div className="rule-gradient absolute inset-x-0 bottom-0" aria-hidden="true" />
        </div>
      </Reveal>

      <div className="container-x mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow flex items-center gap-4 text-silver-ink">
            <span className="draw-rule h-px w-8 origin-left bg-silver-ink/45" aria-hidden="true" />
            {about.servesLabel}
          </p>
          <p className="t-body mt-7 max-w-sm text-ink-soft">{body}</p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {about.audiences.map((audience) => (
              <div key={audience.name} className="border-t border-ink/12 pb-10 pt-6">
                <dt className="t-h3 text-ink">{audience.name}</dt>
                <dd className="t-small mt-3 text-ink-soft">{audience.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="container-x mt-10 grid gap-10 sm:grid-cols-3 sm:gap-10 lg:mt-14">
        {about.principles.map((principle) => (
          <Reveal key={principle.title}>
            <div className="border-t border-ink/12 pt-6">
              <h3 className="t-h3 text-ink">{principle.title}</h3>
              <p className="t-small mt-3 text-ink-soft">{principle.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
