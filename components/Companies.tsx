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
      className="section-y surface-dark text-ivory"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="companies-heading"
            eyebrow={companiesSection.eyebrow}
            title={companiesSection.title}
            accent={companiesSection.titleAccent}
            intro={companiesSection.intro}
            tone="dark"
          />
        </Reveal>

        <div className="mt-20 space-y-24 lg:mt-36 lg:space-y-44">
          {companies.map((company) => (
            <div key={company.id}>
              <Reveal>
                <div className="rule-dark mb-10" aria-hidden="true" />
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                  <div className="lg:col-span-6">
                    <p className="eyebrow text-slate">{company.role}</p>
                    <h3 className="t-h2 mt-6">{company.name}</h3>
                  </div>
                  <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
                    <p className="t-body text-mist">{company.description}</p>
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-8 inline-flex min-h-11 items-center gap-3 border-b border-ivory/30 pb-1 text-sm text-ivory transition-colors duration-500 hover:border-brass hover:text-brass"
                    >
                      {company.urlLabel}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-500 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                      <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                    </a>
                  </div>
                </div>
              </Reveal>

              {/* Divisions: full-bleed photographs, alternating sides, no frames. */}
              <div className="mt-16 space-y-20 sm:mt-24 lg:mt-40 lg:space-y-44">
                {company.divisions.map((division, index) => {
                  const flipped = index % 2 === 1;

                  return (
                    <Reveal key={division.name}>
                      <article className="group grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
                        {division.image ? (
                          <div
                            className={`-mx-6 sm:-mx-10 lg:mx-0 lg:col-span-7 ${
                              flipped ? 'lg:col-start-6 lg:order-2' : ''
                            }`}
                          >
                            <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian-raised sm:aspect-[5/4] lg:aspect-[4/5]">
                              <Image
                                src={division.image.src}
                                alt={division.image.alt}
                                fill
                                quality={82}
                                sizes="(min-width: 1024px) 58vw, 100vw"
                                className="image-hover object-cover"
                              />
                            </div>
                          </div>
                        ) : null}

                        <div className={`lg:col-span-4 ${flipped ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-9'}`}>
                          <p className="eyebrow text-slate">
                            Division {String(index + 1).padStart(2, '0')}
                          </p>
                          <h4 className="t-h3 mt-6">{division.name}</h4>
                          <p className="t-body mt-6 text-mist">{division.description}</p>

                          <ul className="mt-10 border-t border-ivory/14" aria-label={division.name}>
                            {division.materials.map((material) => (
                              <li
                                key={material}
                                className="border-b border-ivory/14 py-3.5 font-serif text-xl text-ivory/90"
                              >
                                {material}
                              </li>
                            ))}
                          </ul>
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
