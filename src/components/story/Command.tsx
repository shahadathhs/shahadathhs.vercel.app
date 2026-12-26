'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

/** The shell line that opens a chapter. It types itself out once, in view. */
export default function Command({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.wait = '';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      delete el.dataset.wait;
      observer.disconnect();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.wait;
    };
  }, []);

  return (
    <p ref={ref} className="stop relative text-sm text-white/80">
      <span aria-hidden>$ </span>
      <span
        className="typed inline-block"
        style={{ '--chars': children.length } as CSSProperties}
      >
        {children}
      </span>
    </p>
  );
}
