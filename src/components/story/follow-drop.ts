import { useEffect, useRef, useState } from 'react';

/** How far down the screen the drop sits, as in globals.css. */
const DROP_AT = 0.45;

/** The last row whose top has reached the drop; -1 before the first. */
export const rowAtDrop = (tops: number[], drop: number) =>
  tops.filter((top) => top <= drop).length - 1;

/** Tells which row of a list the drop is passing while the page scrolls. */
export function useFollowDrop<T extends HTMLElement>() {
  const list = useRef<T>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    let frame = 0;
    const follow = () => {
      frame = 0;
      const rows = [...(list.current?.children ?? [])];
      setActive(
        rowAtDrop(
          rows.map((row) => row.getBoundingClientRect().top),
          window.innerHeight * DROP_AT,
        ),
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(follow);
    };
    follow();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { list, active, setActive };
}
