'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';
import { trackPhoneClick } from '@/lib/gtag';

export default function StickyDesktopCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Einblenden sobald man über Hero-Höhe gescrollt hat (~90vh)
      setVisible(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`
        fixed top-20 left-0 right-0 z-40
        hidden lg:flex items-center justify-between
        px-6 py-3
        border-b border-gray-200
        transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${visible ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-2 opacity-0 pointer-events-none'}
      `}
      style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(16px)' }}
    >
      {/* Left: Value prop */}
      <div className="flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse flex-shrink-0" />
        <span className="text-sm text-gray-500 font-medium">
          Festpreisgarantie für Hausverwaltungen, WEGs und Facility Manager in Neuwied & Koblenz
        </span>
      </div>

      {/* Right: CTAs */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <a
          href={`tel:${siteConfig.phone}`}
          onClick={trackPhoneClick}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-primary transition-colors duration-200 font-medium"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
          </svg>
          {siteConfig.phone}
        </a>
        <div className="w-px h-4 bg-gray-200" aria-hidden="true" />
        <Link
          href="/angebot"
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-bold px-5 py-2 rounded-lg transition-all duration-200 shadow-lg shadow-primary/20"
        >
          Kostenlose Besichtigung
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
          </svg>
        </Link>
      </div>
    </div>
  );
}
