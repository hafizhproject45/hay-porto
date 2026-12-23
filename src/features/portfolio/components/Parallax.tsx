'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

const MAX_SHIFT = 40;

/** Parallax ringan (maks 40px) untuk foto hero; mati saat reduced-motion. */
export function Parallax({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    let frame = 0;
    function update() {
      frame = 0;
      const shift = Math.min(window.scrollY * 0.12, MAX_SHIFT);
      node!.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
