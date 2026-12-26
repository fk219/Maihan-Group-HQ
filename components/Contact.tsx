import Image from 'next/image';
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
      className="section-y surface-dark text-ivory"
    >
      <div className="container-x grid gap-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionHeading
              id="contact-heading"
              eyebrow={contact.eyebrow}
              title={contact.title}
              accent={contact.titleAccent}
              intro={contact.intro}
              tone="dark"
            />
          </Reveal>

          <Reveal className="mt-20">
            <p className="eyebrow text-[10px] text-slate">{contact.detailsHeading}</p>
            <a
              href={`mailto:${contactEmail}`}
              className="t-h3 mt-6 block break-words text-ivory transition-colors duration-500 hover:text-brass"
            >
              {contactEmail}
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="t-small mt-5 inline-flex min-h-11 items-center gap-2 text-slate transition-colors duration-500 hover:text-ivory"
            >
              {linkedinLabel}
              <span aria-hidden="true">↗</span>
              <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
            </a>
          </Reveal>

          <div className="mt-16 space-y-14">
            {offices.map((office) => (
              <Reveal key={office.city}>
                <article className="border-t border-ivory/14 pt-8">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-obsidian-raised">
                    <Image
                      src={office.image.src}
                      alt={office.image.alt}
                      fill
                      quality={78}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="image-hover object-cover"
                    />
                  </div>
                  <p className="eyebrow mt-6 text-[10px] text-slate">
                    {office.city} · {office.label}
                  </p>
                  <address className="t-small mt-4 not-italic text-mist">
                    {office.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={office.phoneHref}
                    className="t-small mt-3 inline-flex min-h-11 items-center text-ivory transition-colors duration-500 hover:text-brass"
                  >
                    {office.phoneDisplay}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* The form's JavaScript loads when this column approaches the viewport. */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-40">
          <Reveal>
            <DeferredContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
