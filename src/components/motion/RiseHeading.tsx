'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

type RiseHeadingProps = {
  as?: 'h1' | 'h2';
  text: string;
  className?: string;
};

/**
 * A heading whose words rise into place once. The rise is plain CSS, so the
 * heading shows without scripts; the script only makes headings further down
 * the page wait until they are scrolled into view.
 */
export default function RiseHeading({
  as: Tag = 'h2',
  text,
  className,
}: RiseHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.wait = '';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        delete el.dataset.wait;
        observer.disconnect();
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.wait;
    };
  }, []);

  return (
    // The label makes screen readers say one sentence, not separate words.
    <Tag ref={ref} aria-label={text} className={cn('rise', className)}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          {i > 0 && ' '}
          <span className="rise-mask">
            <span className="rise-word" style={{ '--i': i } as CSSProperties}>
              {word}
            </span>
          </span>
        </span>
      ))}
    </Tag>
  );
}
