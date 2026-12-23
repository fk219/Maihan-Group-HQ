import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';
import GemMark from '@/components/GemMark';

export const metadata: Metadata = {
  title: site.notFound.title,
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="velvet-onyx relative flex min-h-svh flex-col overflow-hidden text-ivory"
    >
      <div className="container-x relative flex flex-1 flex-col py-8">
        <Link href="/" aria-label={site.logo.alt} className="inline-flex w-fit">
          <Image
            src={site.logo.src}
            alt={site.logo.alt}
            width={site.logo.width}
            height={site.logo.height}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <div className="flex flex-1 flex-col justify-center py-20">
          <GemMark className="h-12 w-9 text-gold/70" />
          <p className="eyebrow mt-8 text-gold">404</p>
          <h1 className="mt-4 max-w-2xl font-serif text-[clamp(2.75rem,7vw,5.5rem)] font-light leading-[0.98] tracking-[-0.015em] text-ivory">
            {site.notFound.heading}
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/70">
            {site.notFound.text}
          </p>
          <Link
            href="/"
            className="group mt-10 inline-flex w-fit items-center gap-3 border border-gold/60 px-6 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-gold transition-colors duration-300 hover:bg-gold hover:text-navy"
          >
            {site.notFound.action}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        <p className="text-[11px] uppercase tracking-[0.2em] text-slate">{site.citiesLine}</p>
      </div>
    </main>
  );
}
