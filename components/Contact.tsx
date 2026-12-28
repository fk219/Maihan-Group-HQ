import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import DeferredContactForm from '@/components/DeferredContactForm';

export default function Contact() {
  const { contact, offices, contactEmail, linkedin, linkedinLabel } = site;

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="section-y surface-abyss relative overflow-hidden text-ivory"
    >
      {/* Quiet silver arcs, echoing the hero waves. */}
      <svg
        className="pointer-events-none absolute -right-48 top-16 hidden h-[42rem] w-[42rem] opacity-60 lg:block"
        viewBox="0 0 600 600"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="rgba(201,211,224,0.09)" strokeWidth="1">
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
              tone="dark"
            />
          </Reveal>

          <Reveal className="mt-14">
            <p className="eyebrow text-[10px] text-slate">{contact.detailsHeading}</p>
            <a
              href={`mailto:${contactEmail}`}
              className="t-h3 mt-5 block break-words text-ivory transition-colors duration-500 hover:text-silver-bright"
            >
              {contactEmail}
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="t-small mt-4 inline-flex min-h-11 items-center gap-2 text-slate transition-colors duration-500 hover:text-ivory"
            >
              {linkedinLabel}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
            </a>
          </Reveal>

          <div className="mt-10">
            {offices.map((office) => (
              <Reveal key={office.city}>
                <article className="border-t border-ivory/12 py-8">
                  <p className="eyebrow text-[10px] text-silver/80">
                    {office.city} · {office.label}
                  </p>
                  <address className="t-small mt-3 not-italic text-mist">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={office.phoneHref}
                    className="t-small mt-2 inline-flex min-h-11 items-center text-ivory transition-colors duration-500 hover:text-silver-bright"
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
            <div className="panel-glass p-6 sm:p-10 lg:p-12">
              <DeferredContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
