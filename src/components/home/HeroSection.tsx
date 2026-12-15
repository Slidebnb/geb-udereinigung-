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
      const tl = gsap.timeline({ delay: 0.15 });

      // Words fly up from way below — very dramatic
      tl.from('.hero-word', {
        yPercent: 130,
        duration: 1.2,
        stagger: 0.1,
        ease: 'power4.out',
      });

      // Tagline slides in
      tl.from('.hero-tagline', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
      }, '-=0.5');

      // CTAs pop in
      tl.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
      }, '-=0.6');

      // Stats counter from sides
      tl.from('.hero-stat', {
        x: (i) => (i < 2 ? -40 : 40),
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      }, '-=0.5');

      // Orb parallax on scroll
      gsap.to('.hero-orb-1', {
        y: -180,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 2 },
      });
      gsap.to('.hero-orb-2', {
        y: -100,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 3 },
      });

      // Hero text scales down and fades as you scroll away
      gsap.to('.hero-content', {
        y: -80,
        opacity: 0,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '45% top',
          scrub: 1.2,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-center items-center overflow-hidden bg-[#050D1A]"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="hero-orb-1 absolute top-[10%] left-[5%] w-[700px] h-[700px] rounded-full bg-primary/10 blur-[160px] animate-pulse-slow" />
        <div className="hero-orb-2 absolute bottom-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-green/8 blur-[140px] animate-pulse-slow delay-[2s]" />
        <div className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: 'linear-gradient(rgba(75,184,245,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(75,184,245,0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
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

        {/* Headline — each word in its own overflow wrapper for dramatic fly-up */}
        <h1 className="font-black leading-[0.88] tracking-[-0.04em] text-white mb-6">
          <span className="block overflow-hidden">
            <span className="hero-word inline-block text-[17vw] sm:text-[13vw] md:text-[11.5vw] lg:text-[10.5vw]">
              Gebäude–
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block text-[17vw] sm:text-[13vw] md:text-[11.5vw] lg:text-[10.5vw] text-primary">
              reinigung
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-word inline-block text-[17vw] sm:text-[13vw] md:text-[11.5vw] lg:text-[10.5vw]">
              die hält.
            </span>
          </span>
        </h1>

        {/* Tagline */}
        <p className="hero-tagline text-base sm:text-lg md:text-xl text-white/50 font-medium max-w-xl mx-auto leading-relaxed mb-8">
          Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager.{' '}
          <br className="hidden sm:block" />
          Kein Stundenlohn. Kein Risiko.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Link
            href="/angebot"
            className="hero-cta group inline-flex items-center gap-3 px-7 py-4 rounded-xl bg-primary text-[#050D1A] font-black text-base sm:text-lg hover:bg-white active:scale-95 transition-all duration-200"
          >
            Kostenloses Angebot
            <span className="group-hover:translate-x-1.5 transition-transform duration-200">→</span>
          </Link>
          <a
            href="tel:+4926317499960"
            className="hero-cta inline-flex items-center gap-3 px-6 py-4 rounded-xl border border-white/15 text-white/70 hover:text-white hover:border-white/30 font-semibold text-sm sm:text-base transition-all duration-200"
          >
            <span className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-xs flex-shrink-0">📞</span>
            02631 7499960
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-row gap-8 sm:gap-16 justify-center items-center border-t border-white/8 pt-10">
          {[
            { val: '10+', label: 'Jahre Erfahrung' },
            { val: '200+', label: 'Objekte betreut' },
            { val: '100%', label: 'Festpreisgarantie' },
          ].map((s, i) => (
            <div key={i} className="hero-stat text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white">{s.val}</div>
              <div className="text-[10px] sm:text-xs text-white/35 font-semibold tracking-widest uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
