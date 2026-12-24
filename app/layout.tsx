import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Outfit } from 'next/font/google';
import './globals.css';
import { site } from '@/content/site';
import { getSiteUrl } from '@/lib/site-url';

/** Brand typography from the Maihan codebase: Cormorant Garamond + Outfit. */
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-outfit',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

const siteUrl = getSiteUrl();
const shareImage = {
  url: '/images/og-image-capital.jpg',
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.hero.headlineTop} ${site.hero.headlineAccent}`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.meta.title,
    template: `%s | ${site.name}`,
  },
  description: site.meta.description,
  keywords: [...site.meta.keywords],
  applicationName: site.name,
  alternates: { canonical: '/' },
  category: 'business',
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: siteUrl,
    siteName: site.name,
    title: site.meta.title,
    description: site.meta.description,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.meta.title,
    description: site.meta.description,
    images: [shareImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0D1B2A',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: site.name,
  url: siteUrl,
  logo: {
    '@type': 'ImageObject',
    url: `${siteUrl}${site.logo.src}`,
    width: site.logo.width,
    height: site.logo.height,
  },
  description: site.meta.description,
  email: site.contactEmail,
  telephone: site.offices[0].phoneHref.replace('tel:', ''),
  sameAs: [site.linkedin],
  address: site.offices.map((office) => ({
    '@type': 'PostalAddress',
    streetAddress: office.addressLines.slice(0, 2).join(', '),
    addressLocality: office.city,
    addressCountry: office.countryCode,
  })),
  contactPoint: site.offices.map((office) => ({
    '@type': 'ContactPoint',
    telephone: office.phoneDisplay,
    contactType: 'general enquiries',
    areaServed: office.countryCode,
    availableLanguage: ['en'],
  })),
  subOrganization: site.companies[0].divisions.map((division) => ({
    '@type': 'Organization',
    name: division.name,
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
