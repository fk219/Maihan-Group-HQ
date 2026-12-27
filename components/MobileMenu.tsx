'use client';

import { useEffect, type RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { site } from '@/content/site';

type MobileMenuProps = {
  menuRef: RefObject<HTMLDivElement | null>;
  onNavigate: (href: string) => void;
};

/**
 * Full-screen mobile navigation. It is loaded on demand by Navbar so Framer
 * Motion stays out of the initial page bundle.
 *
 * It sits outside <header> because the header's backdrop-filter would otherwise
 * become the containing block for a fixed child and collapse its height.
 */
export default function MobileMenu({ menuRef, onNavigate }: MobileMenuProps) {
  const reduceMotion = Boolean(useReducedMotion());

  // Move focus into the menu once its code has loaded and the overlay is mounted.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])')?.focus();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [menuRef]);

  return (
    <motion.div
      id="mobile-menu"
      ref={menuRef}
      initial={reduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
      className="surface-abyss fixed inset-0 z-40 flex flex-col pt-20 lg:hidden"
    >
      <div className="rule-gradient mx-6 mt-4" aria-hidden="true" />
      <nav
        aria-label={site.a11y.primaryNav}
        className="container-x flex flex-1 flex-col overflow-y-auto overscroll-contain py-6 sm:py-8"
      >
        <ul className="flex flex-col">
          {site.nav.map((item, index) => (
            <li key={item.href} className="border-b border-ivory/10">
              <a
                href={item.href}
                onClick={() => onNavigate(item.href)}
                className="group flex items-center justify-between gap-4 py-5 font-serif text-[2.1rem] leading-tight text-ivory transition-colors hover:text-silver-bright"
              >
                <span className="flex items-baseline gap-5">
                  <span className="font-sans text-[10px] font-medium tracking-[0.3em] text-slate">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="font-sans text-base text-slate transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.investorAccess.href}
          onClick={() => onNavigate(site.investorAccess.href)}
          className="btn-outline mt-10 inline-flex min-h-12 w-fit items-center justify-center px-8 py-4 text-[11px] font-medium uppercase tracking-[0.26em]"
        >
          {site.investorAccess.label}
        </a>

        <div className="mt-auto space-y-2 pt-10 text-sm text-slate">
          <p>
            <a href={`mailto:${site.contactEmail}`} className="transition-colors hover:text-silver-bright">
              {site.contactEmail}
            </a>
          </p>
          <p>{site.citiesLine}</p>
        </div>
      </nav>
    </motion.div>
  );
}
