/**
 * All site copy lives here, in one typed file.
 * Unconfirmed details are marked [PLACEHOLDER] — replace them before launch.
 */

export type NavItem = { label: string; href: string };

export type SiteImage = { src: string; alt: string };

export type Service = {
  tag: string;
  title: string;
  description: string;
};

export type ApproachStep = {
  number: string;
  title: string;
  description: string;
  drawing: 'converge' | 'matrix' | 'ascent';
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
};

export type LegalLink = { label: string; href: string };

export const site = {
  name: 'Maihan Capital',
  groupUrl: 'https://www.maihan-group.com',
  meta: {
    title: 'Maihan Capital | Dubai-Based Investment Group',
    description:
      'Maihan Capital is a Dubai-based investment group. Disciplined investing for long-term growth — strategies for private clients, family offices, institutions and corporates.',
    keywords: [
      'Maihan Capital',
      'Dubai investment group',
      'long-term investing',
      'outsourced investment office',
      'curated fund access',
      'private and public markets',
      'wealth management Dubai',
      'Sharia-compliant investing',
      'capital introduction',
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
    { label: 'Strategies', href: '#strategies' },
    { label: 'Team', href: '#leadership' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  investorAccess: { label: 'Investor access', href: '#contact' },

  logo: {
    src: '/images/logo-capital.svg',
    alt: 'Maihan Capital logo',
    width: 655,
    height: 255,
  },

  hero: {
    eyebrow: 'Dubai · Investment Group',
    titleTop: 'Disciplined investing',
    titleAccent: 'for long-term growth',
    tagline: 'Disciplined investing for long-term growth',
    subline:
      'An investment group serving private clients, family offices, institutions and corporates — from Dubai and Bangkok.',
    cta: 'Our approach',
    ctaHref: '#approach',
    scrollLabel: 'Scroll',
    cities: 'Dubai · Bangkok',
    image: {
      src: '/images/editorial/hero-capital-abstract.jpg',
      alt: 'Abstract deep-navy field crossed by fine silver arcs of light and a rising curve',
    },
  },

  about: {
    eyebrow: 'About',
    title: 'A Dubai-based investment group',
    titleAccent: 'built for patient capital.',
    paragraphs: [
      'Maihan Capital is a Dubai-based investment group. We work with private clients, family offices, institutions and corporates, and we aim to grow their capital steadily over the long term.',
      'Our approach is deliberate. We favour a small number of well-understood opportunities, a clear process from first review to final decision, and a long-term view of what each investment can contribute.',
    ],
    visionLabel: 'Our vision',
    vision:
      'To be a trusted steward of capital — known for sound judgement, and for the long-term growth of the people who place their trust in us.',
    servesLabel: 'Who we serve',
    audiences: [
      {
        name: 'Private clients',
        text: 'Individuals who want a disciplined plan for their wealth, built around their goals and time horizon.',
      },
      {
        name: 'Family offices',
        text: 'Families who need long-term stewardship, clear reporting and a partner who thinks across generations.',
      },
      {
        name: 'Institutions',
        text: 'Organisations that expect a structured process, transparent governance and disciplined risk control.',
      },
      {
        name: 'Corporates',
        text: 'Businesses looking to put surplus capital to work with the same care they give their own operations.',
      },
    ] satisfies Audience[],
    principles: [
      {
        title: 'Stewardship',
        description: 'We treat capital and trust as things held on behalf of others.',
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

  strategies: {
    eyebrow: 'Strategies',
    title: 'Services for every',
    titleAccent: 'stage of the portfolio.',
    intro:
      'From the design of an investment policy to access to specialist markets, our services are built around one question: what does this capital need to achieve over the long term?',
    note: 'Each mandate is shaped around the client’s objectives, time horizon and circumstances.',
    items: [
      {
        tag: 'Governance & policy',
        title: 'Outsourced Investment Office',
        description:
          'Investment policy, asset allocation, manager selection and performance reporting, run as one disciplined process.',
      },
      {
        tag: 'Manager selection',
        title: 'Curated Fund Access',
        description:
          'Access to funds selected through a rigorous, repeatable review of strategy, people and process.',
      },
      {
        tag: 'Multi-asset',
        title: 'Private and Public Markets',
        description:
          'Private equity, private credit, infrastructure and real estate as asset classes, alongside listed equities and fixed income.',
      },
      {
        tag: 'Private clients & families',
        title: 'Wealth Management',
        description:
          'Financial planning, tailored portfolio management, estate planning and risk management for individuals and families.',
      },
      {
        tag: 'Values-aligned',
        title: 'Sharia-Compliant Solutions',
        description:
          'Investment solutions designed to align with Islamic principles and ethical values, with their compliance reviewed.',
      },
      {
        tag: 'Network & access',
        title: 'Capital Introduction',
        description:
          'Connecting capital with opportunities across the region and beyond, with care for both sides of each introduction.',
      },
    ] satisfies Service[],
  },

  approach: {
    eyebrow: 'Our Approach',
    title: 'How we invest,',
    titleAccent: 'step by step.',
    intro: 'Every mandate follows the same three movements.',
    steps: [
      {
        number: '01',
        title: 'Curate',
        description:
          'We bring forward a small number of exclusive opportunities rather than chasing every idea that appears.',
        drawing: 'converge',
      },
      {
        number: '02',
        title: 'Assess',
        description:
          'Each opportunity is examined for its structure, its risks, its historical performance and its future potential.',
        drawing: 'matrix',
      },
      {
        number: '03',
        title: 'Select',
        description:
          'We choose with discipline, and we stay engaged with the people who make the decisions after the investment is made.',
        drawing: 'ascent',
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
    },
    {
      city: 'Bangkok',
      label: 'Regional office',
      addressLines: ['919/334, 26th Floor', 'Jewelry Trade Center', 'Bangkok, Thailand'],
      phoneDisplay: '+66 61 503 3944',
      phoneHref: 'tel:+66615033944',
      countryCode: 'TH',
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
    blurb: 'Disciplined investing for long-term growth.',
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
