'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let lenisInstance: InstanceType<typeof Lenis> | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    const doRefresh = () => ScrollTrigger.refresh();
    const scheduleRefresh = () => {
      if (document.readyState === 'complete') {
        setTimeout(doRefresh, 120);
      } else {
        window.addEventListener('load', doRefresh, { once: true });
      }
    };

    // Skip Lenis on mobile — native scroll is smoother on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      scheduleRefresh();
      return;
    }

    import('lenis').then(({ default: LenisClass }) => {
      lenisInstance = new LenisClass({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        infinite: false,
      });

      lenisInstance.on('scroll', ScrollTrigger.update);

      tickerFn = (time: number) => lenisInstance?.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);

      scheduleRefresh();
    }).catch(() => { /* Lenis optional — GSAP works standalone */ });

    return () => {
      if (lenisInstance) lenisInstance.destroy();
      if (tickerFn) gsap.ticker.remove(tickerFn);
    };
  }, []);

  return <>{children}</>;
}
