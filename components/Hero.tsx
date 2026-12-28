import Image from 'next/image';
import Logo from '@/components/Logo';
import { site } from '@/content/site';

/**
 * Full-bleed navy hero. A quiet abstract field of silver meridians sits behind
 * a centred stack: eyebrow, the silver mark and wordmark, a fine glowing
 * hairline, the serif headline, a short subline and one outlined call to
 * action. Three silver waves rest at the foot around a single scroll cue.
 * Motion is CSS only and stops under reduced motion; content is never hidden.
 */
export default function Hero() {
  const { hero } = site;

  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-hidden bg-abyss text-ivory"
    >
      <div className="hero-media">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          quality={84}
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="hero-veil" aria-hidden="true" />

      <div className="container-x relative z-10 flex flex-1 flex-col items-center justify-center pb-24 pt-28 text-center lg:pb-28 lg:pt-32">
        <div
          className="hero-rise flex items-center gap-4"
          style={{ animationDelay: '0.04s' }}
        >
          <span className="hero-rule-r h-px w-8 origin-right bg-silver/40 sm:w-10" aria-hidden="true" />
          <p className="eyebrow text-[10px] text-silver/85">{hero.eyebrow}</p>
          <span className="hero-rule-l h-px w-8 origin-left bg-silver/40 sm:w-10" aria-hidden="true" />
        </div>

        <div
          className="hero-rise mt-8 w-[min(58vw,19rem)] sm:mt-9 sm:w-[min(40vw,20.5rem)] lg:mt-9 lg:w-[min(26vw,20.5rem)]"
          style={{ animationDelay: '0.12s' }}
        >
          <Logo id="logo-hero" layout="stacked" className="h-auto w-full" />
        </div>

        <div
          className="hairline-glow hero-rise mt-8 w-full max-w-xs lg:mt-8"
          style={{ animationDelay: '0.22s' }}
          aria-hidden="true"
        />

        <h1 id="hero-heading" className="t-hero mt-8 max-w-4xl text-ivory sm:mt-9 lg:mt-9">
          <span className="hero-line">
            <span className="hero-line-inner" style={{ animationDelay: '0.28s' }}>
              {hero.titleTop}
            </span>
          </span>{' '}
          <span className="hero-line">
            <em
              className="hero-line-inner italic text-silver-bright"
              style={{ animationDelay: '0.42s' }}
            >
              {hero.titleAccent}
            </em>
          </span>
        </h1>

        <p
          className="hero-rise t-lead mx-auto mt-6 max-w-xl text-mist"
          style={{ animationDelay: '0.4s' }}
        >
          {hero.subline}
        </p>

        <a
          href={hero.ctaHref}
          className="btn-outline hero-rise group mt-8 inline-flex min-h-12 items-center justify-center gap-3 px-9 py-4 text-[10.5px] font-medium uppercase tracking-[0.3em] lg:mt-9"
          style={{ animationDelay: '0.5s' }}
        >
          {hero.cta}
          <span
            aria-hidden="true"
            className="transition-transform duration-500 ease-quiet group-hover:translate-x-1"
          >
            →
          </span>
        </a>
      </div>

      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="hero-wave-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#9fb4cf" stopOpacity="0" />
              <stop offset="0.32" stopColor="#c6d3e5" stopOpacity="0.5" />
              <stop offset="0.62" stopColor="#eff4fb" stopOpacity="0.72" />
              <stop offset="0.86" stopColor="#c6d3e5" stopOpacity="0.32" />
              <stop offset="1" stopColor="#9fb4cf" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-wave-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a9bfdc" stopOpacity="0.09" />
              <stop offset="1" stopColor="#a9bfdc" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="hero-wave-drift">
            <path
              d="M-60 150 C 220 72, 430 196, 720 122 S 1210 44, 1500 124 L1500 260 L-60 260 Z"
              fill="url(#hero-wave-fill)"
            />
            <path
              d="M-60 150 C 220 72, 430 196, 720 122 S 1210 44, 1500 124"
              fill="none"
              stroke="url(#hero-wave-line)"
              strokeWidth="1.5"
            />
            <path
              d="M-60 184 C 230 108, 450 222, 740 154 S 1230 84, 1500 164"
              fill="none"
              stroke="url(#hero-wave-line)"
              strokeWidth="1"
              opacity="0.55"
            />
            <path
              d="M-60 218 C 250 150, 470 244, 770 192 S 1250 134, 1500 204"
              fill="none"
              stroke="url(#hero-wave-line)"
              strokeWidth="0.8"
              opacity="0.3"
            />
          </g>
        </svg>
      </div>

      <a
        href="#about"
        aria-label={site.a11y.scrollToAbout}
        className="hero-rise absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2.5 text-slate transition-colors duration-500 hover:text-ivory lg:bottom-7"
        style={{ animationDelay: '0.7s' }}
      >
        <span className="eyebrow text-[9px]">{hero.scrollLabel}</span>
        <span
          className="relative block h-9 w-px overflow-hidden bg-ivory/15"
          aria-hidden="true"
        >
          <span className="scroll-line absolute inset-0 block bg-silver" />
        </span>
      </a>
    </section>
  );
}
