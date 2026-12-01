'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface Props {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function ImageReveal({ src, alt, className = '', priority = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      el.style.clipPath = 'inset(0% 0% 0% 0%)';
      el.style.opacity = '1';
      return;
    }

    el.style.clipPath = 'inset(0% 0% 100% 0%)';
    el.style.opacity = '0';

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transition = 'clip-path 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease';
          el.style.clipPath = 'inset(0% 0% 0% 0%)';
          el.style.opacity = '1';
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
        priority={priority}
      />
    </div>
  );
}
