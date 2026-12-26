/**
 * Leadership profiles, in the same order as maihan-group.com.
 * Full bios and photos are taken from the existing Maihan codebase
 * (Clients/Maihan-Group/components/home/9_Leadership.tsx and public/images).
 *
 * Dr. Kongkiat Opaswongkarn's biography is summarised from the public
 * sources listed on his entry. It contains no claim of a Maihan role.
 */

export type TeamMember = {
  id: string;
  name: string;
  /** Public label used while the full profile is still pending. */
  displayName?: string;
  /** True while the public card should show a graceful "Profile to follow" state. */
  pending?: boolean;
  title: string;
  /** Omit when no contact address is published for the person. */
  email?: string;
  /** True when the email is still a [PLACEHOLDER] and must not be linked. */
  emailIsPlaceholder?: boolean;
  /** Short line shown on the card. */
  summary: string;
  /** Full bio, one entry per paragraph, shown in the Read more dialog. */
  bio: string[];
  /** Public sources the biography was taken from. */
  sources?: { label: string; href: string }[];
  /** Shown on the card and in the dialog when the biography is from outside the group. */
  affiliationNote?: string;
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
      'With a visionary approach that has redefined luxury, Nasser Qayumi founded Maihan Capital on a singular conviction. Maihan Capital, a founder-led enterprise specialising in rare gemstones, precious metals, international consultancy, and strategic investment opportunities.',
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
      "Praveen Loganathan is a technologist and entrepreneur who believes technology is the ultimate force multiplier for growth. With over 15 years of experience building high-performance platforms across fintech and digital ecosystems, he leads Maihan Capital's digital strategy and long-term innovation roadmap — architecting a future-ready digital backbone to power diversified growth.",
    ],
    quote: 'The companies that design their technology with intent today will define the markets of tomorrow.',
    photo: '/images/team/praveen-loganathan.webp',
    photoAlt: 'Portrait of Praveen Loganathan',
  },
  {
    id: 'dr-k',
    name: 'Dr. Kongkiat Opaswongkarn',
    title: 'Founder & CEO, Asia Plus Group Holdings',
    summary:
      'Founder and CEO of Asia Plus Group Holdings, one of the largest investment firms in Thailand.',
    affiliationNote:
      'Biography from public sources. It does not describe a role at Maihan Capital.',
    bio: [
      'Dr. Kongkiat Opaswongkarn is the founder and CEO of Asia Plus Group Holdings Public Company Limited, one of the largest investment firms in Thailand. He has pioneered over 20 large-scale M&A transactions and advised more than 100 entrepreneurs on raising funds through IPOs and private equity.',
      'He started his career at Kasikorn Bank in 1984. In 1989 he helped Baring Securities establish Baring Research (Thailand), serving as its first Managing Director until 1992, before founding Asset Plus. In 2003 he engineered the merger of Asset Plus and ABN AMRO Asia into Asia Plus Securities.',
      'He has served as Chairman of the Federation of Thai Capital Market Organizations, Chairman of the Securities Analysts Association, and CEO of the Export-Import Bank of Thailand.',
      'Recognition includes the World Economic Forum Global Leader of Tomorrow award (1995), the Euromoney Top 50 Financial Leaders ranking (1996), and Best CEO in the Listed Company category from the Stock Exchange of Thailand (2014).',
      'He holds a Bachelor of Engineering with First Class Honours from Chulalongkorn University and studied at the Wharton School of the University of Pennsylvania, where he earned an MBA with Distinction, followed by an MS and a PhD.',
    ],
    sources: [
      { label: 'LDS Investments profile', href: 'https://www.ldsinvestments.com/kongkiatopaswongkarn' },
      { label: 'Wikitia biography', href: 'https://wikitia.com/wiki/Kongkiat_Opaswongkarn' },
    ],
    photo: null,
    photoAlt: 'Monogram KO for Dr. Kongkiat Opaswongkarn. No portrait is published.',
    initials: 'KO',
  },
];
