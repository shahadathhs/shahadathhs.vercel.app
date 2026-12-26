/**
 * The landscape SajibOS runs in. Water starts in the valley, drops at the
 * falls and ends at the shore, the way work goes from idea to production.
 */
export const PLACES = {
  valley: { video: '/bg-1.mp4', still: '/bg-valley.jpg' },
  falls: { video: '/bg-2.mp4', still: '/bg-falls.jpg' },
  shore: { video: '/bg-3.mp4', still: '/bg-shore.jpg' },
} as const;

export type Place = keyof typeof PLACES;

export const PLACE_NAMES = Object.keys(PLACES) as Place[];

/** Where each page is. Home moves through all three while it scrolls. */
export const placeFor = (pathname: string): Place => {
  if (pathname.startsWith('/work')) return 'falls';
  if (pathname === '/writing' || pathname === '/contact') return 'shore';
  return 'valley';
};
