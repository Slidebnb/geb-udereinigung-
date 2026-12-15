'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

function SplitChars({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`inline-flex overflow-hidden ${className ?? ''}`}>
      {text.split('').map((char, i) => (
        <span key={i} className="hero-char inline-block" style={{ willChange: 'transform' }}>
          {char === ' ' ? ' ' : char}
        </span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      // Letter fly-up
      tl.from('.hero-char', {
        yPercent: 115,
        duration: 1.0,
        stagger: 0.025,
        ease: 'power4.out',
      });

      // Tagline slides up
      tl.from('.hero-tagline', {
        y: 32,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      }, '-=0.4');

      // CTA + badge
      tl.from('.hero-cta-group', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      }, '-=0.4');

      // Scroll — text scales up and fades slightly as you scroll away
      gsap.to('.hero-text-block', {
        scale: 0.92,
        opacity: 0.4,
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Orb parallax
      gsap.to(orbRef.current, {
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 2,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-[#050D1A]"
    >
      {/* Animated orbs */}
      <div ref={orbRef} className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[20%] right-[8%] w-[400px] h-[400px] rounded-full bg-green/6 blur-[100px] animate-pulse-slow delay-1000" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-primary/4 blur-[150px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(75,184,245,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(75,184,245,0.6) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-12">
        <div className="hero-text-block">
          {/* Eyebrow */}
          <div className="hero-char mb-4 sm:mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/8 text-primary text-xs sm:text-sm font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Neuwied · Koblenz · Region
          </div>

          {/* Main headline */}
          <h1 className="text-[11.5vw] sm:text-[9vw] md:text-[8vw] lg:text-[7vw] xl:text-[6.5vw] font-extrabold leading-[0.9] tracking-[-0.03em] text-white mb-4 sm:mb-6">
            <span className="block overflow-hidden">
              <SplitChars text="Gebäude-" />
            </span>
            <span className="block overflow-hidden">
              <SplitChars text="reinigung" className="text-primary" />
            </span>
            <span className="block overflow-hidden">
              <SplitChars text="die hält." />
            </span>
          </h1>

          {/* Tagline */}
          <p className="hero-tagline text-base sm:text-lg md:text-xl text-white/60 max-w-lg font-medium leading-relaxed mb-8 sm:mb-10">
            Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager.
            <br className="hidden sm:block" /> Kein Stundenlohn. Kein Risiko.
          </p>

          {/* CTA group */}
          <div className="hero-cta-group flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Link
              href="/angebot"
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-primary text-[#050D1A] font-bold text-base hover:bg-primary/90 active:scale-95 transition-all duration-200"
            >
              Kostenloses Angebot
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </Link>
            <a
              href="tel:+4926317499960"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white font-medium transition-colors text-sm sm:text-base"
            >
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs">
                📞
              </span>
              02631 7499960
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-white text-xs tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white to-transparent animate-bounce" />
        </div>
      </div>
    </section>
  );
}
