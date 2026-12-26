'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import dynamic from 'next/dynamic';
import Logo from '@/components/Logo';
import { site } from '@/content/site';
import { useActiveSection } from '@/lib/use-active-section';

const DESKTOP_QUERY = '(min-width: 1024px)';
const loadMobileMenu = () => import('@/components/MobileMenu');
const MobileMenu = dynamic(loadMobileMenu);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const activeSection = useActiveSection(site.nav);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Solid header once the page scrolls past the top of the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      window.setTimeout(() => toggleRef.current?.focus(), 0);
    }
  }, []);

  // Mobile menu: lock page scroll, trap focus, close on Escape, and make the
  // rest of the page inert while the overlay is open.
  useEffect(() => {
    if (!open) return;

    const main = document.querySelector<HTMLElement>('main');
    const footer = document.querySelector<HTMLElement>('footer');
    const previousOverflow = document.body.style.overflow;
    main?.setAttribute('inert', '');
    footer?.setAttribute('inert', '');
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== 'Tab') return;
      const root = wrapperRef.current;
      if (!root) return;

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !root.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      main?.removeAttribute('inert');
      footer?.removeAttribute('inert');
    };
  }, [open, closeMenu]);

  // Close the mobile menu if the viewport grows to desktop width.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggleMenu = () => {
    startTransition(() => setOpen((value) => !value));
  };

  const onMobileNavClick = (href: string) => {
    setOpen(false);
    if (!href.startsWith('#')) return;
    const targetId = href.slice(1);

    // Return keyboard users to the section they chose once the menu has closed.
    window.setTimeout(() => {
      document.getElementById(targetId)?.focus({ preventScroll: true });
    }, 0);
  };

  const solid = scrolled || open;

  return (
    <div ref={wrapperRef}>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-700 ease-quiet ${
          solid ? 'header-solid' : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <a
            href="#top"
            onClick={() => closeMenu()}
            className="relative flex shrink-0 items-center"
          >
            <Logo
              id="logo-header"
              layout="horizontal"
              className="h-14 w-auto md:h-16"
            />
          </a>

          <nav
            aria-label={site.a11y.primaryNav}
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {site.nav.map((item) => {
              const current = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={current ? 'location' : undefined}
                  className={`nav-link eyebrow text-[11px] transition-colors duration-500 hover:text-ivory ${
                    current ? 'is-active text-ivory' : 'text-ivory/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={site.investorAccess.href}
            className="cta-outline hidden shrink-0 items-center px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.24em] lg:inline-flex"
          >
            {site.investorAccess.label}
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-ivory transition-opacity duration-500 hover:opacity-70 lg:hidden"
            aria-expanded={open}
            aria-controls={open ? 'mobile-menu' : undefined}
            aria-busy={isPending || undefined}
            aria-label={open ? site.a11y.closeMenu : site.a11y.openMenu}
            onPointerEnter={() => void loadMobileMenu()}
            onTouchStart={() => void loadMobileMenu()}
            onFocus={() => void loadMobileMenu()}
            onClick={toggleMenu}
          >
            <span className="relative block h-2.5 w-6" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-500 ease-quiet ${
                  open ? 'translate-y-[4.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-6 bg-current transition-transform duration-500 ease-quiet ${
                  open ? '-translate-y-[4.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {open ? <MobileMenu menuRef={menuRef} onNavigate={onMobileNavClick} /> : null}
    </div>
  );
}
