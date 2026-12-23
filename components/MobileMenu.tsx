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
      className="fixed inset-0 z-40 flex flex-col bg-navy pt-20 lg:hidden"
    >
      <nav
        aria-label={site.a11y.primaryNav}
        className="container-x flex flex-1 flex-col overflow-y-auto overscroll-contain py-6 sm:py-8"
      >
        <ul className="flex flex-col">
          {site.nav.map((item) => (
            <li key={item.href} className="border-b border-ivory/10">
              <a
                href={item.href}
                onClick={() => onNavigate(item.href)}
                className="group flex items-center justify-between py-4 font-serif text-[2rem] leading-tight text-ivory transition-colors hover:text-gold-light"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="font-sans text-base text-gold/70 transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-2 pt-10 text-sm text-slate">
          <p>
            <a href={`mailto:${site.contactEmail}`} className="transition-colors hover:text-gold">
              {site.contactEmail}
            </a>
          </p>
          <p>{site.citiesLine}</p>
        </div>
      </nav>
    </motion.div>
  );
}
