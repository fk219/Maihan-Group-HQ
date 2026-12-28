import Image from 'next/image';
import Emblem from '@/components/Emblem';
import Logo from '@/components/Logo';
import { site } from '@/content/site';

/**
 * Editorial hero on a deep navy field of silver meridians. On desktop the
 * copy sits left (eyebrow, masked serif headline, subline, outlined call to
 * action and a quiet secondary link) and a silver medallion emblem sits
 * right: the mark inside engraved rings, the wordmark beneath, a glowing
 * hairline and the principles line. On mobile the emblem gives way to the
 * typography alone. Silver waves rest at the foot behind the city line and
 * scroll cue. Motion is CSS only and stops under reduced motion.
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
          className="object-cover object-[60%_45%]"
        />
      </div>
      <div className="hero-veil" aria-hidden="true" />

      <div className="container-x relative z-10 flex flex-1 items-center pb-24 pt-24 lg:pb-20 lg:pt-32">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Copy: left seven columns on desktop. */}
          <div className="hero-copy lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <div className="hero-rise flex items-center gap-4" style={{ animationDelay: '0.04s' }}>
              <span
                className="hero-rule-l h-px w-10 origin-left bg-silver/50"
                aria-hidden="true"
              />
              <p className="eyebrow text-[10px] text-silver/85">{hero.eyebrow}</p>
            </div>

            <h1 id="hero-heading" className="t-hero mt-7 text-ivory lg:mt-9">
              <span className="hero-line">
                <span className="hero-line-inner" style={{ animationDelay: '0.18s' }}>
                  {hero.titleTop}
                </span>
              </span>{' '}
              <span className="hero-line">
                <em
                  className="hero-line-inner italic text-silver-bright"
                  style={{ animationDelay: '0.32s' }}
                >
                  {hero.titleAccent}
                </em>
              </span>
            </h1>

            <p
              className="hero-rise t-lead mt-7 max-w-xl text-mist lg:mt-8"
              style={{ animationDelay: '0.46s' }}
            >
              {hero.subline}
            </p>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 lg:mt-10"
              style={{ animationDelay: '0.58s' }}
            >
              <a
                href={hero.ctaHref}
                className="btn-outline group inline-flex min-h-12 items-center justify-center gap-3 px-9 py-4 text-[10.5px] font-medium uppercase tracking-[0.3em]"
              >
                {hero.cta}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 ease-quiet group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="link-arrow eyebrow text-[10px] text-ivory/70 transition-colors duration-500 hover:text-ivory"
              >
                {hero.secondaryCta}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Medallion: right five columns on desktop only. */}
          <div
            className="hero-rise hidden flex-col items-center text-center lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:flex"
            style={{ animationDelay: '0.34s' }}
          >
            <div className="relative aspect-square w-[min(31vw,25rem)]">
              <div className="emblem-glow absolute inset-0 rounded-full" aria-hidden="true" />
              <Emblem className="absolute inset-0 h-full w-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Logo id="logo-hero" layout="mark" className="emblem-mark h-auto w-[36%]" />
              </div>
            </div>

            <p className="hero-wordmark mt-1 font-serif text-[clamp(1.55rem,2.1vw,2rem)] font-light uppercase text-ivory">
              {site.name}
            </p>
            <div
              className="hairline-glow mt-7 w-full max-w-[17rem]"
              aria-hidden="true"
            />
            <p className="eyebrow mt-5 text-[10px] text-slate">{hero.principles}</p>
          </div>
        </div>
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

      <div className="container-x relative z-10 flex items-center justify-between gap-6 pb-6 pt-4 lg:pb-8">
        <p className="eyebrow text-[10px] text-slate">{hero.cities}</p>
        <a
          href="#about"
          aria-label={site.a11y.scrollToAbout}
          className="group flex items-center gap-3 text-slate transition-colors duration-500 hover:text-ivory"
        >
          <span className="eyebrow text-[10px]">{hero.scrollLabel}</span>
          <span
            className="relative block h-8 w-px overflow-hidden bg-ivory/15"
            aria-hidden="true"
          >
            <span className="scroll-line absolute inset-0 block bg-silver" />
          </span>
        </a>
      </div>
    </section>
  );
}
