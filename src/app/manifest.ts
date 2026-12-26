import type { MetadataRoute } from 'next';
import { SITE_DESCRIPTION, SITE_NAME, USERNAME } from '@/constant/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} | Full Stack Engineer`,
    short_name: USERNAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    orientation: 'portrait-primary',
    categories: ['technology', 'developer', 'portfolio', 'engineering'],
    lang: 'en-US',
    dir: 'ltr',
    icons: [
      {
        src: '/icon/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'About',
        short_name: 'About',
        url: '/about',
      },
      {
        name: 'Experience',
        short_name: 'Experience',
        url: '/experience',
      },
      {
        name: 'Work',
        short_name: 'Work',
        url: '/work',
      },
      {
        name: 'Contact',
        short_name: 'Contact',
        url: '/contact',
      },
    ],
  };
}
