'use client';

import { startTransition, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { site } from '@/content/site';
import GemMark from '@/components/GemMark';

const loadContactForm = () => import('@/components/ContactForm');
const ContactForm = dynamic(loadContactForm, { ssr: false });

/**
 * The form is the only part of the page that needs React Hook Form and Zod.
 * It sits on an ivory paper "folio" sheet inside the dark Contact section.
 * Its JavaScript loads only when the contact section approaches the viewport,
 * keeping the initial mobile bundle and main-thread work small.
 */
export default function DeferredContactForm() {
  const { contact } = site;
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    let cancelled = false;
    const reveal = () => {
      void loadContactForm();
      startTransition(() => {
        if (!cancelled) setReady(true);
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      reveal();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          reveal();
        }
      },
      { rootMargin: '700px 0px' },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="folio-sheet focus-on-light">
      <span className="folio-fold" aria-hidden="true" />

      <div className="relative z-10">
        <div className="folio-masthead">
          <span className="inline-flex items-center gap-2.5">
            <GemMark className="h-5 w-4 shrink-0 text-gold-dark" />
            <span className="font-serif text-[1.2rem] leading-none tracking-[0.02em] text-navy">
              {site.name}
            </span>
          </span>
          <span className="eyebrow text-[9px] text-gold-deep">{contact.eyebrow}</span>
        </div>

        {ready ? (
          <ContactForm />
        ) : (
          <>
            <div aria-hidden="true" className="min-h-[540px] pt-2">
              <div className="h-8 w-52 bg-navy/10" />
              <div className="mt-3 h-3 w-40 bg-navy/10" />

              <div className="mt-8 grid gap-7 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <div className="h-3 w-24 bg-navy/10" />
                  <div className="mt-4 h-11 border-b border-navy/15" />
                </div>
                <div>
                  <div className="h-3 w-16 bg-navy/10" />
                  <div className="mt-4 h-11 border-b border-navy/15" />
                </div>
                <div>
                  <div className="h-3 w-16 bg-navy/10" />
                  <div className="mt-4 h-11 border-b border-navy/15" />
                </div>
                <div className="sm:col-span-2">
                  <div className="h-3 w-20 bg-navy/10" />
                  <div className="mt-4 h-36 border-b border-navy/15" />
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <div className="h-12 w-44 border border-navy/20 bg-navy/5" />
                <div className="h-3 w-40 bg-navy/10" />
              </div>
            </div>

            <noscript>
              <p className="mt-6 border border-gold-dark/40 bg-gold/5 p-4 text-sm leading-relaxed text-navy">
                {contact.formFallback}
              </p>
            </noscript>
          </>
        )}
      </div>
    </div>
  );
}
