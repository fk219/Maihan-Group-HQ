import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: site.notFound.title,
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-svh flex-col bg-obsidian text-ivory"
    >
      <div className="container-x relative flex flex-1 flex-col py-10">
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

        <div className="flex flex-1 flex-col justify-center py-24">
          <p className="eyebrow text-brass">404</p>
          <h1 className="t-display mt-8 max-w-[14ch]">{site.notFound.heading}</h1>
          <p className="t-lead mt-10 max-w-md text-mist">{site.notFound.text}</p>
          <Link
            href="/"
            className="group mt-14 inline-flex w-fit items-center gap-3 border-b border-ivory/40 pb-1 text-sm text-ivory transition-colors duration-500 hover:border-brass hover:text-brass"
          >
            {site.notFound.action}
            <span
              aria-hidden="true"
              className="transition-transform duration-500 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        <p className="eyebrow text-[10px] text-slate">{site.citiesLine}</p>
      </div>
    </main>
  );
}
