import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import StepDrawing from '@/components/StepDrawing';

export default function Approach() {
  const { approach } = site;

  return (
    <section
      id="approach"
      tabIndex={-1}
      aria-labelledby="approach-heading"
      className="focus-on-light section-y surface-platinum relative text-ink"
    >
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <Reveal>
              <SectionHeading
                id="approach-heading"
                index="03"
                eyebrow={approach.eyebrow}
                title={approach.title}
                accent={approach.titleAccent}
                intro={approach.intro}
                tone="light"
              />
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {approach.steps.map((step) => (
            <li key={step.number} className="border-t border-ink/12 first:border-t-0 first:pt-0">
              <Reveal>
                <div className="grid gap-8 py-12 sm:grid-cols-[12.5rem_1fr] sm:items-center sm:gap-12 lg:py-16">
                  <div className="w-36 sm:w-full sm:max-w-[13.5rem]">
                    <StepDrawing name={step.drawing} className="h-auto w-full" />
                  </div>

                  <div>
                    <p className="eyebrow text-silver-ink">{step.number}</p>
                    <h3 className="t-h2 mt-4">{step.title}</h3>
                    <p className="t-body mt-5 max-w-md text-ink-soft">{step.description}</p>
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
