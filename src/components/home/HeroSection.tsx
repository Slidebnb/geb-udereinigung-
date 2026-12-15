'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      // Words fly up from below — very dramatic
      tl.from('.hero-word', {
        yPercent: 120,
        duration: 1.1,
        stagger: 0.09,
        ease: 'power4.out',
      });

      tl.from('.hero-tagline', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.4');

      tl.from('.hero-cta', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      }, '-=0.5');

      tl.from('.hero-stat', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
      }, '-=0.4');

      // Scroll: hero fades and lifts as you scroll
      gsap.to('.hero-content', {
        y: -80,
        opacity: 0,
        scale: 0.95,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '45% top',
          scrub: 1,
        },
      });

      // Orb parallax
      gsap.to('.hero-orb-a', {
        y: -150,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 2 },
      });
      gsap.to('.hero-orb-b', {
        y: -80,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 3 },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-center items-center overflow-hidden bg-white"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="hero-orb-a absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="hero-orb-b absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full bg-green/8 blur-[100px]" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(75,184,245,0.15) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
      </div>

      {/* Content */}
      <div className="hero-content relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-primary text-xs sm:text-sm font-bold tracking-widest uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Neuwied · Koblenz · Region
        </div>

        {/* Headline */}
        <h1 className="font-black leading-[0.88] tracking-[-0.04em] text-gray-900 mb-6">
          <span className="block overflow-hidden">
            <span className="hero-word inline-block text-[17vw] sm:text-[13vw] md:text-[11vw] lg:text-[10vw]">
              Gebäude–
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block text-[17vw] sm:text-[13vw] md:text-[11vw] lg:text-[10vw] text-primary">
              reinigung
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block text-[17vw] sm:text-[13vw] md:text-[11vw] lg:text-[10vw]">
              die hält.
            </span>
          </span>
        </h1>

        {/* Tagline */}
        <p className="hero-tagline text-base sm:text-lg md:text-xl text-gray-500 font-medium max-w-xl mx-auto leading-relaxed mb-8">
          Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager.{' '}
          <br className="hidden sm:block" />
          Kein Stundenlohn. Kein Risiko.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-14">
          <Link
            href="/angebot"
            className="hero-cta group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-primary text-white font-black text-base sm:text-lg hover:bg-primary/90 active:scale-95 shadow-lg shadow-primary/25 transition-all duration-200"
          >
            Kostenloses Angebot
            <span className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
          </Link>
          <a
            href="tel:+4926317499960"
            className="hero-cta inline-flex items-center gap-3 px-6 py-4 rounded-xl border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary font-semibold text-sm sm:text-base transition-all duration-200"
          >
            <span className="text-primary">📞</span>
            02631 7499960
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-row gap-8 sm:gap-16 justify-center items-center border-t border-gray-100 pt-10">
          {[
            { val: '10+', label: 'Jahre Erfahrung' },
            { val: '200+', label: 'Objekte betreut' },
            { val: '100%', label: 'Festpreisgarantie' },
          ].map((s, i) => (
            <div key={i} className="hero-stat text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">{s.val}</div>
              <div className="text-[10px] sm:text-xs text-gray-400 font-semibold tracking-widest uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
