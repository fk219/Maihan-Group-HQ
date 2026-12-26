import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

/**
 * Services by theme, in one quiet ledger: a hairline above each entry, a serif
 * title and a short description. No imagery, so the section reads as an
 * investment offering rather than a catalogue.
 */
export default function Strategies() {
  const { strategies } = site;

  return (
    <section
      id="strategies"
      tabIndex={-1}
      aria-labelledby="strategies-heading"
      className="focus-on-light section-y surface-dark text-ivory"
    >
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <Reveal>
              <SectionHeading
                id="strategies-heading"
                eyebrow={strategies.eyebrow}
                title={strategies.title}
                accent={strategies.titleAccent}
                intro={strategies.intro}
                tone="dark"
              />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {strategies.items.map((item, index) => (
            <li key={item.title} className="border-t border-ivory/14 first:border-t-0 first:pt-0">
              <Reveal>
                <div className="grid gap-4 py-12 sm:grid-cols-[4rem_1fr] sm:gap-10 lg:py-14">
                  <p className="eyebrow pt-2 text-[10px] text-slate">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <div>
                    <h3 className="t-h3">{item.title}</h3>
                    <p className="t-body mt-4 max-w-md text-mist">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
