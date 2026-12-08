import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/lib/site';
import { getSettings } from '@/lib/get-settings';
import { prisma } from '@/lib/prisma';
import TaglineReveal from '@/components/home/TaglineReveal';
import ScrollReveal from '@/components/home/ScrollReveal';
import HeroAnimator from '@/components/home/HeroAnimator';
import StatsCounter from '@/components/home/StatsCounter';
import ImageReveal from '@/components/home/ImageReveal';
import PriceCalculator from '@/components/home/PriceCalculator';

export const metadata: Metadata = {
  title: 'Gebäudereinigung Neuwied & Koblenz für Gewerbekunden | Huwa',
  description:
    'Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager in Neuwied, Koblenz und Region. Direkter Ansprechpartner, kostenlose Objektbesichtigung. Jetzt anfragen.',
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: 'Gebäudereinigung Neuwied & Koblenz | Huwa',
    description:
      'Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager. Kostenlose Objektbesichtigung in Neuwied, Koblenz und Region.',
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
    { '@type': 'Question', name: 'Nehmen Sie auch Privathaushalte an?', acceptedAnswer: { '@type': 'Answer', text: 'Nein. Wir fokussieren uns ausschließlich auf gewerbliche Objekte: Hausverwaltungen, WEGs, Bürogebäude und Einzelhandel.' } },
    { '@type': 'Question', name: 'Wie läuft eine kostenlose Objektbesichtigung ab?', acceptedAnswer: { '@type': 'Answer', text: 'Wir vereinbaren einen Termin, schauen uns Ihr Objekt gemeinsam an und erstellen danach ein schriftliches Festpreisangebot. Das ist für Sie völlig kostenfrei und unverbindlich.' } },
    { '@type': 'Question', name: 'Wie wird der Preis kalkuliert?', acceptedAnswer: { '@type': 'Answer', text: 'Der Preis basiert auf Fläche, Reinigungsrhythmus und Leistungsumfang. Sie erhalten einen Festpreis — keine Stundensätze, keine Überraschungen auf der Rechnung.' } },
    { '@type': 'Question', name: 'Welche Reinigungsrhythmen bieten Sie an?', acceptedAnswer: { '@type': 'Answer', text: 'Täglich, 2x wöchentlich, wöchentlich oder 14-täglich — je nach Ihrem Bedarf.' } },
    { '@type': 'Question', name: 'In welchen Regionen sind Sie tätig?', acceptedAnswer: { '@type': 'Answer', text: 'Schwerpunkt Neuwied, Koblenz, Bendorf und Umgebung (Rheinland-Pfalz).' } },
    { '@type': 'Question', name: 'Wie schnell können Sie nach Vertragsabschluss starten?', acceptedAnswer: { '@type': 'Answer', text: 'In der Regel innerhalb von 10 bis 14 Werktagen nach Vertragsunterzeichnung.' } },
  ],
};

const SERVICES = [
  {
    title: 'Gebäudereinigung',
    subtitle: 'Innen & Außen',
    desc: 'Professionelle Reinigung für Wohn- und Gewerbeimmobilien — von Treppenhäusern über Büros bis zu Fassaden. Regelmäßig, zuverlässig, zum Festpreis.',
    img: '/images/lobby-cleaning.png',
    href: '/leistungen/gebaeudereinigung',
    benefits: ['Treppenhäuser & Gemeinschaftsflächen', 'Bürogebäude & Verwaltung', 'Festpreisgarantie schriftlich'],
  },
  {
    title: 'Glasreinigung',
    subtitle: 'Fassade & Innen',
    desc: 'Schaufenster, Fassadenverglasung und Innenfenster — streifenfrei, termingerecht und mit professioneller Ausrüstung für jede Höhe.',
    img: '/images/window-cleaning.png',
    href: '/leistungen/glasreinigung',
    benefits: ['Schaufenster & Fassaden', 'Hochhausfenster & Seilzugang', 'Regelmäßige Wartungsverträge'],
  },
  {
    title: 'Unterhaltsreinigung',
    subtitle: 'Täglich bis 14-täglich',
    desc: 'Regelmäßige Reinigung auf Festpreisbasis — täglich, wöchentlich oder 14-täglich. Ihr Objekt bleibt dauerhaft sauber, ohne Überraschungen.',
    img: '/images/office-interior.png',
    href: '/leistungen/unterhaltsreinigung',
    benefits: ['Büro & Open Space', 'Flexible Reinigungsrhythmen', 'Fester Ansprechpartner'],
  },
  {
    title: 'Hausmeisterdienste',
    subtitle: 'Vollservice aus einer Hand',
    desc: 'Wartung, Kontrolle und Kleinreparaturen — alles aus einer Hand. Für Hausverwaltungen, die einen zuverlässigen Partner suchen.',
    img: '/images/facility-manager.png',
    href: '/leistungen/hausmeisterdienste',
    benefits: ['Wartung & Inspektion', 'Kleinreparaturen', 'Winterdienst optional'],
  },
];

const STATS = [
  { value: 'Seit 2023', label: 'in der Region tätig' },
  { value: '24 h', label: 'Reaktionszeit garantiert', numeric: 24, suffix: ' h' },
  { value: '100%', label: 'Festpreis — keine Extras', numeric: 100, suffix: '%' },
  { value: '1', label: 'fester Ansprechpartner', numeric: 1, suffix: '' },
];

const TARGET_GROUPS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-primary">
        <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M9 21V11h6v10"/>
      </svg>
    ),
    label: 'Hausverwaltungen',
    desc: 'WEG-Verwaltungen und Miethausverwaltungen ab 20 Einheiten.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-primary">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    label: 'WEG-Verwalter',
    desc: 'Gemeinschaftseigentum: Treppenhäuser, Tiefgaragen, Außenanlagen.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-primary">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M12 12v4M10 14h4"/>
      </svg>
    ),
    label: 'Büro & Gewerbe',
    desc: 'Bürogebäude und Verwaltungsgebäude ab 300 m² Nutzfläche.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-primary">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
      </svg>
    ),
    label: 'Einzelhandel',
    desc: 'Ladenflächen, Schaufenster und Nebenflächen regelmäßig gepflegt.',
  },
];

const USPS = [
  {
    num: '01',
    title: 'Festpreisgarantie',
    desc: 'Kein Stundenlohn, kein Risiko. Ihr Preis steht vor dem ersten Handgriff fest — transparent, schriftlich, bindend.',
  },
  {
    num: '02',
    title: 'Zuverlässige Termine',
    desc: 'Reinigung zum vereinbarten Zeitpunkt — ohne Absagen, ohne Nachfragen. Sie planen, wir halten ein.',
  },
  {
    num: '03',
    title: 'Direkter Kontakt',
    desc: 'Direkter Kontakt, schnelle Reaktion. Sie erreichen immer dieselbe Person — kein Call-Center, keine Warteschleife.',
  },
];

const STEPS = [
  { num: '01', title: 'Anfrage stellen', desc: 'Kurzer Anruf oder Online-Formular. Wir antworten innerhalb von 24 Stunden persönlich.' },
  { num: '02', title: 'Kostenlose Besichtigung', desc: 'Wir schauen uns Ihr Objekt an und erstellen ein transparentes Festpreisangebot — ohne versteckte Kosten.' },
  { num: '03', title: 'Vertragsstart', desc: 'Nach Vertragsunterzeichnung starten wir meist innerhalb von 2 Wochen — mit festem Reinigungsplan.' },
];

const FAQS = [
  { q: 'Nehmen Sie auch Privathaushalte an?', a: 'Nein. Wir fokussieren uns ausschließlich auf gewerbliche Objekte: Hausverwaltungen, WEGs, Bürogebäude und Einzelhandel. So können wir die Qualität liefern, die gewerbliche Kunden erwarten.' },
  { q: 'Wie läuft eine kostenlose Objektbesichtigung ab?', a: 'Wir vereinbaren einen Termin, schauen uns Ihr Objekt gemeinsam an und erstellen danach ein schriftliches Festpreisangebot. Das ist für Sie völlig kostenfrei und unverbindlich.' },
  { q: 'Wie wird der Preis kalkuliert?', a: 'Der Preis basiert auf Fläche, Reinigungsrhythmus und Leistungsumfang. Sie erhalten einen Festpreis — keine Stundensätze, keine Überraschungen auf der Rechnung.' },
  { q: 'Welche Reinigungsrhythmen bieten Sie an?', a: 'Täglich, 2x wöchentlich, wöchentlich oder 14-täglich — je nach Ihrem Bedarf. Auch Kombilösungen sind möglich.' },
  { q: 'In welchen Regionen sind Sie tätig?', a: 'Schwerpunkt Neuwied, Koblenz, Bendorf und Umgebung (Rheinland-Pfalz). Für größere Objekte oder Rahmenverträge sprechen Sie uns an.' },
  { q: 'Wie schnell können Sie nach Vertragsabschluss starten?', a: 'In der Regel innerhalb von 10 bis 14 Werktagen nach Vertragsunterzeichnung. Bei dringendem Bedarf finden wir oft auch schnellere Lösungen.' },
];

export default async function HomePage() {
  const [settings, testimonials] = await Promise.all([
    getSettings(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' }, take: 3 }).catch(() => []),
  ]);
  void settings;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ═══════════════════════════════════════════════════
          1. HERO — Cinematic Full-Bleed mit echtem Foto
      ═══════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-end overflow-hidden bg-[#050D1A]" aria-label="Startseite">
        {/* Hintergrundbild */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-aerial.png"
            alt="Professionelle Gebäudereinigung Neuwied Koblenz"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Gradient-Overlay: unten dunkel, oben transparent */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #050D1A 0%, #050D1Acc 35%, #050D1A66 60%, transparent 100%)' }} />
          {/* Seitlicher Overlay für Lesbarkeit */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #050D1Aee 0%, #050D1A99 50%, transparent 100%)' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 md:px-6 pb-20 md:pb-28 pt-32">
          <HeroAnimator />
            <div data-hero-animate className="mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary/80 border border-primary/20 px-4 py-2 rounded-full backdrop-blur-sm bg-primary/5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Nur für Gewerbekunden · Neuwied & Koblenz
              </span>
            </div>

            <h1
              data-hero-animate
              className="font-extrabold leading-[1.08] tracking-tight mb-6"
              style={{
                maxWidth: '680px',
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                background: 'linear-gradient(135deg, #FFFFFF 0%, #9B9B9B 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                textWrap: 'balance',
              }}
            >
              Professionelle Gebäudereinigung in Neuwied & Koblenz
            </h1>

            <p data-hero-animate className="text-lg md:text-xl text-white/60 mb-8 max-w-[560px] leading-relaxed" style={{ textWrap: 'pretty' }}>
              Festpreisgarantie, ein fester Ansprechpartner, pünktlich ab dem ersten Tag. Für Hausverwaltungen, WEGs und Facility Manager.
            </p>

            <div data-hero-animate className="flex flex-wrap gap-4">
              <Link href="/angebot" className="btn-primary px-8 py-4 text-base font-bold">
                Kostenlose Besichtigung anfragen
              </Link>
              <a href={`tel:${siteConfig.phone}`} className="inline-flex items-center gap-3 px-6 py-4 rounded-xl border border-white/15 text-white/80 hover:text-white hover:border-white/30 transition-all duration-300 text-base font-semibold backdrop-blur-sm bg-white/5">
                <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
                {siteConfig.phone}
              </a>
            </div>

            <div data-hero-animate className="flex flex-wrap gap-x-6 gap-y-2 mt-10">
              {['Festpreisgarantie schriftlich', 'Antwort in 24 Stunden', 'Kostenlose Objektbesichtigung'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-white/40">
                  <svg className="w-4 h-4 text-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd"/>
                  </svg>
                  {item}
                </div>
              ))}
            </div>
        </div>

        {/* Scroll-Indicator */}
        <div className="absolute bottom-8 right-8 hidden lg:flex flex-col items-center gap-3 opacity-30" aria-hidden="true">
          <div className="text-white/50 text-xs uppercase tracking-widest font-semibold rotate-90 origin-center mb-6">Scroll</div>
          <div className="w-px h-16 bg-gradient-to-b from-white/0 to-white/40" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          2. STATS — Animated Counters
      ═══════════════════════════════════════════════════ */}
      <section className="bg-[#0A0F06] border-y border-white/6" aria-label="Kennzahlen">
        <div className="container mx-auto px-4 md:px-6">
          <StatsCounter stats={STATS} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          3. SERVICES — Cinematic Split-Screen
      ═══════════════════════════════════════════════════ */}
      <section className="bg-white" id="leistungen">
        <div className="container mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-10">
          <ScrollReveal>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">Unsere Leistungen</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900" style={{ maxWidth: '520px', textWrap: 'balance' }}>
              Alles aus einer Hand für gewerbliche Objekte.
            </h2>
          </ScrollReveal>
        </div>

        <div className="divide-y divide-slate-100">
          {SERVICES.map((service, i) => {
            const isEven = i % 2 === 1;
            return (
              <ScrollReveal key={service.title}>
                <div className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                  {/* Bild */}
                  <div className="relative w-full lg:w-[55%] aspect-[4/3] lg:aspect-auto lg:min-h-[420px] overflow-hidden">
                    <ImageReveal
                      src={service.img}
                      alt={service.title}
                      className="absolute inset-0 w-full h-full"
                    />
                    {/* Hover-Overlay */}
                    <div className="absolute inset-0 bg-[#0C2340]/20 opacity-0 hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Text */}
                  <div className={`w-full lg:w-[45%] flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 lg:py-16 bg-white ${isEven ? '' : ''}`}>
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2">{service.subtitle}</div>
                    <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4" style={{ textWrap: 'balance' }}>{service.title}</h3>
                    <p className="text-slate-500 leading-relaxed mb-6">{service.desc}</p>
                    <ul className="space-y-2 mb-8">
                      {service.benefits.map(b => (
                        <li key={b} className="flex items-center gap-3 text-sm text-slate-600">
                          <svg className="w-4 h-4 text-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/70 transition-colors duration-200 group"
                    >
                      Mehr erfahren
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg>
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          4. FÜR WEN — Zielgruppen
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-slate-50" id="zielgruppen">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">Für wen?</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900" style={{ textWrap: 'balance' }}>
              Spezialisiert auf gewerbliche Auftraggeber.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TARGET_GROUPS.map(({ icon, label, desc }, i) => (
              <ScrollReveal key={label} delay={i * 80}>
                <div className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-5">{icon}</div>
                  <h3 className="text-base font-extrabold text-slate-900 mb-2">{label}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          5. TAGLINE REVEAL (Skill B11 — Pflicht)
      ═══════════════════════════════════════════════════ */}
      <section className="py-32 md:py-44 bg-[#050D1A] overflow-hidden relative">
        {/* Stairwell-Bild als Hintergrundakzent rechts */}
        <div className="absolute right-0 top-0 bottom-0 w-[35%] opacity-15 pointer-events-none hidden xl:block">
          <Image src="/images/stairwell.png" alt="" fill className="object-cover object-left" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050D1A] to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <TaglineReveal
            lines={[
              'Hausverwaltungen, WEGs und Facility Manager:',
              'Ihr Objekt verdient Reinigung,',
              'die wirklich funktioniert.',
            ]}
            className="text-2xl md:text-4xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight"
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          6. WARUM HUWA — Split mit Facility Manager Foto
      ═══════════════════════════════════════════════════ */}
      <section className="bg-white overflow-hidden" id="ueber-uns">
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          {/* Facility Manager Bild */}
          <div className="relative w-full lg:w-[45%] aspect-[4/3] lg:aspect-auto">
            <Image
              src="/images/facility-manager.png"
              alt="Professioneller Ansprechpartner Huwa"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C2340]/40 to-transparent" />
          </div>

          {/* USPs */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center px-8 md:px-12 lg:px-16 xl:px-24 py-16 lg:py-20">
            <ScrollReveal>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">Warum Huwa?</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-10" style={{ maxWidth: '480px', textWrap: 'balance' }}>
                Drei Versprechen, die wir täglich einhalten.
              </h2>
            </ScrollReveal>

            <div className="space-y-10">
              {USPS.map(({ num, title, desc }) => (
                <div key={num} className="flex gap-6">
                    <div
                      className="text-5xl font-extrabold leading-none flex-shrink-0 select-none"
                      style={{ background: 'linear-gradient(135deg, rgba(75,184,245,0.4) 0%, rgba(45,201,78,0.4) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                    >
                      {num}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                      <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          7. WIE ES FUNKTIONIERT — 3 Schritte
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-slate-50" id="prozess">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">So funktioniert es</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900" style={{ textWrap: 'balance' }}>
              In 3 Schritten zum Reinigungsvertrag.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Verbindungslinie */}
            <div className="hidden md:block absolute top-10 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-primary/20 via-green/20 to-primary/20" aria-hidden="true" />

            {STEPS.map(({ num, title, desc }, i) => (
              <ScrollReveal key={num} delay={i * 120}>
                <div className="relative bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div
                    className="text-6xl font-extrabold leading-none mb-6 select-none"
                    style={{ background: 'linear-gradient(135deg, rgba(75,184,245,0.25) 0%, rgba(45,201,78,0.25) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                  >
                    {num}
                  </div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-3">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          8. PREISRECHNER
      ═══════════════════════════════════════════════════ */}
      <PriceCalculator />

      {/* ═══════════════════════════════════════════════════
          10. TESTIMONIALS
      ═══════════════════════════════════════════════════ */}
      {testimonials.length > 0 && (
        <section className="py-24 md:py-32 bg-white" aria-label="Kundenstimmen">
          <div className="container mx-auto px-4 md:px-6">
            <ScrollReveal className="text-center mb-14">
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">Kundenstimmen</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900" style={{ textWrap: 'balance' }}>
                Was unsere Kunden sagen.
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <ScrollReveal key={t.id} delay={i * 80}>
                  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-200 p-7 h-full flex flex-col">
                    <div className="flex gap-0.5 mb-4" aria-label={`${t.rating} von 5 Sternen`}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <svg key={j} className={`w-4 h-4 ${j < t.rating ? 'text-gold' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      ))}
                    </div>
                    <blockquote className="text-slate-600 text-sm leading-relaxed flex-1 mb-5">{t.content}</blockquote>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                      {t.role && <div className="text-slate-400 text-xs mt-0.5">{t.role}</div>}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════
          9. FAQ
      ═══════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 bg-slate-50" id="faq">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <ScrollReveal className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary block mb-3">Häufige Fragen</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900" style={{ textWrap: 'balance' }}>
              Antworten auf Ihre Fragen.
            </h2>
          </ScrollReveal>

          <div className="space-y-3">
            {FAQS.map((faq) => (
              <ScrollReveal key={faq.q}>
                <details className="bg-white rounded-2xl border border-slate-100 shadow-sm group cursor-pointer">
                  <summary className="font-semibold text-slate-900 cursor-pointer list-none flex justify-between items-center gap-4 p-6">
                    <span>{faq.q}</span>
                    <svg className="w-5 h-5 text-primary/40 group-open:rotate-180 transition-transform duration-300 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                    </svg>
                  </summary>
                  <p className="px-6 pb-6 text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          10. FINAL CTA — Cinematic Dark
      ═══════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 md:py-32 bg-[#0C2340]" id="kontakt">
        {/* Office Interior als Hintergrund */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <Image src="/images/office-interior.png" alt="" fill className="object-cover" aria-hidden="true" />
        </div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0C2340ee 0%, #0C2340aa 100%)' }} />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <ScrollReveal>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary/70 block mb-4">Jetzt anfragen</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight" style={{ textWrap: 'balance' }}>
                Bereit für ein sauberes Objekt?
              </h2>
              <p className="text-white/50 text-lg mb-10 leading-relaxed" style={{ textWrap: 'pretty' }}>
                Kostenlose Objektbesichtigung, Festpreisangebot innerhalb von 48 Stunden, kein Risiko. Für gewerbliche Kunden in Neuwied, Koblenz und Umgebung.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/angebot" className="btn-primary px-8 py-4 text-base font-bold">
                  Kostenlose Besichtigung anfragen
                </Link>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-all duration-300 text-base font-semibold"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
                  {siteConfig.phone}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
