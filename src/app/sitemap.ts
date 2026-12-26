import type { MetadataRoute } from 'next';
import { projects } from '@/constant/projects';
import { absoluteUrl } from '@/constant/site';

const paths = ['/', '/work', '/experience', '/writing', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...projects.map(({ slug, cover, shots }) => ({
      url: absoluteUrl(`/work/${slug}`),
      images: [cover, ...shots].map((shot) => absoluteUrl(shot.src)),
    })),
  ];
}
