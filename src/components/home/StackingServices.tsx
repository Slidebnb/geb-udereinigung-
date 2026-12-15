'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num: '01',
    title: 'Gebäude-\nreinigung',
    subtitle: 'Innen & Außen',
    desc: 'Professionelle Reinigung für Wohn- und Gewerbeimmobilien — von Treppenhäusern über Büros bis zu Fassaden. Regelmäßig, zuverlässig, zum Festpreis.',
    benefits: ['Treppenhäuser & Gemeinschaftsflächen', 'Bürogebäude & Verwaltung', 'Festpreisgarantie schriftlich'],
    href: '/leistungen/gebaeudereinigung',
    bg: '#0A1B30',
    accentColor: '#4BB8F5',
  },
  {
    num: '02',
    title: 'Glas-\nreinigung',
    subtitle: 'Fassade & Innen',
    desc: 'Schaufenster, Fassadenverglasung und Innenfenster — streifenfrei, termingerecht und professionell für jede Höhe.',
    benefits: ['Schaufenster & Fassaden', 'Hochhausfenster & Seilzugang', 'Regelmäßige Wartungsverträge'],
    href: '/leistungen/glasreinigung',
    bg: '#071A26',
    accentColor: '#2DC94E',
  },
  {
    num: '03',
    title: 'Unterhalts-\nreinigung',
    subtitle: 'Täglich bis 14-täglich',
    desc: 'Regelmäßige Reinigung auf Festpreisbasis. Ihr Objekt bleibt dauerhaft sauber — ohne Überraschungen auf der Rechnung.',
    benefits: ['Büro & Open Space', 'Flexible Reinigungsrhythmen', 'Fester Ansprechpartner'],
    href: '/leistungen/unterhaltsreinigung',
    bg: '#0D1B35',
    accentColor: '#C9A84C',
  },
  {
    num: '04',
    title: 'Hausmeister-\ndienste',
    subtitle: 'Vollservice aus einer Hand',
    desc: 'Wartung, Kontrolle und Kleinreparaturen — alles aus einer Hand für Hausverwaltungen, die einen zuverlässigen Partner suchen.',
    benefits: ['Wartung & Inspektion', 'Kleinreparaturen', 'Winterdienst optional'],
    href: '/leistungen/hausmeisterdienste',
    bg: '#0A1D2E',
    accentColor: '#4BB8F5',
  },
];

export default function StackingServices() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  // Lazy initializer: reads window synchronously on first client render (safe because ssr: false)
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
      const count = cards.length;

      // Pin the outer wrapper for the total stacking scroll
      ScrollTrigger.create({
        trigger: outerRef.current,
        start: 'top top',
        end: `+=${count * window.innerHeight * 0.8}`,
        pin: true,
        pinSpacing: true,
      });

      // Each card (except first) slides up from below
      cards.forEach((card, i) => {
        if (i === 0) return;

        const startPct = (i / count) * 100;
        const endPct = ((i + 0.7) / count) * 100;

        gsap.fromTo(
          card,
          { yPercent: 105 },
          {
            yPercent: 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: outerRef.current,
              start: `${startPct}% top`,
              end: `${endPct}% top`,
              scrub: 0.6,
            },
          }
        );
      });

      // Progress bar
      gsap.to('.services-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: outerRef.current,
          start: 'top top',
          end: `+=${count * window.innerHeight * 0.8}`,
          scrub: true,
        },
      });
    }, outerRef);

    return () => ctx.revert();
  }, [isMobile]);

  // Mobile: simple fade-up cards
  if (isMobile) {
    return (
      <section className="bg-[#050D1A] py-20 px-6">
        <div className="mb-10">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Leistungen</span>
          <h2 className="text-4xl font-extrabold text-white mt-2 leading-tight">Was wir<br />anbieten.</h2>
        </div>
        <div className="flex flex-col gap-4">
          {SERVICES.map((s, i) => (
            <Link
              href={s.href}
              key={i}
              className="group block rounded-2xl p-6 border border-white/8 hover:border-white/20 transition-colors duration-300"
              style={{ background: s.bg }}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-bold tracking-widest opacity-30 text-white">{s.num}</span>
                <span
                  className="text-xs font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full"
                  style={{ color: s.accentColor, background: `${s.accentColor}18` }}
                >
                  {s.subtitle}
                </span>
              </div>
              <h3
                className="text-2xl font-extrabold leading-tight mb-3 whitespace-pre-line"
                style={{ color: s.accentColor }}
              >
                {s.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-4">{s.desc}</p>
              <ul className="space-y-1.5">
                {s.benefits.map((b, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-white/50">
                    <span style={{ color: s.accentColor }}>✓</span> {b}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </section>
    );
  }

  // Desktop: stacking cards
  return (
    <div ref={outerRef} className="relative h-screen bg-[#050D1A] overflow-hidden">
      {/* Section label */}
      <div className="absolute top-8 left-12 z-50">
        <span className="text-white/30 text-xs font-bold tracking-widest uppercase">
          Unsere Leistungen
        </span>
      </div>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-0.5 z-50 bg-white/8">
        <div
          className="services-progress-bar h-full bg-primary origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div ref={innerRef} className="relative h-full">
        {SERVICES.map((s, i) => (
          <div
            key={i}
            className="stack-card absolute inset-0 h-full flex items-center justify-center px-12 lg:px-20"
            style={{ background: s.bg, zIndex: i + 1 }}
          >
            <div className="w-full max-w-6xl mx-auto grid grid-cols-2 gap-16 items-center">
              {/* Left: Text */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-7xl font-black opacity-10 text-white leading-none">{s.num}</span>
                  <span
                    className="text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{ color: s.accentColor, background: `${s.accentColor}18` }}
                  >
                    {s.subtitle}
                  </span>
                </div>

                <h2
                  className="text-6xl xl:text-7xl font-extrabold leading-[0.95] tracking-tight whitespace-pre-line mb-6"
                  style={{ color: s.accentColor }}
                >
                  {s.title}
                </h2>

                <p className="text-white/60 text-lg leading-relaxed max-w-md mb-8">{s.desc}</p>

                <Link
                  href={s.href}
                  className="group inline-flex items-center gap-3 text-sm font-bold tracking-wide uppercase"
                  style={{ color: s.accentColor }}
                >
                  Mehr erfahren
                  <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                </Link>
              </div>

              {/* Right: Benefits */}
              <div className="space-y-5">
                {s.benefits.map((b, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-4 p-5 rounded-2xl border"
                    style={{ borderColor: `${s.accentColor}20`, background: `${s.accentColor}08` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background: `${s.accentColor}18` }}
                    >
                      ✓
                    </div>
                    <span className="text-white/80 font-medium">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card number indicator bottom right */}
            <div className="absolute bottom-10 right-12 text-xs text-white/20 font-mono">
              {String(i + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
