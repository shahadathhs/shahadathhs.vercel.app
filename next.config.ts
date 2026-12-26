import type { NextConfig } from 'next';
import { SITE_URL } from './src/constant/site';

const nextConfig: NextConfig = {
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
