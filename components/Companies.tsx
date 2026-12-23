import Image from 'next/image';
import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export default function Companies() {
  const { companiesSection, companies } = site;

  return (
    <section
      id="companies"
      tabIndex={-1}
      aria-labelledby="companies-heading"
      className="relative overflow-hidden bg-navy py-24 md:py-32 lg:py-40"
    >
      <div
        className="pointer-events-none absolute -left-40 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(201,168,76,0.08),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            id="companies-heading"
            eyebrow={companiesSection.eyebrow}
            title={companiesSection.title}
            accent={companiesSection.titleAccent}
            intro={companiesSection.intro}
            tone="dark"
            align="center"
          />
        </Reveal>

        <div className="mt-16 space-y-12 lg:mt-24">
          {companies.map((company) => (
            <div key={company.id}>
              {/* Gallery entrance: company identity and official link. */}
              <Reveal>
                <div className="border-t border-gold/25 pt-8 lg:pt-10">
                  <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                      <p className="eyebrow text-gold">{company.role}</p>
                      <h3 className="mt-3 font-serif text-4xl leading-tight text-ivory sm:text-5xl">
                        {company.name}
                      </h3>
                      <p className="mt-4 text-base leading-relaxed text-ivory/70">
                        {company.description}
                      </p>
                    </div>

                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-fit shrink-0 items-center gap-3 border border-gold/60 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-gold transition-colors duration-300 hover:bg-gold hover:text-navy"
                    >
                      {company.urlLabel}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        ↗
                      </span>
                      <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal className="mt-10">
                <div className="flex items-center gap-5">
                  <p className="eyebrow text-[10px] text-slate">
                    {companiesSection.divisionsLabel}
                  </p>
                  <span
                    className="h-px flex-1 bg-gradient-to-r from-gold/40 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </Reveal>

              {/* Two matte-mounted division spreads, alternating image side. */}
              <div className="mt-8 space-y-10 lg:space-y-14">
                {company.divisions.map((division, index) => {
                  const flipped = index % 2 === 1;

                  return (
                    <Reveal key={division.name}>
                      <article className="matte-board group">
                        <div className="relative z-10 grid items-center gap-9 lg:grid-cols-12 lg:gap-14">
                          <figure
                            className={`relative lg:col-span-7 ${
                              flipped ? 'lg:order-2' : ''
                            }`}
                          >
                            <div className="matte-aperture">
                              <div className="matte-window relative aspect-[4/5] overflow-hidden bg-navy-deep sm:aspect-[5/4] lg:aspect-[5/6]">
                                {division.image ? (
                                  <>
                                    <Image
                                      src={division.image.src}
                                      alt={division.image.alt}
                                      fill
                                      quality={82}
                                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 90vw, 46vw"
                                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
                                    />
                                    <div
                                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,30,0.10)_0%,rgba(8,18,30,0)_38%,rgba(8,18,30,0.36)_100%)]"
                                      aria-hidden="true"
                                    />
                                    <div
                                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(247,244,236,0.12),inset_0_24px_50px_-24px_rgba(0,0,0,0.65)]"
                                      aria-hidden="true"
                                    />
                                  </>
                                ) : null}
                              </div>
                            </div>
                          </figure>

                          <div
                            className={`lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}
                          >
                            <p className="eyebrow text-[10px] text-gold-deep">
                              Division {String(index + 1).padStart(2, '0')}
                            </p>
                            <h4 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.01em] text-navy">
                              {division.name}
                            </h4>
                            <span
                              className="mt-6 block h-px w-14 bg-gold-dark/70"
                              aria-hidden="true"
                            />
                            <p className="mt-6 text-[15.5px] leading-[1.85] text-ink-soft">
                              {division.description}
                            </p>

                            <ul
                              className="mt-8 grid grid-cols-2 gap-x-8 border-t border-navy/15"
                              aria-label={division.name}
                            >
                              {division.materials.map((material, materialIndex) => (
                                <li
                                  key={material}
                                  className="flex items-baseline justify-between gap-3 border-b border-navy/15 py-3"
                                >
                                  <span className="font-serif text-[1.35rem] leading-none text-navy">
                                    {material}
                                  </span>
                                  <span
                                    className="font-sans text-[10px] font-medium tracking-[0.18em] text-ink-soft/70"
                                    aria-hidden="true"
                                  >
                                    {String(materialIndex + 1).padStart(2, '0')}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
