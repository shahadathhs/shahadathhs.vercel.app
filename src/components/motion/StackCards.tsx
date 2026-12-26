'use client';

import {
  Children,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from 'react';

/** Space kept above the first card, and the step between stuck cards. */
const TOP = 88;
const STEP = 14;

/**
 * An ordered list whose cards stick and stack over each other. The list stays
 * plain when any card would not fit on screen, so nothing is ever cut off.
 */
export default function StackCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const cards = [...list.children] as HTMLElement[];
      const fits = cards.every(
        (card, i) =>
          card.offsetHeight + TOP + i * STEP + 16 <= window.innerHeight,
      );
      list.toggleAttribute('data-stack', fits && !calm.matches);
    };

    const observer = new ResizeObserver(update);
    for (const card of list.children) observer.observe(card);
    window.addEventListener('resize', update);
    calm.addEventListener('change', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      calm.removeEventListener('change', update);
    };
  }, []);

  return (
    <ol ref={ref} className="group/stack space-y-10">
      {Children.map(children, (child, i) => (
        <li
          style={{ '--top': `${TOP + i * STEP}px` } as CSSProperties}
          className="top-(--top) rounded-xl border bg-card group-data-stack/stack:sticky"
        >
          {child}
        </li>
      ))}
    </ol>
  );
}
