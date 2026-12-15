'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

// ─── Types ───────────────────────────────────────────────────────────────────
interface Testimonial {
  id: string;
  name: string;
  content: string;
  rating: number;
}

interface Props {
  testimonials: Testimonial[];
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function useScrollReveal(selector: string, vars?: gsap.TweenVars) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = gsap.utils.toArray<HTMLElement>(selector);
    els.forEach((el) => {
      gsap.from(el, {
        y: 48,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        ...vars,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      });
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

// ─── Stats Section ────────────────────────────────────────────────────────────
const STATS = [
  { value: 'Seit 2023', label: 'in der Region tätig' },
  { value: '24 h', label: 'Reaktionszeit garantiert', numeric: 24, suffix: ' h' },
  { value: '100%', label: 'Festpreis — keine Extras', numeric: 100, suffix: '%' },
  { value: '1', label: 'fester Ansprechpartner', numeric: 1, suffix: '' },
];

function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.stat-item');
      gsap.from(items, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Counter animation
      STATS.forEach((s) => {
        if (!s.numeric) return;
        const el = sectionRef.current?.querySelector(`[data-count="${s.numeric}"]`);
        if (!el) return;
        gsap.from({ val: 0 }, {
          val: s.numeric,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: function () {
            el.textContent = `${Math.round(this.targets()[0].val)}${s.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#050D1A] py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {STATS.map((s, i) => (
            <div key={i} className="stat-item text-center md:text-left">
              <div
                className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-none mb-2"
                data-count={s.numeric}
              >
                {s.value}
              </div>
              <div className="text-white/40 text-sm sm:text-base font-medium leading-tight">{s.label}</div>
              <div className="mt-3 h-px w-8 bg-primary/40 mx-auto md:mx-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Target Groups ────────────────────────────────────────────────────────────
const TARGET_GROUPS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M3 21h18M3 7l9-4 9 4M4 7v14M20 7v14M9 21V11h6v10"/>
      </svg>
    ),
    label: 'Hausverwaltungen',
    desc: 'WEG-Verwaltungen und Miethausverwaltungen ab 20 Einheiten.',
    from: 'left',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    label: 'WEG-Verwalter',
    desc: 'Gemeinschaftseigentum: Treppenhäuser, Tiefgaragen, Außenanlagen.',
    from: 'bottom',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M12 12v4M10 14h4"/>
      </svg>
    ),
    label: 'Büro & Gewerbe',
    desc: 'Bürogebäude und Verwaltungsgebäude ab 300 m² Nutzfläche.',
    from: 'bottom',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
      </svg>
    ),
    label: 'Einzelhandel',
    desc: 'Ladenflächen, Schaufenster und Nebenflächen regelmäßig gepflegt.',
    from: 'right',
  },
];

function TargetGroupsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.tg-card');
      cards.forEach((card, i) => {
        const dir = TARGET_GROUPS[i].from;
        gsap.from(card, {
          x: dir === 'left' ? -60 : dir === 'right' ? 60 : 0,
          y: dir === 'bottom' ? 60 : 0,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#050D1A] py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-16">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Für wen</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 leading-tight">
            Wir reinigen für<br />
            <span className="text-primary">Profis.</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-md text-base sm:text-lg">
            Keine Privathaushalte. Nur gewerbliche Partner, die Zuverlässigkeit erwarten.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TARGET_GROUPS.map((g, i) => (
            <div
              key={i}
              className="tg-card group p-6 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-primary/30 hover:bg-primary/5 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                {g.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{g.label}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Tagline Scrub ────────────────────────────────────────────────────────────
const TAGLINE_WORDS = ['Sauberkeit', 'ist', 'kein', 'Zufall.', 'Sie', 'ist', 'das', 'Ergebnis', 'von', 'Disziplin.'];

function TaglineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>('.tagline-word');

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 60%',
        end: 'bottom 40%',
        onUpdate: (self) => {
          const progress = self.progress;
          words.forEach((word, i) => {
            const wordProgress = Math.max(0, Math.min(1, (progress * words.length) - i));
            (word as HTMLElement).style.opacity = String(0.15 + wordProgress * 0.85);
            (word as HTMLElement).style.transform = `translateY(${(1 - wordProgress) * 20}px)`;
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#030810] py-24 sm:py-36 px-6 relative overflow-hidden"
    >
      {/* Subtle glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden>
        <div className="w-[600px] h-[300px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] text-wrap-balance">
          {TAGLINE_WORDS.map((word, i) => (
            <span
              key={i}
              className="tagline-word inline-block mr-[0.3em] text-white"
              style={{ opacity: 0.15, transform: 'translateY(20px)', transition: 'none', willChange: 'opacity, transform' }}
            >
              {word}
            </span>
          ))}
        </p>

        <div className="mt-8 h-px w-24 bg-primary/40" />
        <p className="mt-4 text-white/30 text-sm font-medium tracking-wider uppercase">Huwa Gebäudereinigung</p>
      </div>
    </section>
  );
}

// ─── Why Huwa ─────────────────────────────────────────────────────────────────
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

function WhyHuwaSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.usp-item', {
        x: -80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#050D1A] py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* Left label */}
        <div className="md:sticky md:top-32">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Warum Huwa</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 leading-tight">
            Drei Gründe,<br />
            <span className="text-primary">die zählen.</span>
          </h2>
          <p className="text-white/40 mt-4 text-base leading-relaxed max-w-sm">
            Wir machen keine Versprechen, die wir nicht halten können. Diese drei stehen in jedem Vertrag.
          </p>
          <Link
            href="/angebot"
            className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-[#050D1A] font-bold text-sm hover:bg-primary/90 active:scale-95 transition-all duration-200"
          >
            Jetzt anfragen →
          </Link>
        </div>

        {/* Right: USPs */}
        <div className="space-y-6">
          {USPS.map((u, i) => (
            <div
              key={i}
              className="usp-item group p-6 sm:p-8 rounded-2xl border border-white/8 bg-white/[0.02] hover:border-primary/30 transition-colors duration-400"
            >
              <div className="flex items-start gap-5">
                <span className="text-5xl font-black text-white/8 leading-none flex-shrink-0 group-hover:text-white/15 transition-colors duration-300">
                  {u.num}
                </span>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">{u.title}</h3>
                  <p className="text-white/50 text-base leading-relaxed">{u.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Process Steps ────────────────────────────────────────────────────────────
const STEPS = [
  { num: '01', title: 'Anfrage stellen', desc: 'Kurzer Anruf oder Online-Formular. Wir antworten innerhalb von 24 Stunden persönlich.' },
  { num: '02', title: 'Kostenlose Besichtigung', desc: 'Wir schauen uns Ihr Objekt an und erstellen ein transparentes Festpreisangebot — ohne versteckte Kosten.' },
  { num: '03', title: 'Vertragsstart', desc: 'Nach Vertragsunterzeichnung starten wir meist innerhalb von 2 Wochen — mit festem Reinigungsplan.' },
];

function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>('.process-step');
      gsap.from(steps, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });

      // Line draw animation
      gsap.from('.process-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#030810] py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-16">
          <span className="text-primary text-xs font-bold tracking-widest uppercase">Wie es funktioniert</span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 leading-tight">
            In 3 Schritten<br />
            <span className="text-primary">zum Vertrag.</span>
          </h2>
        </div>

        {/* Desktop: horizontal with connecting line */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="absolute top-8 left-[16.5%] right-[16.5%] h-px bg-white/8">
            <div className="process-line absolute inset-0 bg-primary/40" />
          </div>

          {STEPS.map((s, i) => (
            <div key={i} className="process-step relative pt-2">
              <div className="relative mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="text-primary font-black text-lg">{s.num}</span>
                </div>
              </div>
              <h3 className="text-white font-bold text-xl mb-3">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="flex flex-col gap-6 md:hidden">
          {STEPS.map((s, i) => (
            <div key={i} className="process-step flex gap-5">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-black text-base">{s.num}</span>
                </div>
                {i < STEPS.length - 1 && <div className="w-px flex-1 bg-white/8 mt-2" />}
              </div>
              <div className="pb-6">
                <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials.length) return null;

  return (
    <section className="bg-[#050D1A] py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <span className="text-primary text-xs font-bold tracking-widest uppercase">Bewertungen</span>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-10">Was Kunden sagen.</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.id} className="p-6 rounded-2xl border border-white/8 bg-white/[0.02]">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-gold text-sm">★</span>
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">&ldquo;{t.content}&rdquo;</p>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-wider">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
const FAQS = [
  { q: 'Nehmen Sie auch Privathaushalte an?', a: 'Nein. Wir fokussieren uns ausschließlich auf gewerbliche Objekte: Hausverwaltungen, WEGs, Bürogebäude und Einzelhandel. So können wir die Qualität liefern, die gewerbliche Kunden erwarten.' },
  { q: 'Wie läuft eine kostenlose Objektbesichtigung ab?', a: 'Wir vereinbaren einen Termin, schauen uns Ihr Objekt gemeinsam an und erstellen danach ein schriftliches Festpreisangebot. Das ist für Sie völlig kostenfrei und unverbindlich.' },
  { q: 'Wie wird der Preis kalkuliert?', a: 'Der Preis basiert auf Fläche, Reinigungsrhythmus und Leistungsumfang. Sie erhalten einen Festpreis — keine Stundensätze, keine Überraschungen auf der Rechnung.' },
  { q: 'Welche Reinigungsrhythmen bieten Sie an?', a: 'Täglich, 2x wöchentlich, wöchentlich oder 14-täglich — je nach Ihrem Bedarf. Auch Kombilösungen sind möglich.' },
  { q: 'In welchen Regionen sind Sie tätig?', a: 'Schwerpunkt Neuwied, Koblenz, Bendorf und Umgebung (Rheinland-Pfalz). Für größere Objekte oder Rahmenverträge sprechen Sie uns an.' },
  { q: 'Wie schnell können Sie nach Vertragsabschluss starten?', a: 'In der Regel innerhalb von 10 bis 14 Werktagen nach Vertragsunterzeichnung. Bei dringendem Bedarf finden wir oft auch schnellere Lösungen.' },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (open) {
      gsap.to(el, { height: 'auto', opacity: 1, duration: 0.35, ease: 'power2.out' });
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.25, ease: 'power2.in' });
    }
  }, [open]);

  return (
    <div className="border-b border-white/8">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left group"
        aria-expanded={open}
      >
        <span className="font-semibold text-white/80 group-hover:text-white transition-colors text-sm sm:text-base leading-snug">
          {q}
        </span>
        <span
          className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-white/50 flex-shrink-0 group-hover:border-primary/40 group-hover:text-primary transition-all duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}
        >
          +
        </span>
      </button>
      <div
        ref={bodyRef}
        style={{ height: 0, overflow: 'hidden', opacity: 0 }}
      >
        <p className="text-white/50 text-sm leading-relaxed pb-5">{a}</p>
      </div>
    </div>
  );
}

function FAQSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-item', {
        y: 32,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#030810] py-20 sm:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <span className="text-primary text-xs font-bold tracking-widest uppercase">FAQ</span>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mt-2 mb-10 leading-tight">
          Häufige Fragen.
        </h2>
        <div>
          {FAQS.map((f, i) => (
            <div key={i} className="faq-item">
              <FAQItem q={f.q} a={f.a} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cta-content > *', {
        y: 48,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-36 px-6 bg-[#050D1A] overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden>
        <div className="w-[700px] h-[400px] bg-primary/8 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center cta-content">
        <span className="text-primary text-xs font-bold tracking-widest uppercase">Bereit starten</span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-4 mb-6 leading-tight text-wrap-balance">
          Jetzt Festpreisangebot<br />
          <span className="text-primary">kostenfrei anfragen.</span>
        </h2>
        <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Wir besichtigen Ihr Objekt, erstellen ein schriftliches Angebot
          und antworten innerhalb von 24 Stunden.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/angebot"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-[#050D1A] font-bold text-base hover:bg-primary/90 active:scale-95 transition-all duration-200"
          >
            Kostenloses Angebot anfordern
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </Link>
          <a
            href="tel:+4926317499960"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white font-medium transition-colors text-sm sm:text-base"
          >
            <span>📞</span> 02631 7499960
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          {['Festpreisgarantie', 'Kostenlose Besichtigung', '24h Antwort'].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/40 px-3 py-1.5 rounded-full border border-white/10"
            >
              <span className="text-primary">✓</span> {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function AnimatedHomeSections({ testimonials }: Props) {
  return (
    <>
      <StatsSection />
      <TargetGroupsSection />
      <TaglineSection />
      <WhyHuwaSection />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
