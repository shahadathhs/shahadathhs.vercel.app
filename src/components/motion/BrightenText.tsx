'use client';

import { useEffect, useRef } from 'react';

/** Scroll distance, in pixels, over which the whole text lights up. */
const DISTANCE = 320;
/** Share of the text that is part-lit at any moment. */
const SPREAD = 0.3;

/**
 * Text that brightens word by word while scrolling. It starts in the normal
 * dim text colour, so it is readable at every step.
 */
export default function BrightenText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const words = [...el.children] as HTMLElement[];
    let start = 0;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const progress = (window.scrollY - start) / DISTANCE;
      words.forEach((word, i) => {
        const at = (i / words.length) * (1 - SPREAD);
        const lit = Math.min(1, Math.max(0, (progress - at) / SPREAD));
        word.style.color = `color-mix(in oklab, var(--foreground) ${Math.round(lit * 100)}%, var(--muted-foreground))`;
      });
    };
    const request = () => {
      frame ||= requestAnimationFrame(draw);
    };
    const measure = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      // Text already on screen when the page opens starts at the first scroll.
      start = Math.max(0, top - window.innerHeight * 0.75);
      request();
    };

    measure();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i}>{i > 0 ? ` ${word}` : word}</span>
      ))}
    </p>
  );
}
