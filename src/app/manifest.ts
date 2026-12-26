import type { MetadataRoute } from 'next';
import { NAV_ITEMS } from '@/constant/navigationLinks';
import { SITE_NAME } from '@/constant/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} | Full Stack Engineer`,
    short_name: 'Sajib',
    description:
      'Full stack engineer in Dhaka, Bangladesh. Projects, experience and writing.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0f0e',
    theme_color: '#0b0f0e',
    lang: 'en-US',
    icons: [
      { src: '/icon', sizes: '32x32', type: 'image/png' },
      { src: '/logo.png', sizes: '304x233', type: 'image/png' },
    ],
    shortcuts: NAV_ITEMS.map(({ label, href }) => ({ name: label, url: href })),
  };
}
