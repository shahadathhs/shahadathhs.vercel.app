import type { NextConfig } from 'next';
import { SITE_URL } from './src/constant/site';

const nextConfig: NextConfig = {
  // Article covers, resized here so phones do not load the full picture.
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn-images-1.medium.com' },
      { protocol: 'https', hostname: 'miro.medium.com' },
    ],
  },
  // The site used to live here; old links keep their path.
  redirects: async () => [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'shahadathhs.vercel.app' }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
    },
  ],
};

export default nextConfig;
