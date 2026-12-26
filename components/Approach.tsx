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
      className="focus-on-light section-y surface-light text-ink"
    >
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-40">
            <Reveal>
              <SectionHeading
                id="approach-heading"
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
            <li key={step.number} className="border-t border-ink/15 first:border-t-0 first:pt-0">
              <Reveal>
                <div className="grid gap-10 py-14 sm:grid-cols-[13rem_1fr] sm:items-center sm:gap-14 lg:py-20">
                  <div className="w-40 sm:w-full">
                    <StepDrawing name={step.drawing} className="h-auto w-full" />
                  </div>

                  <div>
                    <p className="eyebrow text-ink-soft">{step.number}</p>
                    <h3 className="t-h2 mt-5">{step.title}</h3>
                    <p className="t-body mt-6 max-w-md text-ink-soft">{step.description}</p>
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
