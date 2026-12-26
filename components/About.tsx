import Image from 'next/image';
import { site } from '@/content/site';
import Reveal from '@/components/Reveal';

export default function About() {
  const { about } = site;
  const [lead, body] = about.paragraphs;

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="focus-on-light section-y surface-light text-ink"
    >
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-brass-ink">{about.eyebrow}</p>
            <h2 id="about-heading" className="t-h2 mt-7">
              {about.title} <em className="italic">{about.titleAccent}</em>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="t-lead text-ink">{lead}</p>
          </Reveal>
        </div>
      </div>

      {/* Full-bleed photograph: edge to edge, with one quiet caption. */}
      <figure className="mt-20 lg:mt-28">
        <Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5 sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src={about.image.src}
              alt={about.image.alt}
              fill
              quality={82}
              sizes="100vw"
              className="image-hover object-cover"
            />
          </div>
        </Reveal>
        <figcaption className="container-x">
          <p className="t-small mt-5 text-ink-soft">{about.imageCaption}</p>
        </figcaption>
      </figure>

      <div className="container-x mt-20 grid gap-16 lg:mt-32 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <Image
            src={about.detailImage.src}
            alt={about.detailImage.alt}
            width={0}
            height={0}
            sizes="(min-width: 1024px) 28vw, 80vw"
            quality={82}
            className="h-auto w-full max-w-sm"
          />
        </Reveal>

        <Reveal className="lg:col-start-7 lg:col-span-6">
          <p className="t-body text-ink">{body}</p>

          <div className="mt-16">
            <p className="eyebrow text-ink-soft">{about.visionLabel}</p>
            <p className="t-h3 mt-6 max-w-2xl text-ink">{about.vision}</p>
          </div>
        </Reveal>
      </div>

      <div className="container-x mt-24 grid gap-16 lg:mt-32 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-ink-soft">{about.servesLabel}</p>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {about.audiences.map((audience) => (
              <div key={audience.name} className="border-t border-ink/15 pb-10 pt-6">
                <dt className="t-h3 text-ink">{audience.name}</dt>
                <dd className="t-small mt-3 text-ink-soft">{audience.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="container-x mt-12 grid gap-12 sm:grid-cols-3 sm:gap-10">
        {about.principles.map((principle) => (
          <Reveal key={principle.title}>
            <div className="border-t border-ink/15 pt-6">
              <h3 className="t-h3 text-ink">{principle.title}</h3>
              <p className="t-small mt-3 text-ink-soft">{principle.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
