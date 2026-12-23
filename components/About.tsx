import Image from 'next/image';
import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import GemMark from '@/components/GemMark';

export default function About() {
  const { about } = site;
  const [lead, body] = about.paragraphs;

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="focus-on-light bg-ivory py-24 text-ink md:py-32 lg:py-40"
    >
      <div className="container-x">
        {/* Editorial masthead: title left, lead paragraph right. */}
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                id="about-heading"
                eyebrow={about.eyebrow}
                title={about.title}
                accent={about.titleAccent}
                tone="light"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-serif text-[clamp(1.5rem,2.6vw,2.05rem)] font-normal leading-[1.42] tracking-[-0.005em] text-ink">
                {lead}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Photo essay left, body copy with drop cap + vision right. */}
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure>
              <div className="relative">
                <span
                  className="pointer-events-none absolute -left-4 -top-4 hidden h-full w-full border border-gold-dark/35 sm:block"
                  aria-hidden="true"
                />
                <div className="relative pb-8 pr-10 sm:pb-10 sm:pr-14">
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy/5">
                    <Image
                      src={about.image.src}
                      alt={about.image.alt}
                      fill
                      quality={80}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025] motion-reduce:transform-none"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-navy/10"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="absolute bottom-0 right-0 aspect-[3/4] w-[34%] max-w-[11rem] overflow-hidden border-[6px] border-ivory bg-navy shadow-[0_24px_50px_-18px_rgba(13,27,42,0.45)]">
                    <Image
                      src={about.detailImage.src}
                      alt={about.detailImage.alt}
                      fill
                      quality={82}
                      sizes="(max-width: 1024px) 30vw, 176px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              <figcaption className="mt-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">
                <span className="h-px w-6 bg-gold-dark/60" aria-hidden="true" />
                {about.imageCaption}
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="text-[16px] leading-[1.9] text-ink-soft first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.1rem] first-letter:leading-[0.78] first-letter:text-gold-dark">
                {body}
              </p>
            </Reveal>

            <Reveal className="mt-10">
              <div className="border-l-2 border-gold-dark/55 pl-6">
                <p className="eyebrow text-gold-deep">{about.visionLabel}</p>
                <p className="mt-4 font-serif text-[1.5rem] italic leading-[1.45] text-navy md:text-[1.75rem]">
                  {about.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="hairline-ivory mt-20 lg:mt-24" aria-hidden="true" />

        {/* Who we serve: editorial label column + ruled audience list. */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-gold-deep">{about.servesLabel}</p>
              <span className="gold-rule mt-6" aria-hidden="true" />
              <GemMark className="mt-8 hidden h-14 w-11 text-gold-dark/60 lg:block" />
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <dl className="grid gap-x-10 sm:grid-cols-2">
                {about.audiences.map((audience) => (
                  <div
                    key={audience.name}
                    className="border-t border-navy/15 pt-5 pb-6"
                  >
                    <dt className="font-serif text-[1.35rem] leading-tight text-navy">
                      {audience.name}
                    </dt>
                    <dd className="mt-1.5 text-[14.5px] leading-[1.75] text-ink-soft">
                      {audience.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <div className="hairline-ivory mt-10" aria-hidden="true" />

        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          {about.principles.map((principle, index) => (
            <Reveal key={principle.title}>
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-sm italic text-gold-dark" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-2xl text-navy">{principle.title}</h3>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
                {principle.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
