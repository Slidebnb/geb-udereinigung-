import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/site';
import Header from '@/components/layout/HeaderWrapper';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
import MobileCTABar from '@/components/shared/MobileCTABar';
import StickyDesktopCTA from '@/components/shared/StickyDesktopCTA';
import CookieBanner from '@/components/shared/CookieBanner';
import GoogleTag from '@/components/tracking/GoogleTag';
import LenisProvider from '@/components/providers/LenisProvider';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap', weight: ['400','500','600','700','800'] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | Professionelle Reinigung`, template: `%s | ${siteConfig.shortName}` },
  description: siteConfig.description,
  keywords: ['Gebäudereinigung', 'Hausmeisterdienste', 'Büroreinigung', 'Winterdienst', 'Neuwied', 'Koblenz', 'Bendorf', 'Reinigungsunternehmen'],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Huwa Gebäudereinigung' }],
  },
  twitter: { card: 'summary_large_image', title: siteConfig.name, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  // Kein globales canonical – jede Seite definiert ihr eigenes via alternates.canonical
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    postalCode: siteConfig.address.zip,
    addressLocality: siteConfig.address.city,
    addressCountry: siteConfig.address.country,
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  inLanguage: 'de-DE',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${siteConfig.url}/leistungen?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={manrope.variable}>
      <body className="flex flex-col min-h-screen">
        <GoogleTag />
        <Header />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <LenisProvider>
          <main className="flex-1">{children}</main>
        </LenisProvider>
        <Footer />
        <StickyDesktopCTA />
        <WhatsAppButton />
        <MobileCTABar />
        <CookieBanner />
      </body>
    </html>
  );
}
