import type { MetadataRoute } from 'next';
import { projects } from '@/constant/projects';
import { absoluteUrl } from '@/constant/site';

const paths = ['/', '/work', ...projects.map((p) => `/work/${p.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
