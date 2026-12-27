import type { Metadata } from 'next';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: site.notFound.title,
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="surface-abyss relative flex min-h-svh flex-col overflow-hidden text-ivory"
    >
      <div className="container-x relative flex flex-1 flex-col py-10">
        <Link href="/" className="inline-flex w-fit">
          <Logo id="logo-404" layout="horizontal" className="h-11 w-auto" />
        </Link>

        <div className="flex flex-1 flex-col justify-center py-24">
          <p className="eyebrow flex items-center gap-4 text-silver">
            <span className="h-px w-8 bg-silver/50" aria-hidden="true" />
            404
          </p>
          <h1 className="t-display mt-7 max-w-[14ch]">{site.notFound.heading}</h1>
          <p className="t-lead mt-9 max-w-md text-mist">{site.notFound.text}</p>
          <Link
            href="/"
            className="link-arrow mt-10 w-fit border-b border-ivory/35 pb-1 text-sm text-ivory transition-colors duration-500 hover:border-silver hover:text-silver-bright"
          >
            {site.notFound.action}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="rule-gradient mb-5" aria-hidden="true" />
        <p className="eyebrow text-[10px] text-slate">{site.citiesLine}</p>
      </div>
    </main>
  );
}
