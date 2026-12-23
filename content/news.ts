/**
 * Typed local news and perspectives for the News section.
 *
 * The first two cards link to official Maihan Group insights (titles, excerpts
 * and dates as published on maihan-group.com/blog). The third is an original
 * group perspective authored for this site; it carries no date because it is
 * not a dated announcement. Replace or extend this array as updates are confirmed.
 */

export type NewsItem = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: { src: string; alt: string };
  /** ISO date (YYYY-MM-DD) for dated, published insights. */
  publishedAt?: string;
  /** Link to the full item. External links open in a new tab. */
  href?: string;
  external?: boolean;
  /** Selects the call-to-action copy stored in content/site.ts. */
  cta?: 'insight' | 'approach';
};

export const newsItems: NewsItem[] = [
  {
    id: 'rare-gemstone-investments-2026',
    category: 'Gemstones',
    title: 'The Rise of Rare Gemstone Investments in 2026',
    excerpt:
      'Discover why high-net-worth individuals are diversifying their portfolios with unheated rubies and Kashmir sapphires as a premier alternative asset class.',
    image: {
      src: '/images/editorial/news-gemstones.jpg',
      alt: 'Brilliant-cut diamonds scattered on a dark surface',
    },
    publishedAt: '2026-04-30',
    href: 'https://www.maihan-group.com/blog/rare-gemstone-investments-2026',
    external: true,
    cta: 'insight',
  },
  {
    id: 'precious-metals-market-2026',
    category: 'Metals',
    title: 'Navigating the Precious Metals Market in 2026',
    excerpt:
      'An institutional-grade analysis of gold and platinum arbitrage strategies in the current macroeconomic climate and what it means for your portfolio.',
    image: {
      src: '/images/editorial/news-metals-gold.jpg',
      alt: 'Abstract folds of gold-toned metal',
    },
    publishedAt: '2026-04-15',
    href: 'https://www.maihan-group.com/blog/navigating-precious-metals',
    external: true,
    cta: 'insight',
  },
  {
    id: 'patient-ownership',
    category: 'Perspective',
    title: 'The case for patient ownership',
    excerpt:
      'A long view asks different questions. We look for sound businesses, clear governance and people who keep their word — then give each company time to prove it.',
    image: {
      src: '/images/editorial/news-perspective.jpg',
      alt: 'Dubai at night seen from above, with roads and towers lit across the city',
    },
    href: '#approach',
    cta: 'approach',
  },
];
