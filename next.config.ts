import type { NextConfig } from 'next';

// https://vercel.com/docs/projects/environment-variables/system-environment-variables#vercel
const isVercelRuntime = process.env.VERCEL === '1';

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_VERCEL_OBSERVABILITY_BASEPATH: isVercelRuntime
      ? '/_vercel'
      : '/observability',
  },
  // Keep every response, not just the HTML page, out of search results.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/u/76042279**',
      },
    ],
  },
};

export default nextConfig;
