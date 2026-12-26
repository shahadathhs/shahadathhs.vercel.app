import { siteIcon } from '@/lib/site-icon';

const SIZES = [48, 192, 512];

export const generateImageMetadata = () =>
  SIZES.map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType: 'image/png',
  }));

export default async function Icon({ id }: { id: Promise<string | number> }) {
  return siteIcon(Number(await id), { drop: 0.86, radius: 0.2 });
}
