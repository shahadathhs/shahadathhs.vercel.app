'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

const MAX_DEGREES = 6;

/**
 * Tilts its picture towards the pointer. It listens on the closest <article>,
 * because a card's link lies over the picture. Mouse and trackpad only.
 */
export default function TiltImage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest<HTMLElement>('article') ?? el;
    if (!el || !area) return;
    const allowed = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );

    const move = (e: PointerEvent) => {
      if (!allowed.matches || e.pointerType === 'touch') return;
      // The area does not tilt, so measuring it gives a steady centre.
      const box = area.getBoundingClientRect();
      const x = ((e.clientX - box.left) / box.width) * 2 - 1;
      const y = ((e.clientY - box.top) / box.height) * 2 - 1;
      el.style.transform = `perspective(1100px) rotateX(${(-y * MAX_DEGREES).toFixed(2)}deg) rotateY(${(x * MAX_DEGREES).toFixed(2)}deg)`;
    };
    const reset = () => {
      el.style.transform = '';
    };

    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', reset);
    return () => {
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn('transition-transform duration-300 ease-out', className)}
    >
      {children}
    </div>
  );
}
