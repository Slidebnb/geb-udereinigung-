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
      // Words: fade+slide up — no overflow-hidden clipping needed
      gsap.from('.hero-word', {
        y: 60,
        opacity: 0,
        duration: 1.0,
        stagger: 0.09,
        ease: 'power4.out',
        delay: 0.15,
      });

      gsap.from('.hero-tagline', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.from('.hero-cta', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.65,
      });

      gsap.from('.hero-stat', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.8,
      });

      // Scroll: hero fades out as you scroll away
      gsap.to('.hero-content', {
        y: -60,
        opacity: 0,
        scale: 0.97,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '40% top',
          scrub: 1,
        },
      });

      // Orb parallax
      gsap.to('.hero-orb-a', {
        y: -120,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 2 },
      });
      gsap.to('.hero-orb-b', {
        y: -60,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 3 },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-center items-center overflow-hidden bg-white pt-20"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="hero-orb-a absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        <div className="hero-orb-b absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-green/8 blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(75,184,245,0.18) 1px, transparent 1px)',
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

        {/* Headline — no overflow-hidden, plain block display */}
        <h1 className="font-black tracking-[-0.03em] text-gray-900 mb-6 leading-[0.9]">
          <span className="hero-word block text-[16vw] sm:text-[12vw] md:text-[10vw] lg:text-[9vw]">
            Gebäude–
          </span>
          <span className="hero-word block text-[16vw] sm:text-[12vw] md:text-[10vw] lg:text-[9vw] text-primary">
            reinigung
          </span>
          <span className="hero-word block text-[16vw] sm:text-[12vw] md:text-[10vw] lg:text-[9vw]">
            die hält.
          </span>
        </h1>

        {/* Tagline */}
        <p className="hero-tagline text-base sm:text-lg md:text-xl text-gray-500 font-medium max-w-xl mx-auto leading-relaxed mb-8">
          Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager.{' '}
          <span className="hidden sm:inline"><br /></span>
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
