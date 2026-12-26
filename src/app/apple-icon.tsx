import { siteIcon } from '@/lib/site-icon';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

/** Phones round the corners themselves, so the tile fills the square. */
export default function AppleIcon() {
  return siteIcon(size.width, { drop: 0.6, radius: 0 });
}
