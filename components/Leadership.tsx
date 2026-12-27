'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { site } from '@/content/site';
import type { TeamMember } from '@/content/team';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';

export default function Leadership({ team }: { team: TeamMember[] }) {
  const [active, setActive] = useState<TeamMember | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const openProfile = (member: TeamMember, trigger: HTMLButtonElement) => {
    openerRef.current = trigger;
    setActive(member);
  };

  // Open or close the native dialog as `active` changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  // Lock page scroll while the dialog is open.
  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [active]);

  const closeDialog = useCallback(() => setActive(null), []);

  // Native dialog close (Escape, close button, backdrop) → return focus to the opener.
  const onDialogClose = () => {
    setActive(null);
    openerRef.current?.focus();
  };

  return (
    <section
      id="leadership"
      tabIndex={-1}
      aria-labelledby="leadership-heading"
      className="section-y surface-night relative text-ivory"
    >
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="leadership-heading"
            eyebrow={site.leadership.eyebrow}
            title={site.leadership.title}
            accent={site.leadership.titleAccent}
            intro={site.leadership.intro}
            tone="dark"
          />
        </Reveal>

        {/* Flex-wrap keeps the last row centred at 1, 2 and 3 columns. */}
        <div className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-14 lg:mt-24 lg:gap-y-16">
          {team.map((member) => {
            const displayName = member.pending
              ? (member.displayName ?? member.name)
              : member.name;

            return (
              <Reveal
                key={member.id}
                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.333rem)]"
              >
                <article className="group flex h-full flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy-2 ring-1 ring-inset ring-ivory/10 transition-[box-shadow] duration-700 group-hover:ring-silver/30">
                    {member.photo ? (
                      <>
                        <Image
                          src={member.photo}
                          alt={member.photoAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="image-hover object-cover object-top"
                        />
                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
                          style={{
                            background:
                              'linear-gradient(0deg, rgba(8,19,38,0.72) 0%, rgba(8,19,38,0) 100%)',
                          }}
                          aria-hidden="true"
                        />
                      </>
                    ) : (
                      <div
                        role="img"
                        aria-label={member.photoAlt}
                        className="relative flex h-full w-full flex-col items-center justify-center"
                      >
                        <svg
                          className="pointer-events-none absolute inset-0 h-full w-full"
                          viewBox="0 0 400 500"
                          preserveAspectRatio="xMidYMid slice"
                          aria-hidden="true"
                        >
                          <g fill="none" stroke="rgba(201,211,224,0.17)" strokeWidth="1">
                            <circle cx="200" cy="232" r="118" />
                            <circle cx="200" cy="232" r="168" />
                          </g>
                        </svg>
                        <span className="relative font-serif text-[4.5rem] font-light italic leading-none tracking-tight text-silver-bright">
                          {member.initials ?? 'DK'}
                        </span>
                        <span className="eyebrow relative mt-5 text-[10px] text-slate">
                          {site.leadership.photoPending}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col pt-7">
                    <h3 className="t-h3">{displayName}</h3>

                    {member.pending ? (
                      <>
                        <p className="eyebrow mt-4 text-[10px] text-slate">
                          {site.leadership.pendingLabel}
                        </p>
                        <p className="t-small mt-5 max-w-xs text-mist">
                          {site.leadership.pendingNote}
                        </p>
                        <div className="mt-auto pt-10">
                          <div className="rule-dark mb-5" aria-hidden="true" />
                          <a
                            href="#contact"
                            className="link-arrow text-sm text-ivory hover:text-silver-bright"
                          >
                            {site.leadership.pendingCta}
                            <span aria-hidden="true">→</span>
                          </a>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="eyebrow mt-4 text-[10px] text-silver/80">{member.title}</p>
                        <p className="t-small mt-4 text-mist">{member.summary}</p>
                        {member.affiliationNote ? (
                          <p className="t-small mt-3 text-slate">{member.affiliationNote}</p>
                        ) : null}
                        <div className="mt-auto pt-10">
                          <div className="rule-dark mb-5" aria-hidden="true" />
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            {member.email ? (
                              member.emailIsPlaceholder ? (
                                <span className="t-small inline-flex min-h-11 items-center text-slate">
                                  {member.email}
                                </span>
                              ) : (
                                <a
                                  href={`mailto:${member.email}`}
                                  className="t-small inline-flex min-h-11 items-center break-all text-slate transition-colors duration-500 hover:text-ivory"
                                >
                                  {member.email}
                                </a>
                              )
                            ) : (
                              <span aria-hidden="true" />
                            )}

                            <button
                              type="button"
                              onClick={(event) => openProfile(member, event.currentTarget)}
                              aria-haspopup="dialog"
                              aria-label={`${site.leadership.readMore} — ${member.name}`}
                              className="link-arrow text-sm text-ivory transition-colors duration-500 hover:text-silver-bright"
                            >
                              {site.leadership.readMore}
                              <span aria-hidden="true">→</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="leader-dialog"
        aria-labelledby={active ? 'leader-dialog-title' : undefined}
        onClose={onDialogClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
      >
        {active ? (
          <div className="leader-dialog-layout relative">
            <button
              type="button"
              onClick={closeDialog}
              aria-label={site.leadership.close}
              className="absolute right-4 top-4 z-30 inline-flex h-11 w-11 items-center justify-center text-ivory/80 transition-colors duration-500 hover:text-ivory"
            >
              <span aria-hidden="true" className="text-2xl leading-none">
                ×
              </span>
            </button>

            {active.photo ? (
              <div className="leader-dialog-portrait relative hidden md:block">
                <Image
                  src={active.photo}
                  alt={active.photoAlt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            ) : null}

            <div className={`leader-dialog-panel relative ${active.photo ? '' : 'md:max-w-3xl md:mx-auto'}`}>
              {active.photo ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-navy-2 md:hidden">
                  <Image
                    src={active.photo}
                    alt={active.photoAlt}
                    fill
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : null}

              <div className="relative px-6 pb-12 pt-10 sm:px-12 sm:pt-16">
                <p className="eyebrow text-[10px] text-silver">{site.leadership.eyebrow}</p>
                <h2
                  id="leader-dialog-title"
                  className="t-h2 mt-5 pr-12 text-[clamp(2rem,3vw,2.75rem)]"
                >
                  {active.name}
                </h2>
                <p className="eyebrow mt-5 text-[10px] text-slate">{active.title}</p>
                {active.email && !active.emailIsPlaceholder ? (
                  <a
                    href={`mailto:${active.email}`}
                    className="t-small mt-4 inline-flex min-h-11 items-center break-all text-slate transition-colors duration-500 hover:text-ivory"
                  >
                    {active.email}
                  </a>
                ) : active.email ? (
                  <span className="t-small mt-4 inline-flex min-h-11 items-center text-slate">
                    {active.email}
                  </span>
                ) : null}

                <div className="rule-dark mt-8" aria-hidden="true" />

                <div className="t-body mt-8 space-y-5 text-mist">
                  {active.bio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {active.sources ? (
                  <div className="t-small mt-10 text-slate">
                    <p className="eyebrow text-[10px] text-silver">{site.leadership.sourcesLabel}</p>
                    <ul className="mt-3 space-y-1">
                      {active.sources.map((source) => (
                        <li key={source.href}>
                          <a
                            href={source.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-2 underline decoration-ivory/25 underline-offset-4 transition-colors duration-500 hover:text-ivory hover:decoration-silver"
                          >
                            {source.label}
                            <span aria-hidden="true">↗</span>
                            <span className="sr-only"> ({site.a11y.opensInNewTab})</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    {active.affiliationNote ? <p className="mt-4">{active.affiliationNote}</p> : null}
                  </div>
                ) : null}

                {active.quote ? (
                  <blockquote className="t-h3 mt-10 max-w-xl text-ivory/90">
                    “{active.quote}”
                  </blockquote>
                ) : null}

                <div className="mt-12">
                  <button
                    type="button"
                    onClick={closeDialog}
                    className="eyebrow inline-flex min-h-11 items-center gap-2 text-[10px] text-ivory transition-colors duration-500 hover:text-silver-bright"
                  >
                    {site.leadership.close}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
