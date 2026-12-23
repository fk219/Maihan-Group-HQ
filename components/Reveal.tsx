import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Gentle fade-up as the element scrolls into view.
 * Pure CSS (scroll-driven animation): content is visible by default, so it
 * never depends on JavaScript, hydration or motion settings.
 */
export default function Reveal({ children, className }: RevealProps) {
  return <div className={className ? `reveal-scroll ${className}` : 'reveal-scroll'}>{children}</div>;
}
