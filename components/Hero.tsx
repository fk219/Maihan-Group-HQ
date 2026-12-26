import Image from 'next/image';
import { site } from '@/content/site';

/**
 * Full-bleed photograph with a functional shade so the headline reads cleanly.
 * The copy sits low and left on a darkened photograph; the city line and scroll
 * cue form a quiet signature row at the foot. Motion is CSS only, and content
 * is never hidden.
 */
export default function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden surface-dark"
    >
      <div className="hero-media">
        <Image
          src={site.hero.image.src}
          alt={site.hero.image.alt}
          fill
          priority
          quality={82}
          sizes="100vw"
          className="hero-photo object-cover object-[50%_40%]"
        />
      </div>
      <div className="hero-shade absolute inset-0" aria-hidden="true" />

      <div className="container-x relative flex flex-col pb-10 pt-40 lg:pb-14">
        <div className="flex items-end justify-between gap-10">
          <div className="hero-copy max-w-3xl">
            <div className="hero-rise flex items-center gap-5">
              <span className="h-px w-12 bg-brass" aria-hidden="true" />
              <p className="eyebrow text-brass">{site.hero.eyebrow}</p>
            </div>

            <h1
              id="hero-heading"
              style={{ animationDelay: '0.12s' }}
              className="hero-rise t-display mt-8 max-w-[15ch] text-ivory"
            >
              {site.hero.headlineTop}
              <br />
              <em className="italic">{site.hero.headlineAccent}</em>
            </h1>

            <p
              style={{ animationDelay: '0.26s' }}
              className="hero-rise t-lead mt-10 max-w-xl text-mist"
            >
              {site.hero.subtext}
            </p>
          </div>
        </div>

        <div
          style={{ animationDelay: '0.5s' }}
          className="hero-rise mt-16"
        >
          <div className="rule-dark" aria-hidden="true" />
          <div className="flex items-center justify-between gap-6 pt-6">
            <p className="eyebrow text-[10px] text-slate">{site.citiesLine}</p>
            <a
              href="#about"
              aria-label={site.a11y.scrollToAbout}
              className="flex items-center gap-4 text-ivory/70 transition-colors duration-500 hover:text-ivory"
            >
              <span className="eyebrow text-[10px]">{site.hero.scrollLabel}</span>
              <span className="relative block h-10 w-px overflow-hidden bg-ivory/20" aria-hidden="true">
                <span className="scroll-line absolute inset-0 block bg-brass" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
