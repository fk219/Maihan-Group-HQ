import Image from 'next/image';
import Logo from '@/components/Logo';
import { site } from '@/content/site';

/**
 * Full-bleed navy hero. A generated abstract field of silver arcs sits behind
 * a centred stack: eyebrow, the silver mark and wordmark, a glowing hairline,
 * the serif headline, a short subline and the outlined call to action. Silver
 * waves sweep the foot beside the city line and scroll cue. Motion is CSS only
 * and stops under reduced motion; content is never hidden.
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

      <div className="container-x relative z-10 flex flex-1 flex-col items-center justify-center pb-6 pt-28 text-center lg:pb-10 lg:pt-36">
        <div
          className="hero-rise flex items-center gap-4"
          style={{ animationDelay: '0.04s' }}
        >
          <span className="h-px w-8 bg-silver/50 sm:w-12" aria-hidden="true" />
          <p className="eyebrow text-[10px] text-silver/90">{hero.eyebrow}</p>
          <span className="h-px w-8 bg-silver/50 sm:w-12" aria-hidden="true" />
        </div>

        <div
          className="hero-rise mt-8 w-[min(62vw,21rem)] sm:mt-9 sm:w-[min(44vw,23rem)] lg:mt-10 lg:w-[min(30vw,25rem)]"
          style={{ animationDelay: '0.12s' }}
        >
          <Logo id="logo-hero" layout="stacked" className="h-auto w-full" />
        </div>

        <div
          className="hairline-glow hero-rise mt-9 w-full max-w-sm lg:mt-11"
          style={{ animationDelay: '0.22s' }}
          aria-hidden="true"
        />

        <h1
          id="hero-heading"
          className="hero-rise t-hero mt-8 max-w-5xl text-ivory sm:mt-9 lg:mt-10"
          style={{ animationDelay: '0.3s' }}
        >
          {hero.titleTop}{' '}
          <br className="hidden sm:block" />
          <em className="italic text-silver-bright">{hero.titleAccent}</em>
        </h1>

        <p
          className="hero-rise t-lead mx-auto mt-7 max-w-xl text-mist"
          style={{ animationDelay: '0.4s' }}
        >
          {hero.subline}
        </p>

        <a
          href={hero.ctaHref}
          className="btn-outline hero-rise group mt-9 inline-flex min-h-12 items-center justify-center gap-3 px-9 py-4 text-[11px] font-medium uppercase tracking-[0.28em] lg:mt-11"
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
              <stop offset="0.3" stopColor="#c6d3e5" stopOpacity="0.55" />
              <stop offset="0.62" stopColor="#eff4fb" stopOpacity="0.8" />
              <stop offset="0.86" stopColor="#c6d3e5" stopOpacity="0.38" />
              <stop offset="1" stopColor="#9fb4cf" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hero-wave-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a9bfdc" stopOpacity="0.11" />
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
              strokeWidth="1.6"
            />
            <path
              d="M-60 180 C 230 104, 450 220, 740 152 S 1230 82, 1500 162"
              fill="none"
              stroke="url(#hero-wave-line)"
              strokeWidth="1.1"
              opacity="0.65"
            />
            <path
              d="M-60 210 C 250 142, 470 240, 770 188 S 1250 130, 1500 200"
              fill="none"
              stroke="url(#hero-wave-line)"
              strokeWidth="0.9"
              opacity="0.4"
            />
            <path
              d="M-60 238 C 270 180, 500 262, 800 222 S 1270 178, 1500 236"
              fill="none"
              stroke="url(#hero-wave-line)"
              strokeWidth="0.8"
              opacity="0.25"
            />
          </g>
        </svg>
      </div>

      <div className="container-x relative z-10 flex items-center justify-between gap-6 pb-7 pt-4 lg:pb-9">
        <p className="eyebrow text-[10px] text-slate">{hero.cities}</p>
        <a
          href="#about"
          aria-label={site.a11y.scrollToAbout}
          className="group flex items-center gap-3 text-slate transition-colors duration-500 hover:text-ivory"
        >
          <span className="eyebrow text-[10px]">{hero.scrollLabel}</span>
          <span
            className="relative block h-9 w-px overflow-hidden bg-ivory/15"
            aria-hidden="true"
          >
            <span className="scroll-line absolute inset-0 block bg-silver" />
          </span>
        </a>
      </div>
    </section>
  );
}
