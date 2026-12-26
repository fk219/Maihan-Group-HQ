import Image from 'next/image';
import { site } from '@/content/site';
import Logo from '@/components/Logo';

/**
 * Full-bleed photograph with a functional shade so the headline reads cleanly.
 * The silver mark sits beside the headline on large screens; the city line and
 * scroll cue form a quiet signature row at the foot. Motion is CSS only, and
 * content is never hidden.
 */
export default function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-obsidian"
    >
      <div className="hero-media">
        <Image
          src={site.hero.image.src}
          alt={site.hero.image.alt}
          fill
          priority
          quality={82}
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
      </div>
      <div className="hero-shade absolute inset-0" aria-hidden="true" />

      <div className="container-x relative flex flex-col pb-10 pt-40 lg:pb-14">
        <div className="flex items-end justify-between gap-10">
          <div className="hero-copy max-w-3xl">
            <p className="eyebrow hero-rise text-brass">{site.hero.eyebrow}</p>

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

          <Logo
            id="logo-hero"
            layout="mark"
            className="hero-rise hidden h-24 w-auto shrink-0 opacity-85 lg:block xl:h-32"
          />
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
