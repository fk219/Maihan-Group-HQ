import Image from 'next/image';
import { site } from '@/content/site';
import { newsItems } from '@/content/news';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatPublished(isoDate?: string): string | null {
  if (!isoDate) return null;
  const date = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : dateFormatter.format(date);
}

export default function News() {
  const { news } = site;

  return (
    <section
      id="news"
      tabIndex={-1}
      aria-labelledby="news-heading"
      className="focus-on-light bg-ivory py-24 text-ink md:py-32 lg:py-40"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="news-heading"
            eyebrow={news.eyebrow}
            title={news.title}
            accent={news.titleAccent}
            intro={news.intro}
            tone="light"
          />
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-3 lg:mt-16 lg:gap-8">
          {newsItems.map((item, index) => {
            const published = formatPublished(item.publishedAt);
            const cta = item.cta === 'approach' ? news.approachCta : news.insightCta;
            const externalLink = item.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <Reveal key={item.id} className="h-full">
                <article className="journal-card group relative flex h-full flex-col border border-navy/10 bg-ivory-soft transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-gold-dark/45 hover:shadow-[0_32px_60px_-38px_rgba(13,27,42,0.5)] motion-reduce:hover:translate-y-0">
                  <div className="relative aspect-[3/2] overflow-hidden bg-navy/5">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      quality={80}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
                    />
                    <span
                      className="absolute left-0 top-0 inline-flex h-10 w-11 items-center justify-center border-b border-r border-gold/30 bg-navy/90 font-serif text-[15px] italic leading-none text-gold-light"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-navy/15 pb-3">
                      <span className="eyebrow text-[10px] text-gold-deep">
                        {item.category}
                      </span>
                      {published && item.publishedAt ? (
                        <time
                          dateTime={item.publishedAt}
                          className="text-[11px] uppercase tracking-[0.14em] text-ink-soft"
                        >
                          {published}
                        </time>
                      ) : null}
                    </div>

                    <h3 className="mt-5 font-serif text-[1.65rem] leading-[1.18] text-navy">
                      {item.href ? (
                        <a
                          href={item.href}
                          {...externalLink}
                          className="outline-none after:absolute after:inset-0"
                        >
                          {item.title}
                          {item.external ? (
                            <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                          ) : null}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>

                    <p className="mt-3 flex-1 text-[15px] leading-[1.8] text-ink-soft">
                      {item.excerpt}
                    </p>

                    <span
                      aria-hidden="true"
                      className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-deep transition-colors group-hover:text-navy"
                    >
                      {cta}
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
