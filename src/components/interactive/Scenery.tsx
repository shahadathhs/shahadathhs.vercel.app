'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { PLACES, PLACE_NAMES, placeFor, type Place } from '@/constant/places';

/** Darkness over the video: in the open moments, and for longer reading. */
const OPEN_DIM = 0.18;
const READING_DIM = 0.55;

/**
 * The living background. Each page has a place; sections marked with
 * `data-place` change it while the page scrolls, and `data-open` lets it shine.
 */
export default function Scenery() {
  const pathname = usePathname();
  const [scene, setScene] = useState({
    place: placeFor(pathname),
    dim: pathname === '/' ? OPEN_DIM : READING_DIM,
  });
  // A video is only downloaded once its place has been visited.
  const [seen, setSeen] = useState<Place[]>([]);
  const [still, setStill] = useState(false);
  const videos = useRef<Partial<Record<Place, HTMLVideoElement | null>>>({});

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      let place = placeFor(pathname);
      let dim = READING_DIM;
      for (const el of document.querySelectorAll<HTMLElement>('[data-place]')) {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.5) break;
        place = el.dataset.place as Place;
        dim = 'open' in el.dataset ? OPEN_DIM : READING_DIM;
      }
      setScene((s) =>
        s.place === place && s.dim === dim ? s : { place, dim },
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(calm.matches);
    update();
    calm.addEventListener('change', update);
    return () => calm.removeEventListener('change', update);
  }, []);

  const { place } = scene;
  useEffect(() => {
    setSeen((s) => (s.includes(place) ? s : [...s, place]));
  }, [place]);

  // Only the visible video plays; the others stop after the crossfade.
  useEffect(() => {
    if (!still) videos.current[place]?.play().catch(() => undefined);
    const id = window.setTimeout(() => {
      for (const name of PLACE_NAMES)
        if (still || name !== place) videos.current[name]?.pause();
    }, 1400);
    return () => window.clearTimeout(id);
  }, [place, seen, still]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {PLACE_NAMES.map((name) => {
        const visited = name === place || seen.includes(name);
        return (
          <div
            key={name}
            className="absolute inset-0 bg-cover bg-center transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none"
            style={{
              opacity: name === place ? 1 : 0,
              backgroundImage: visited
                ? `url(${PLACES[name].still})`
                : undefined,
            }}
          >
            {!still && seen.includes(name) && (
              <video
                ref={(el) => {
                  videos.current[name] = el;
                }}
                src={PLACES[name].video}
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            )}
          </div>
        );
      })}
      <div
        className="absolute inset-0 bg-background transition-opacity duration-1000 motion-reduce:transition-none"
        style={{ opacity: scene.dim }}
      />
      {/* Text always sits on the left, so only that side is shaded. */}
      <div className="scenery-shade absolute inset-0" />
    </div>
  );
}
