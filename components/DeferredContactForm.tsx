'use client';

import { startTransition, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { site } from '@/content/site';

const loadContactForm = () => import('@/components/ContactForm');
const ContactForm = dynamic(loadContactForm, { ssr: false });

/**
 * The form is the only part of the page that needs React Hook Form and Zod.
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
    <div ref={containerRef}>
      {ready ? (
        <ContactForm />
      ) : (
        <>
          <div aria-hidden="true" className="min-h-[520px]">
            <div className="h-9 w-56 bg-ivory/10" />
            <div className="mt-4 h-3 w-40 bg-ivory/10" />

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <div className="h-3 w-24 bg-ivory/10" />
                <div className="mt-5 h-11 border-b border-ivory/20" />
              </div>
              <div>
                <div className="h-3 w-16 bg-ivory/10" />
                <div className="mt-5 h-11 border-b border-ivory/20" />
              </div>
              <div>
                <div className="h-3 w-16 bg-ivory/10" />
                <div className="mt-5 h-11 border-b border-ivory/20" />
              </div>
              <div className="sm:col-span-2">
                <div className="h-3 w-20 bg-ivory/10" />
                <div className="mt-5 h-36 border-b border-ivory/20" />
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <div className="h-12 w-44 border border-ivory/25" />
              <div className="h-3 w-40 bg-ivory/10" />
            </div>
          </div>

          <noscript>
            <p className="t-small mt-8 border-t border-ivory/14 pt-6 text-mist">
              {contact.formFallback}
            </p>
          </noscript>
        </>
      )}
    </div>
  );
}
