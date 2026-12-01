'use client';

import { useEffect, useRef, useState } from 'react';

interface StatItem {
  value: string;
  label: string;
  numeric?: number;
  suffix?: string;
}

export default function StatsCounter({ stats }: { stats: StatItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered) {
          setTriggered(true);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [triggered]);

  useEffect(() => {
    if (!triggered) return;
    stats.forEach((stat, i) => {
      if (!stat.numeric) return;
      const target = stat.numeric;
      const duration = 1600;
      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(prev => {
          const next = [...prev];
          next[i] = Math.round(eased * target);
          return next;
        });
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, [triggered, stats]);

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-0">
      {stats.map((stat, i) => (
        <div key={stat.label} className="text-center py-10 px-6 border-b border-white/6 md:border-b-0 md:border-r md:last:border-r-0 border-r border-white/6 even:border-r-0 md:even:border-r">
          <div className="text-3xl md:text-4xl font-extrabold text-white leading-none mb-1 tracking-tight">
            {stat.numeric && triggered
              ? `${counts[i]}${stat.suffix ?? ''}`
              : stat.value}
          </div>
          <div className="text-white/40 text-xs uppercase tracking-widest font-medium mt-2">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
