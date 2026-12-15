'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const ITEMS = [
  'Gebäudereinigung',
  'Glasreinigung',
  'Unterhaltsreinigung',
  'Hausmeisterdienste',
  'Festpreisgarantie',
  'Neuwied & Koblenz',
  'Zuverlässig',
  'Direkter Ansprechpartner',
];

export default function MarqueeTicker({ inverted = false }: { inverted?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const anim = gsap.to(track, {
      xPercent: inverted ? 0 : -50,
      x: inverted ? '-50%' : 0,
      duration: inverted ? 24 : 20,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: (x) => `${parseFloat(x) % (track.scrollWidth / 2)}px`,
      },
    });

    // Pause on reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      anim.pause();
    }

    return () => { anim.kill(); };
  }, [inverted]);

  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden py-3 sm:py-4 border-y border-white/8 bg-white/[0.02]">
      <div
        ref={trackRef}
        className="flex gap-0 whitespace-nowrap"
        style={{ width: 'max-content' }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase px-6 sm:px-10"
            style={{ color: i % 2 === 0 ? 'rgba(75,184,245,0.6)' : 'rgba(255,255,255,0.2)' }}
          >
            {item}
            {i < doubled.length - 1 && (
              <span className="ml-6 sm:ml-10 opacity-30">·</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
