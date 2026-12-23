import Image from 'next/image';
import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import DeferredContactForm from '@/components/DeferredContactForm';
import GemMark from '@/components/GemMark';

export default function Contact() {
  const { contact, offices, contactEmail, linkedin, linkedinLabel } = site;

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className="contact-ground relative overflow-hidden py-24 text-ivory md:py-32 lg:py-40"
    >
      <div className="container-x relative">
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

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Letterhead: direct lines and the two office cards. */}
          <div className="lg:col-span-5">
            <Reveal>
              <div>
                <div className="flex items-center gap-3">
                  <GemMark className="h-4 w-3 shrink-0 text-gold/70" />
                  <p className="eyebrow text-[10px] text-slate">{contact.detailsHeading}</p>
                </div>
                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-4 block break-words font-serif text-[2rem] leading-tight text-ivory transition-colors hover:text-gold-light sm:text-4xl"
                >
                  {contactEmail}
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-slate transition-colors hover:text-gold"
                >
                  {linkedinLabel}
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                </a>
              </div>

              <div className="hairline-navy my-8" aria-hidden="true" />

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {offices.map((office) => (
                  <article
                    key={office.city}
                    className="group overflow-hidden border border-ivory/10 bg-navy-deep/45 transition-colors duration-500 hover:border-gold/25 xl:flex xl:items-stretch"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-navy-deep xl:aspect-auto xl:min-h-[232px] xl:w-[38%] xl:shrink-0">
                      <Image
                        src={office.image.src}
                        alt={office.image.alt}
                        fill
                        quality={78}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent"
                        aria-hidden="true"
                      />
                      <p className="eyebrow absolute inset-x-5 bottom-4 text-[10px] text-gold xl:hidden">
                        {office.city} · {office.label}
                      </p>
                    </div>
                    <div className="flex flex-1 flex-col p-5 pt-4 xl:justify-center xl:pt-5">
                      <p className="eyebrow hidden text-[10px] text-gold xl:block">
                        {office.city} · {office.label}
                      </p>
                      <address className="text-[15px] not-italic leading-[1.8] text-ivory/75">
                        {office.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                      <a
                        href={office.phoneHref}
                        className="mt-1 inline-flex min-h-11 items-center text-sm text-gold transition-colors hover:text-gold-light"
                      >
                        {office.phoneDisplay}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Folio: paper enquiry sheet; its form JavaScript loads near the viewport. */}
          <div className="lg:col-span-7">
            <Reveal>
              <DeferredContactForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
