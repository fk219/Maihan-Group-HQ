import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import DeferredContactForm from '@/components/DeferredContactForm';

/**
 * Contact on a light platinum surface, so the page alternates cleanly:
 * navy hero, white About, navy Strategies, white Approach, navy Leadership,
 * white Contact, then the navy footer. Text, arcs and the form panel are
 * tuned for the light ground.
 */
export default function Contact() {
  const { contact, offices, contactEmail, linkedin, linkedinLabel } = site;

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="focus-on-light section-y surface-platinum relative overflow-hidden text-ink"
    >
      {/* Quiet engraved arcs, echoing the hero medallion. */}
      <svg
        className="pointer-events-none absolute -right-48 top-16 hidden h-[42rem] w-[42rem] opacity-70 lg:block"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="rgba(12,24,40,0.09)" strokeWidth="1">
          <circle cx="300" cy="300" r="299" />
          <circle cx="300" cy="300" r="236" />
          <circle cx="300" cy="300" r="172" />
        </g>
      </svg>

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading
              id="contact-heading"
              index="05"
              eyebrow={contact.eyebrow}
              title={contact.title}
              accent={contact.titleAccent}
              intro={contact.intro}
              tone="light"
            />
          </Reveal>

          <Reveal className="mt-14">
            <p className="eyebrow text-[10px] text-ink-soft">{contact.detailsHeading}</p>
            <a
              href={`mailto:${contactEmail}`}
              className="t-h3 mt-5 block break-words text-ink transition-colors duration-500 hover:text-silver-ink"
            >
              {contactEmail}
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="t-small mt-4 inline-flex min-h-11 items-center gap-2 text-ink-soft transition-colors duration-500 hover:text-ink"
            >
              {linkedinLabel}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
            </a>
          </Reveal>

          <div className="mt-10">
            {offices.map((office) => (
              <Reveal key={office.city}>
                <article className="border-t border-ink/12 py-8">
                  <p className="eyebrow text-[10px] text-silver-ink">
                    {office.city} · {office.label}
                  </p>
                  <address className="t-small mt-3 not-italic text-ink-soft">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={office.phoneHref}
                    className="t-small mt-2 inline-flex min-h-11 items-center text-ink transition-colors duration-500 hover:text-silver-ink"
                  >
                    {office.phoneDisplay}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* The form's JavaScript loads when this column approaches the viewport. */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
          <Reveal>
            <div className="panel-paper p-6 sm:p-10 lg:p-12">
              <DeferredContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
