import Image from 'next/image';
import { site } from '@/content/site';

/**
 * Hero text is server-rendered and always visible.
 * The entrance is a CSS transform only, so it never hides content and never
 * depends on JavaScript. The parallax backdrop and copy drift are CSS
 * scroll-driven animations, layered on top and disabled for reduced motion.
 */
export default function Hero() {
  return (
    <section
      id="top"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="hero-field relative flex min-h-svh items-center overflow-hidden pb-32 pt-28"
    >
      {/* Oversized backdrop so the parallax drift never reveals an edge. */}
      <div className="hero-media">
        <Image
          src={site.hero.image.src}
          alt={site.hero.image.alt}
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
      </div>
      {/* Wide screens: dark on the text side, open on the skyline side. */}
      <div
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(8,18,30,0.97)_0%,rgba(8,18,30,0.93)_40%,rgba(8,18,30,0.86)_60%,rgba(8,18,30,0.48)_74%,rgba(8,18,30,0.26)_100%)] lg:block"
        aria-hidden="true"
      />
      {/* Small screens: even shade behind full-width text. */}
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,30,0.84)_0%,rgba(8,18,30,0.78)_42%,rgba(8,18,30,0.93)_100%)] lg:hidden"
        aria-hidden="true"
      />
      {/* Header and scroll cue sit on darker edges. */}
      <div
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-navy-deep/85 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-deep/90 to-transparent"
        aria-hidden="true"
      />
      <div className="hero-lines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="hero-copy container-x relative">
        <p className="eyebrow hero-rise text-gold">{site.hero.eyebrow}</p>

        <h1
          id="hero-heading"
          style={{ animationDelay: '0.12s' }}
          className="hero-rise mt-7 max-w-5xl font-serif text-[clamp(3rem,9vw,6.75rem)] font-light leading-[0.98] tracking-[-0.015em] text-ivory"
        >
          {site.hero.headlineTop}
          <br />
          <em className="italic text-gold-light">{site.hero.headlineAccent}</em>
        </h1>

        <p
          style={{ animationDelay: '0.26s' }}
          className="hero-rise mt-8 max-w-2xl text-base leading-relaxed text-ivory/75 md:text-lg"
        >
          {site.hero.subtext}
        </p>
      </div>

      <div className="hero-cue absolute inset-x-0 bottom-8 z-10 flex justify-center">
        <a
          style={{ animationDelay: '0.55s' }}
          href="#about"
          aria-label={site.a11y.scrollToAbout}
          className="hero-rise flex flex-col items-center gap-3 text-[10px] font-medium uppercase tracking-[0.32em] text-ivory/70 transition-colors hover:text-gold"
        >
          <span>{site.hero.scrollLabel}</span>
          <span className="flex h-12 flex-col items-center" aria-hidden="true">
            <span className="scroll-line block h-8 w-px bg-gold" />
            <svg viewBox="0 0 14 8" className="h-2 w-3.5 text-gold" fill="none">
              <path d="M1 1l6 6 6-6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
