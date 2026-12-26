/**
 * All site copy lives here, in one typed file.
 * Unconfirmed details are marked [PLACEHOLDER] — replace them before launch.
 */

export type NavItem = { label: string; href: string };

export type SiteImage = { src: string; alt: string };

export type CompanyDivision = {
  name: string;
  description: string;
  materials: string[];
  image?: SiteImage;
};

export type Company = {
  id: string;
  name: string;
  role: string;
  description: string;
  url: string;
  urlLabel: string;
  divisions: CompanyDivision[];
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
  drawing: 'rough' | 'plan' | 'pair';
};

export type Audience = {
  name: string;
  text: string;
};

export type Office = {
  city: string;
  label: string;
  addressLines: string[];
  phoneDisplay: string;
  phoneHref: string;
  countryCode: 'AE' | 'TH';
  image: SiteImage;
};

export type LegalLink = { label: string; href: string };

export const site = {
  name: 'Maihan Capital',
  meta: {
    title: 'Maihan Capital | Dubai-Based Investment Group',
    description:
      'Maihan Capital is a Dubai-based investment group working in gemstones and precious metals through Maihan Gems and Maihan Metals — one standard of stewardship, discipline and discretion.',
    keywords: [
      'Maihan Capital',
      'Maihan Gems',
      'Maihan Metals',
      'Dubai investment group',
      'gemstones Dubai',
      'precious metals Dubai',
      'tangible assets',
    ],
  },

  a11y: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuTitle: 'Menu',
    scrollToAbout: 'Scroll to the About section',
    opensInNewTab: 'opens in a new tab',
    backToTop: 'Back to top',
    emailIcon: 'Email',
    phoneIcon: 'Call',
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Our Companies', href: '#companies' },
    { label: 'Approach', href: '#approach' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'News', href: '#news' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  logo: {
    src: '/images/logo-capital.svg',
    alt: 'Maihan Capital logo',
    width: 655,
    height: 255,
  },

  hero: {
    eyebrow: 'Dubai · Investment Group',
    headlineTop: 'Capital, composed',
    headlineAccent: 'for generations.',
    subtext: 'The Dubai-based group behind Maihan Gems and Maihan Metals — one standard across every enterprise.',
    scrollLabel: 'Scroll',
    image: {
      src: '/images/editorial/hero-capital-abstract.jpg',
      alt: 'Abstract composition of a rising capital-markets curve over a dark navy field, with a brass light',
    },
  },

  about: {
    eyebrow: 'About the Group',
    title: 'One standard,',
    titleAccent: 'across every enterprise.',
    image: {
      src: '/images/editorial/about-loupe.jpg',
      alt: 'Hands inspecting a jewellery piece with a loupe over design sketches',
    },
    detailImage: {
      src: '/images/editorial/about-emerald.jpg',
      alt: 'Close-up of an emerald set in a diamond and gold ring',
    },
    imageCaption: 'Care in every detail',
    paragraphs: [
      'Maihan Capital is a Dubai-based group. We hold, guide and grow a small family of businesses, with a founding conviction that patient ownership builds more than rapid expansion.',
      'Our companies work in real assets and specialist markets. Each one receives the same things from us: clear governance, long-term capital and the freedom to do its work properly.',
    ],
    visionLabel: 'Our vision',
    vision:
      'To build a group whose companies are known for judgement as much as for growth — and to hold what we build for generations, not quarters.',
    servesLabel: 'Who we serve',
    // Copy from the zip's four-segment audience list (layout/word choices adapted).
    audiences: [
      {
        name: 'Private clients',
        text: 'People buying stones or metals to keep, to wear or to pass on.',
      },
      {
        name: 'Collectors and jewellers',
        text: 'Specialists who need a particular stone and clear evidence of what it is.',
      },
      {
        name: 'Institutions',
        text: 'Organisations that expect complete documentation at every stage.',
      },
      {
        name: 'Investors and partners',
        text: 'People who share our time frame and want to build alongside us.',
      },
    ] satisfies Audience[],
    principles: [
      {
        title: 'Stewardship',
        description: 'We treat capital, reputation and people as things held in trust.',
      },
      {
        title: 'Discipline',
        description: 'We prefer the sound decision to the fast one.',
      },
      {
        title: 'Discretion',
        description: 'Much of our work is done quietly, and that is how it should be.',
      },
    ],
  },

  companiesSection: {
    eyebrow: 'Our Companies',
    title: 'One group,',
    titleAccent: 'two disciplines.',
    intro:
      'Maihan Capital buys, sells and advises in tangible assets. Its two divisions, Maihan Gems and Maihan Metals, share one standard.',
    divisionsLabel: 'Divisions',
  },

  /**
   * The Companies section renders this list. Add another entry to show
   * another company — the layout adapts to the number of entries.
   */
  companies: [
    {
      id: 'maihan-capital',
      name: 'Maihan Capital',
      role: 'Principal operating company',
      description:
        'From Dubai and Bangkok, Maihan Capital serves collectors, jewellers, families and institutions in gemstones and precious metals.',
      url: 'https://www.maihan-group.com',
      urlLabel: 'Visit maihan-group.com',
      divisions: [
        {
          name: 'Maihan Gems',
          description:
            'Rare coloured gemstones and diamonds, chosen for origin, colour and character — supplied with a record of where they came from.',
          materials: ['Rubies', 'Sapphires', 'Emeralds', 'Diamonds'],
          image: {
            src: '/images/editorial/gems-rubies.jpg',
            alt: 'Cut rubies arranged on a dark surface',
          },
        },
        {
          name: 'Maihan Metals',
          description:
            'Precious metals of verified purity for private and institutional holdings, supplied with full documentation and secure delivery.',
          materials: ['Gold', 'Silver', 'Platinum', 'Palladium'],
          image: {
            src: '/images/editorial/metals-gold-folds.jpg',
            alt: 'Abstract folds of gold-toned metal',
          },
        },
      ],
    },
  ] satisfies Company[],

  approach: {
    eyebrow: 'Our Approach',
    title: 'How we work,',
    titleAccent: 'step by step.',
    intro: 'Every company we own follows the same three movements.',
    // Step copy cherry-picked from the zip: concrete provenance language.
    steps: [
      {
        number: '01',
        title: 'Source',
        description:
          'We start at the origin, working with mines, dealers and refineries we know. It means we can say where something came from.',
        drawing: 'rough',
      },
      {
        number: '02',
        title: 'Assess',
        description:
          'We look closely before we commit. Quality, provenance, price and risk are each examined, with independent opinion wherever it counts.',
        drawing: 'plan',
      },
      {
        number: '03',
        title: 'Partner',
        description:
          'We stay involved. Clients and partners deal directly with the people who make the decisions, before a transaction and long after it.',
        drawing: 'pair',
      },
    ] satisfies ApproachStep[],
  },

  leadership: {
    eyebrow: 'Leadership',
    title: 'The people behind',
    titleAccent: 'the standard.',
    intro: 'The people who set the direction of the group.',
    emailLabel: 'Email',
    readMore: 'Read more',
    close: 'Close profile',
    photoPending: 'Photo to follow',
    pendingLabel: 'Profile to follow',
    pendingNote: 'Full biography, portrait and contact details will be published here.',
    pendingCta: 'Contact the group',
    sourcesLabel: 'Sources',
  },

  news: {
    eyebrow: 'News',
    title: 'Notes from',
    titleAccent: 'the group.',
    intro: 'Recent insights on gemstones and precious metals, and a perspective on how we think about ownership.',
    insightCta: 'Read the insight',
    approachCta: 'Explore our approach',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Begin a',
    titleAccent: 'conversation.',
    intro: 'Tell us what you have in mind. A member of the team will reply.',
    detailsHeading: 'Reach us directly',
    formHeading: 'Send a message',
    requiredHint: 'Fields marked * are required.',
    labels: {
      name: 'Full name *',
      phone: 'Phone *',
      email: 'Email *',
      message: 'Message *',
    },
    placeholders: {
      name: 'Your name',
      phone: '+971 50 000 0000',
      email: 'you@example.com',
      message: 'How can we help?',
    },
    honeypotLabel: 'Website',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message received',
    successBody: 'Thank you. We have your message and will reply as soon as we can.',
    sendAnother: 'Send another message',
    errorFallback:
      'Your message could not be sent. Please try again, or email info@maihan-group.com.',
    errorEmailCta: 'Open a pre-filled email',
    formFallback:
      'JavaScript is needed for the message form. Please email info@maihan-group.com instead.',
    privacyNote: 'Your details are used only to reply to this message.',
    errors: {
      nameRequired: 'Please enter your full name.',
      nameShort: 'Please enter at least 2 characters.',
      nameLong: 'Name is too long.',
      nameInvalid: 'Please enter a valid name.',
      phoneRequired: 'Please enter a phone number.',
      phoneInvalid: 'Please enter a valid phone number.',
      phoneLong: 'Phone number is too long.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      emailLong: 'Email address is too long.',
      messageRequired: 'Please write a short message.',
      messageShort: 'Please write at least 10 characters.',
      messageLong: 'Message is too long (3,000 characters max).',
      checkFields: 'Please check the highlighted fields and try again.',
    },
    email: {
      subject: 'Website enquiry from',
      heading: 'New enquiry',
      intro: 'New enquiry from the Maihan Capital website',
      nameLabel: 'Name',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      messageLabel: 'Message',
    },
  },

  offices: [
    {
      city: 'Dubai',
      label: 'Headquarters',
      addressLines: ['Meydan Grandstand, 6th Floor', 'Meydan Road, Nad Al Sheba', 'Dubai, United Arab Emirates'],
      phoneDisplay: '+971 56 409 0505',
      phoneHref: 'tel:+971564090505',
      countryCode: 'AE',
      image: {
        src: '/images/editorial/office-dubai.jpg',
        alt: 'Dubai Marina skyline and waterfront at night',
      },
    },
    {
      city: 'Bangkok',
      label: 'Regional office',
      addressLines: ['919/334, 26th Floor', 'Jewelry Trade Center', 'Bangkok, Thailand'],
      phoneDisplay: '+66 61 503 3944',
      phoneHref: 'tel:+66615033944',
      countryCode: 'TH',
      image: {
        src: '/images/editorial/office-bangkok.jpg',
        alt: 'Bangkok skyline along the Chao Phraya River at night',
      },
    },
  ] satisfies Office[],

  contactEmail: 'info@maihan-group.com',
  linkedin: 'https://www.linkedin.com/company/maihan-group/',
  linkedinLabel: 'LinkedIn',
  citiesLine: 'Dubai · Bangkok',

  /**
   * Legal links point to the group's existing policy pages.
   * Swap these for parent-company pages when they are published.
   */
  legal: [
    { label: 'Privacy Policy', href: 'https://www.maihan-group.com/privacy' },
    { label: 'Terms of Use', href: 'https://www.maihan-group.com/terms' },
    { label: 'Compliance', href: 'https://www.maihan-group.com/compliance' },
  ] satisfies LegalLink[],

  footer: {
    blurb: 'The Dubai-based group behind Maihan Gems and Maihan Metals.',
    officesHeading: 'Offices',
    contactHeading: 'Contact',
    legalHeading: 'Legal',
    companyHeading: 'Our company',
    groupLinkLabel: 'Visit maihan-group.com',
    rights: 'All rights reserved.',
  },

  // Copy for the branded 404 page (adapted from the zip's not-found strings).
  notFound: {
    title: 'Page not found',
    heading: 'This page does not exist',
    text: 'The address may have changed, or the link may be out of date.',
    action: 'Go to the home page',
  },
} as const;
