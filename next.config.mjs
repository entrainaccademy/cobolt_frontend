/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'cobolt-backend.onrender.com',
      },
      {
        protocol: 'http',
        hostname: 'cobolt-backend.onrender.com',
      },
      {
        protocol: 'https',
        hostname: '**.onrender.com',
      },
      {
        protocol: 'http',
        hostname: '**.onrender.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/categories',
        destination: '/#categories',
        permanent: false,
      },
      {
        source: '/blog',
        destination: '/commercial-kitchen-equipment-complete-buying-guide-2027',
        permanent: true,
      },
      {
        source: '/commercial kitchen equipment complete buying guide 2027',
        destination: '/commercial-kitchen-equipment-complete-buying-guide-2027',
        permanent: true,
      },
      {
        source: '/commercial%20kitchen%20equipment%20complete%20buying%20guide%202027',
        destination: '/commercial-kitchen-equipment-complete-buying-guide-2027',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'https://cobolt-backend.onrender.com';
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`,
      },
      {
        source: '/uploads/:path*',
        destination: `${backendUrl}/uploads/:path*`,
      },
    ];
  },
  async headers() {
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://tagassistant.google.com",
      "style-src 'self' 'unsafe-inline'",
      "connect-src 'self' https://cobolt-backend.onrender.com http://cobolt-backend.onrender.com http://localhost:5000 http://127.0.0.1:5000 https://res.cloudinary.com https://*.googleapis.com https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://tagassistant.google.com https://stats.g.doubleclick.net",
      "img-src 'self' data: blob: https://placehold.co https://res.cloudinary.com https://cobolt-backend.onrender.com http://cobolt-backend.onrender.com http://localhost:5000 http://127.0.0.1:5000 https://*.googleapis.com https://*.gstatic.com https://*.google.com https://www.googletagmanager.com https://*.google-analytics.com",
      "media-src 'self' data: blob:",
      "font-src 'self' data:",
      "frame-src 'self' https://www.google.com https://maps.google.com https://*.google.com https://www.googletagmanager.com https://tagassistant.google.com",
    ].join('; ');

    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: csp,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
