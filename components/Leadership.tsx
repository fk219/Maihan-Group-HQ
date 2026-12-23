'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { site } from '@/content/site';
import type { TeamMember } from '@/content/team';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import GemMark from '@/components/GemMark';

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
      className="obsidian-field relative overflow-hidden py-24 text-ivory md:py-32 lg:py-40"
    >
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            id="leadership-heading"
            eyebrow={site.leadership.eyebrow}
            title={site.leadership.title}
            accent={site.leadership.titleAccent}
            intro={site.leadership.intro}
            tone="dark"
            align="center"
          />
        </Reveal>

        {/* Flex-wrap keeps the last row centred at 1, 2 and 3 columns. */}
        <div className="mt-16 flex flex-wrap justify-center gap-6 lg:mt-20 lg:gap-8">
          {team.map((member) => {
            const displayName = member.pending
              ? (member.displayName ?? member.name)
              : member.name;

            return (
              <Reveal
                key={member.id}
                className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.3333rem)]"
              >
                <article className="brass-frame group flex h-full flex-col transition-shadow duration-500">
                  <div className="leader-plate relative m-2.5 mb-0 aspect-[3/4] overflow-hidden bg-[#0b0d12]">
                    {member.photo ? (
                      <Image
                        src={member.photo}
                        alt={member.photoAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={member.photoAlt}
                        className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(120%_100%_at_50%_0%,#141923_0%,#0a0d13_55%,#05070b_100%)]"
                      >
                        <GemMark className="absolute h-[74%] w-auto text-gold/20" />
                        <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/45 bg-[#080a10]/85 font-serif text-4xl italic text-gold-light shadow-[0_0_0_8px_rgba(201,168,76,0.05)]">
                          {member.initials ?? 'DK'}
                        </span>
                        <span className="eyebrow relative mt-6 text-[10px] text-gold/85">
                          {site.leadership.photoPending}
                        </span>
                      </div>
                    )}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#05070a]/85 to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-7">
                    <span className="brass-bar mb-5 block h-px w-full" aria-hidden="true" />

                    <h3 className="font-serif text-[1.7rem] leading-tight text-ivory">
                      {displayName}
                    </h3>

                    {member.pending ? (
                      <>
                        <p className="mt-2 text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-gold">
                          {site.leadership.pendingLabel}
                        </p>
                        <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-ivory/70">
                          {site.leadership.pendingNote}
                        </p>
                        <div className="mt-auto pt-6">
                          <div className="flex items-center border-t border-gold/20 pt-5">
                            <a
                              href="#contact"
                              className="group/btn inline-flex min-h-11 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
                            >
                              {site.leadership.pendingCta}
                              <span
                                aria-hidden="true"
                                className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                              >
                                →
                              </span>
                            </a>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="mt-2 text-[11px] font-medium uppercase leading-relaxed tracking-[0.16em] text-gold">
                          {member.title}
                        </p>
                        <p className="mt-4 text-[14.5px] leading-relaxed text-ivory/70">
                          {member.summary}
                        </p>
                        <div className="mt-auto pt-6">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 pt-5">
                            {member.emailIsPlaceholder ? (
                              <span className="inline-flex min-h-11 items-center text-[12px] tracking-wide text-slate">
                                {member.email}
                              </span>
                            ) : (
                              <a
                                href={`mailto:${member.email}`}
                                className="inline-flex min-h-11 items-center break-all text-[12px] tracking-wide text-slate transition-colors hover:text-gold"
                              >
                                {member.email}
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={(event) => openProfile(member, event.currentTarget)}
                              aria-haspopup="dialog"
                              aria-label={`${site.leadership.readMore} — ${member.name}`}
                              className="group/btn inline-flex min-h-11 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
                            >
                              {site.leadership.readMore}
                              <span
                                aria-hidden="true"
                                className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                              >
                                →
                              </span>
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
              className="absolute right-3 top-3 z-30 inline-flex h-11 w-11 items-center justify-center border border-gold/35 bg-[#0a0d12]/85 text-ivory/85 backdrop-blur transition-colors hover:border-gold hover:text-gold"
            >
              <span aria-hidden="true" className="text-xl leading-none">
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
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070a]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20"
                  aria-hidden="true"
                />
              </div>
            ) : null}

            <div className="leader-dialog-panel relative">
              {active.photo ? (
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0b0d12] md:hidden">
                  <Image
                    src={active.photo}
                    alt={active.photoAlt}
                    fill
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070a]/60 to-transparent"
                    aria-hidden="true"
                  />
                </div>
              ) : null}

              <div className="relative px-6 pb-9 pt-8 sm:px-10 sm:pb-11 sm:pt-10 md:pt-14">
                <p className="eyebrow text-[10px] text-gold">{site.leadership.eyebrow}</p>
                <h2
                  id="leader-dialog-title"
                  className="mt-3 pr-14 font-serif text-[2rem] leading-[1.08] text-ivory sm:text-4xl"
                >
                  {active.name}
                </h2>
                <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.16em] text-gold/90">
                  {active.title}
                </p>
                {!active.emailIsPlaceholder ? (
                  <a
                    href={`mailto:${active.email}`}
                    className="mt-2 inline-flex min-h-11 items-center break-all text-sm text-slate transition-colors hover:text-gold"
                  >
                    {active.email}
                  </a>
                ) : (
                  <span className="mt-2 inline-flex min-h-11 items-center text-sm text-slate">
                    {active.email}
                  </span>
                )}

                <span className="brass-bar mt-7 block h-px w-full" aria-hidden="true" />

                <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-ivory/80">
                  {active.bio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>

                {active.quote ? (
                  <blockquote className="mt-7 border-l border-gold pl-5">
                    <p className="font-serif text-xl italic leading-relaxed text-gold-light">
                      “{active.quote}”
                    </p>
                  </blockquote>
                ) : null}

                <div className="mt-9 border-t border-gold/15 pt-5">
                  <button
                    type="button"
                    onClick={closeDialog}
                    className="inline-flex min-h-11 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-light"
                  >
                    {site.leadership.close}
                    <span aria-hidden="true">×</span>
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
