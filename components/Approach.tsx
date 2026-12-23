import { site } from '@/content/site';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import StepDrawing from '@/components/StepDrawing';
import GemMark from '@/components/GemMark';

/**
 * Velvet-onyx Approach: a pinned editorial header on the left and three
 * engraved gold line drawings (rough, plan, matched pair) on the right.
 * The drawings are server-rendered SVG; no animation JavaScript is shipped.
 */
export default function Approach() {
  const { approach } = site;

  return (
    <section
      id="approach"
      tabIndex={-1}
      aria-labelledby="approach-heading"
      className="velvet-onyx relative overflow-hidden py-24 text-ivory md:py-32 lg:py-40"
    >
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading
                  id="approach-heading"
                  eyebrow={approach.eyebrow}
                  title={approach.title}
                  accent={approach.titleAccent}
                  intro={approach.intro}
                  tone="dark"
                />
              </Reveal>
              <Reveal className="mt-10 hidden lg:block">
                <div className="flex items-center gap-4">
                  <GemMark className="h-10 w-8 shrink-0 text-gold/60" />
                  <span
                    className="h-px flex-1 bg-gradient-to-r from-gold/45 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          <ol className="velvet-steps lg:col-span-7">
            {approach.steps.map((step) => (
              <li key={step.number} className="group relative">
                <span className="velvet-rule" aria-hidden="true" />
                <div className="grid gap-8 py-10 sm:grid-cols-[15rem_1fr] sm:items-center sm:gap-10 lg:py-14">
                  <div className="relative mx-auto w-full max-w-[15rem]">
                    <div className="engraving-panel aspect-[248/300]">
                      <StepDrawing name={step.drawing} className="h-auto w-[72%]" />
                    </div>
                  </div>

                  <div>
                    <p
                      className="font-serif text-[2.4rem] italic leading-none text-gold-light/90"
                      aria-hidden="true"
                    >
                      {step.number}
                    </p>
                    <h3 className="mt-4 font-serif text-3xl leading-tight text-ivory md:text-4xl">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.85] text-ivory/72">
                      {step.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
