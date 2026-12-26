import Logo from '@/components/Logo';
import { site } from '@/content/site';

/**
 * Centred composition on a deep navy gradient: the silver mark and wordmark,
 * a hairline with a centre glow, the tagline, and an outlined call to action.
 * A silver wave sweeps the foot of the section. Motion is CSS only and stops
 * under reduced motion; content is never hidden.
 */
export default function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden surface-dark pb-40 pt-32 text-ivory lg:pb-48"
    >
      <div className="container-x relative flex flex-col items-center text-center">
        <div
          className="hero-rise w-[min(64vw,19rem)] sm:w-[min(42vw,22rem)] lg:w-[min(22vw,22rem)]"
          style={{ animationDelay: '0.05s' }}
        >
          <Logo id="logo-hero" layout="stacked" className="h-auto w-full" />
        </div>

        <div
          className="hairline-glow hero-rise mt-12 w-full max-w-md lg:mt-14"
          style={{ animationDelay: '0.18s' }}
          aria-hidden="true"
        />

        <h1
          id="hero-heading"
          className="hero-rise eyebrow mt-10 max-w-md text-balance text-[11px] leading-relaxed text-ivory/90 sm:text-xs lg:mt-12"
          style={{ animationDelay: '0.3s' }}
        >
          {site.hero.tagline}
        </h1>

        <a
          href={site.hero.ctaHref}
          className="hero-rise cta-outline mt-12 inline-flex min-h-12 items-center gap-3 px-9 py-4 text-[11px] font-medium uppercase tracking-[0.26em]"
          style={{ animationDelay: '0.42s' }}
        >
          {site.hero.cta}
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="wave-silver" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#7d8fa8" stopOpacity="0" />
              <stop offset="0.35" stopColor="#c9d3e0" stopOpacity="0.55" />
              <stop offset="0.7" stopColor="#e8edf4" stopOpacity="0.7" />
              <stop offset="1" stopColor="#7d8fa8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="hero-wave-drift">
            <path
              d="M-40 150 C 200 60, 420 190, 720 118 S 1200 46, 1480 130"
              fill="none"
              stroke="url(#wave-silver)"
              strokeWidth="1.4"
            />
            <path
              d="M-40 178 C 220 96, 460 210, 740 150 S 1220 92, 1480 168"
              fill="none"
              stroke="url(#wave-silver)"
              strokeWidth="1"
              opacity="0.6"
            />
            <path
              d="M-40 206 C 240 140, 480 226, 760 184 S 1230 140, 1480 200"
              fill="none"
              stroke="url(#wave-silver)"
              strokeWidth="0.8"
              opacity="0.4"
            />
          </g>
        </svg>
      </div>
    </section>
  );
}
