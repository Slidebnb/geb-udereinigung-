import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { getSettings } from '@/lib/get-settings';
import { prisma } from '@/lib/prisma';
import HeroSection from '@/components/home/HeroSection';
import MarqueeTicker from '@/components/home/MarqueeTicker';
import dynamic from 'next/dynamic';

const StackingServices = dynamic(() => import('@/components/home/StackingServices'), { ssr: false });
const PriceCalculator = dynamic(() => import('@/components/home/PriceCalculator'), { ssr: false });
const AnimatedHomeSections = dynamic(() => import('@/components/home/AnimatedHomeSections'));

export const metadata: Metadata = {
  title: 'Gebäudereinigung Neuwied & Koblenz für Gewerbekunden | Huwa',
  description:
    'Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager in Neuwied, Koblenz und Region. Direkter Ansprechpartner, kostenlose Objektbesichtigung.',
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'Gebäudereinigung Neuwied & Koblenz | Huwa',
    description:
      'Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager. Kostenlose Objektbesichtigung.',
    images: [{ url: '/og', width: 1200, height: 630, alt: 'Huwa Gebäudereinigung' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gebäudereinigung Neuwied & Koblenz | Huwa',
    description: 'Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager.',
    images: ['/og'],
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteConfig.url}/#localbusiness`,
  name: siteConfig.name,
  description: metadata.description as string,
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image: `${siteConfig.url}/logo.png`,
  sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    postalCode: siteConfig.address.zip,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '07:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '08:00', closes: '14:00' },
  ],
  priceRange: '€€',
  areaServed: siteConfig.serviceAreas,
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Nehmen Sie auch Privathaushalte an?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Wir fokussieren uns ausschließlich auf gewerbliche Objekte.' } },
    { '@type': 'Question', name: 'Wie läuft eine kostenlose Objektbesichtigung ab?', acceptedAnswer: { '@type': 'Answer', text: 'Wir vereinbaren einen Termin, schauen uns Ihr Objekt an und erstellen danach ein schriftliches Festpreisangebot — kostenfrei und unverbindlich.' } },
    { '@type': 'Question', name: 'Wie wird der Preis kalkuliert?', acceptedAnswer: { '@type': 'Answer', text: 'Der Preis basiert auf Fläche, Reinigungsrhythmus und Leistungsumfang. Festpreis — keine Stundensätze.' } },
    { '@type': 'Question', name: 'Welche Reinigungsrhythmen bieten Sie an?', acceptedAnswer: { '@type': 'Answer', text: 'Täglich, 2x wöchentlich, wöchentlich oder 14-täglich.' } },
    { '@type': 'Question', name: 'In welchen Regionen sind Sie tätig?', acceptedAnswer: { '@type': 'Answer', text: 'Schwerpunkt Neuwied, Koblenz, Bendorf und Umgebung (Rheinland-Pfalz).' } },
    { '@type': 'Question', name: 'Wie schnell können Sie nach Vertragsabschluss starten?', acceptedAnswer: { '@type': 'Answer', text: 'In der Regel innerhalb von 10 bis 14 Werktagen nach Vertragsunterzeichnung.' } },
  ],
};

export default async function HomePage() {
  const [, testimonials] = await Promise.all([
    getSettings(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' }, take: 3 }).catch(() => []),
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* 1. Hero — animated letter fly-in */}
      <HeroSection />

      {/* 2. Marquee ticker */}
      <MarqueeTicker />

      {/* 3. Stacking services cards */}
      <StackingServices />

      {/* 4–10. All remaining animated sections */}
      <AnimatedHomeSections testimonials={testimonials} />

      {/* 11. Price calculator */}
      <PriceCalculator />
    </>
  );
}
