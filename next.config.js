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
