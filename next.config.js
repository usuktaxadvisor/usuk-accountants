const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [400],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    optimizePackageImports: [],
    // inlineCss is deliberately OFF. Inlining put the 66 KB stylesheet into every page twice
    // (markup + embedded page data) and once into every navigation payload, which nearly doubled
    // the billed size of each cached page read on Vercel (measured 17 Dec 2026: /pricing 302 KB
    // vs ~170 KB). The stylesheet is served as one cached static file instead.
  },
  // Links pre-load on intent (hover, focus, touch) instead of the moment they scroll into view.
  // See src/lib/hover-prefetch-link.tsx for why.
  webpack(config) {
    config.resolve.alias['next/link$'] = path.resolve(__dirname, 'src/lib/hover-prefetch-link.tsx');
    return config;
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/why-us', destination: '/about/team', permanent: true },
      { source: '/services/us-tax-returns/:path*', destination: '/services/us-expat-tax/us-tax-returns', permanent: true },
      { source: '/about', destination: '/about/team', permanent: true },
      { source: '/team', destination: '/about/team', permanent: true },
      { source: '/about/team/katie-m', destination: '/about/team/sal-t', permanent: true },
      { source: '/about/team/briana', destination: '/about/team/junaid-r', permanent: true },
      { source: '/about/team/nicola-m', destination: '/about/team/olivia-s', permanent: true },
      { source: '/booking', destination: '/book', permanent: true },
      { source: '/consultation', destination: '/book', permanent: true },
    ];
  },
};

module.exports = nextConfig;
