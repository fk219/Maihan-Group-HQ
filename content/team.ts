/**
 * Leadership profiles, in the same order as maihan-group.com.
 * Full bios and photos are taken from the existing Maihan codebase
 * (Clients/Maihan-Group/components/home/9_Leadership.tsx and public/images).
 *
 * Dr. K is not yet in the Maihan codebase, so those fields stay as
 * [PLACEHOLDER] values until the client confirms them.
 */

export type TeamMember = {
  id: string;
  name: string;
  /** Public label used while the full profile is still pending. */
  displayName?: string;
  /** True while the public card should show a graceful "Profile to follow" state. */
  pending?: boolean;
  title: string;
  email: string;
  /** True when the email is still a [PLACEHOLDER] and must not be linked. */
  emailIsPlaceholder?: boolean;
  /** Short line shown on the card. */
  summary: string;
  /** Full bio, one entry per paragraph, shown in the Read more dialog. */
  bio: string[];
  quote?: string;
  /** Path under /public, or null when no photo is available yet. */
  photo: string | null;
  photoAlt: string;
  /** Initials shown in the photo placeholder when photo is null. */
  initials?: string;
};

export const team: TeamMember[] = [
  {
    id: 'nasser-qayumi',
    name: 'Nasser Qayumi',
    title: 'Founder, Group CEO & Chairman',
    email: 'nasser@maihan-group.com',
    summary: 'Consultancy and commodity trading background with international reach.',
    bio: [
      'With a visionary approach that has redefined luxury, Nasser Qayumi founded Maihan Holdings on a singular conviction. Maihan Holdings, a founder-led enterprise specialising in rare gemstones, precious metals, international consultancy, and strategic investment opportunities.',
      'With over a decade of consultancy experience and five years in commodity trading, he brings a globally informed perspective shaped by leadership across Europe, the Middle East, the United States, Africa, and Asia. His background spans market expansion, high-value relationship management, strategic investment counsel, and asset management.',
      'Nasser is recognised for a discreet, relationship-led approach to business, combining insight, international reach, and a long-term view of value creation for investors and partners alike.',
    ],
    quote: 'Excellence is not a goal — it is the standard we refuse to compromise.',
    photo: '/images/team/nasser-qayumi.webp',
    photoAlt: 'Portrait of Nasser Qayumi',
  },
  {
    id: 'basir-qayumi',
    name: 'Basir Qayumi',
    title: 'Co-Founder & Chief Operating Officer',
    email: 'Basir@maihan-group.com',
    summary: 'Experience in banking, consulting and real estate.',
    bio: [
      'Basir Qayumi is the COO & Co-Founder, bringing a multidisciplinary background across banking, consulting, and real estate to drive growth in the precious metals and commodities space.',
      'He has built and led a consultancy firm focused on scaling businesses and improving operational efficiency, developed strong financial and risk expertise through his banking career, and previously served as CEO of a real estate company in Dubai, managing high-value assets and transactions.',
      'Today, he combines financial insight, operational execution, and asset-driven strategy to scale a modern investment and commodities business.',
    ],
    quote: 'Every stone tells a story — our duty is to honour its truth.',
    photo: '/images/team/basir-qayumi.webp',
    photoAlt: 'Portrait of Basir Qayumi',
  },
  {
    id: 'gavin-opaswongkarn',
    name: 'Gavin Opaswongkarn',
    title: 'Co-Founder & Chief Representative, South Asia',
    email: 'gavin@maihan-group.com',
    summary: '15+ years in listed securities, private equity and corporate strategy.',
    bio: [
      'Gavin Opaswongkarn is an experienced investment and business strategist with over 15 years of expertise in listed securities and private equity. He specializes in capital raising, corporate strategy, and scaling businesses, with a strong track record of driving growth, profitability, and long-term value.',
      'He has led fundraising initiatives for private companies and technology startups both domestically and internationally, while developing strategies to strengthen competitive positioning. As an entrepreneur and executive leader, he has co-founded ventures introducing innovative SEO technologies to the Thai market, expanded revenue through strategic partnerships, and oversaw business direction at the leadership level.',
      'Currently, Gavin plays a key role in business transformation, including mergers and acquisitions, corporate restructuring, and valuation enhancement, while actively building strategic partnerships across Southeast Asia to unlock new growth opportunities.',
    ],
    quote: 'Strategic vision transforms opportunity into lasting legacy.',
    photo: '/images/team/gavin-opaswongkarn.webp',
    photoAlt: 'Portrait of Gavin Opaswongkarn',
  },
  {
    id: 'praveen-loganathan',
    name: 'Praveen Loganathan',
    title: 'Co-Founder & Chief Technology Officer',
    email: 'praveen@maihan-group.com',
    summary: '15+ years building platforms across fintech and digital ecosystems.',
    bio: [
      "Praveen Loganathan is a technologist and entrepreneur who believes technology is the ultimate force multiplier for growth. With over 15 years of experience building high-performance platforms across fintech and digital ecosystems, he leads Maihan Holdings' digital strategy and long-term innovation roadmap — architecting a future-ready digital backbone to power diversified growth.",
    ],
    quote: 'The companies that design their technology with intent today will define the markets of tomorrow.',
    photo: '/images/team/praveen-loganathan.webp',
    photoAlt: 'Portrait of Praveen Loganathan',
  },
  {
    id: 'dr-k',
    name: 'Dr. [FULL NAME]',
    displayName: 'Dr. K',
    pending: true,
    title: '[TITLE]',
    email: '[EMAIL]',
    emailIsPlaceholder: true,
    summary: '[SHORT BIO]',
    bio: ['[BIO]'],
    photo: null,
    photoAlt: 'Portrait of Dr. K to be confirmed',
    initials: 'DK',
  },
];
