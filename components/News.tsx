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
      className="focus-on-light section-y surface-light text-ink"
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

        <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10 lg:mt-32 lg:gap-10">
          {newsItems.map((item) => {
            const published = formatPublished(item.publishedAt);
            const cta = item.cta === 'approach' ? news.approachCta : news.insightCta;
            const externalLink = item.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <Reveal key={item.id} className="h-full">
                <article className="journal-card group flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      quality={80}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="image-hover object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-ink/15 pb-4">
                      <span className="eyebrow text-[10px] text-ink-soft">{item.category}</span>
                      {published && item.publishedAt ? (
                        <time
                          dateTime={item.publishedAt}
                          className="eyebrow text-[10px] text-ink-soft"
                        >
                          {published}
                        </time>
                      ) : null}
                    </div>

                    <h3 className="t-h3 mt-7">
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

                    <p className="t-small mt-4 flex-1 text-ink-soft">{item.excerpt}</p>

                    <span
                      aria-hidden="true"
                      className="mt-8 inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm text-ink transition-colors duration-500 group-hover:border-brass-ink group-hover:text-brass-ink self-start"
                    >
                      {cta}
                      <span className="transition-transform duration-500 group-hover:translate-x-0.5">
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
