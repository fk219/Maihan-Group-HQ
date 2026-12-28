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
            <p className="eyebrow flex items-center gap-3 text-silver-ink">
              <span className="draw-rule h-px w-8 origin-left bg-silver-ink/45" aria-hidden="true" />
              <span className="font-serif text-[0.95rem] font-normal italic leading-none tracking-normal opacity-75">
                01
              </span>
              <span>{about.eyebrow}</span>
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
        <div className="surface-band relative overflow-hidden text-ivory">
          <div className="rule-gradient absolute inset-x-0 top-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-28 top-1/2 hidden h-[32rem] w-[32rem] -translate-y-1/2 lg:block"
            aria-hidden="true"
          >
            <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
              <defs>
                <linearGradient id="vision-silver" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f2f6fb" stopOpacity="0.8" />
                  <stop offset="1" stopColor="#c9d3e0" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="#c9d3e0" strokeOpacity="0.16">
                <circle cx="200" cy="200" r="199" />
                <circle cx="200" cy="200" r="146" />
                <circle cx="200" cy="200" r="93" />
              </g>
              <path d="M 200 1 A 199 199 0 0 1 399 200" stroke="url(#vision-silver)" strokeWidth="1.4" />
            </svg>
          </div>
          <div className="container-x relative grid gap-8 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-3">
              <p className="eyebrow flex items-center gap-4 text-silver">
                <span className="h-px w-8 bg-silver/50" aria-hidden="true" />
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
            <span className="h-px w-8 bg-silver-ink/45" aria-hidden="true" />
            {about.servesLabel}
          </p>
          <p className="t-body mt-7 max-w-sm text-ink-soft">{body}</p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {about.audiences.map((audience, index) => (
              <div key={audience.name} className="border-t border-ink/12 pb-10 pt-6">
                <dt className="t-h3 flex items-baseline justify-between gap-4 text-ink">
                  {audience.name}
                  <span
                    aria-hidden="true"
                    className="font-serif text-base font-normal italic text-ink-soft/70"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </dt>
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
