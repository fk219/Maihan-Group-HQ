import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

/**
 * Services by theme, on deep navy: a two-column ledger of hairline-topped
 * entries, each with an index, a short tag, a serif title and a description.
 * No imagery, so the section reads as an investment offering.
 */
export default function Strategies() {
  const { strategies } = site;

  return (
    <section
      id="strategies"
      tabIndex={-1}
      aria-labelledby="strategies-heading"
      className="focus-on-light section-y surface-night relative text-ivory"
    >
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              id="strategies-heading"
              eyebrow={strategies.eyebrow}
              title={strategies.title}
              accent={strategies.titleAccent}
              tone="dark"
            />
          </Reveal>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="t-lead text-mist">{strategies.intro}</p>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-x-14 lg:mt-20 lg:grid-cols-2">
          {strategies.items.map((item, index) => (
            <li key={item.title}>
              <Reveal>
                <div className="group border-t border-ivory/12 py-9 transition-colors duration-500 hover:border-silver/40 lg:py-11">
                  <div className="flex items-baseline justify-between gap-6">
                    <span className="eyebrow text-[10px] text-slate">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="eyebrow text-right text-[10px] text-silver/80">{item.tag}</span>
                  </div>
                  <h3 className="t-h3 mt-6 transition-colors duration-500 group-hover:text-silver-bright">
                    {item.title}
                  </h3>
                  <p className="t-body mt-4 max-w-md text-mist">{item.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <p className="t-small mt-12 max-w-2xl border-t border-ivory/12 pt-6 text-slate">
            {strategies.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
