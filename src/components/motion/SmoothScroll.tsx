'use client';

import { useEffect, useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let lenis: Lenis | null = null;
const locks = new Set<symbol>();

/** Holds the page still while something covers it. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const lock = Symbol();
    locks.add(lock);
    lenis?.stop();
    return () => {
      locks.delete(lock);
      if (!locks.size) lenis?.start();
    };
  }, [active]);
}

/** Eased wheel scrolling. Touch and keyboard scrolling stay native. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      lenis?.destroy();
      lenis = calm.matches
        ? null
        : new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
      if (locks.size) lenis?.stop();
    };
    apply();
    calm.addEventListener('change', apply);
    return () => {
      calm.removeEventListener('change', apply);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // A glide still running from the last page must not scroll the new one. This
  // has to happen before the next frame, so it cannot be a normal effect.
  useLayoutEffect(() => {
    if (!lenis || locks.size) return;
    lenis.stop();
    lenis.start();
  }, [pathname]);

  return null;
}
