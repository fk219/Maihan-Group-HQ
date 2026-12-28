import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

/**
 * Services by theme, on deep navy: a two-column ledger of hairline-topped
 * entries, each with a serif index numeral, a title and a description.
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
              index="02"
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
                <div className="ledger-item group grid gap-2 border-t border-ivory/10 py-9 transition-colors duration-500 hover:border-silver/35 sm:grid-cols-[3.25rem_1fr] sm:gap-5 lg:py-11">
                  <span className="font-serif text-[1.65rem] font-light italic leading-none text-slate transition-colors duration-500 group-hover:text-silver-bright">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="t-h3 transition-colors duration-500 group-hover:text-silver-bright">
                      {item.title}
                    </h3>
                    <p className="t-body mt-3 max-w-md text-mist">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <p className="t-small mt-12 max-w-2xl border-t border-ivory/10 pt-6 text-slate">
            {strategies.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
