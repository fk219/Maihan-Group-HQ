'use client';

import { useEffect, useState } from 'react';

/**
 * Returns the id of the section crossing a line at 45% of the viewport height.
 *
 * Adapted from the zip's use-active-section hook. The zip used an
 * IntersectionObserver with a zero-height root line; during QA that missed
 * sections when scrolling jumped large distances (anchor clicks, instant
 * jumps). Reading the six section rects once per animation frame on scroll
 * and resize is deterministic and costs almost nothing on a single page.
 */
export function useActiveSection(items: readonly { href: string }[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = items.map((item) => item.href).join('|');

  useEffect(() => {
    const ids = key
      .split('|')
      .map((href) => (href.startsWith('#') ? href.slice(1) : ''))
      .filter(Boolean);

    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current: string | null = null;

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          current = id;
          break;
        }
      }

      setActive(current);
    };

    const request = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [key]);

  return active;
}
