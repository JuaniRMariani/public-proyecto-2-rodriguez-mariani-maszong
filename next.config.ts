/** @type {import('next').NextConfig} */
const nextConfig = { 
  images: {
    domains: [
      'res.cloudinary.com',
      'images.unsplash.com',
      'www.bfgcdn.com',
      'media.takealot.com',
      'http2.mlstatic.com',
      "plus.unsplash.com",
      "encrypted-tbn0.gstatic.com",
      "www.nakaoutdoors.com.ar"
    ],
  },
  sassOptions: {
    includePaths: ['./styles', './components'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/javascript; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'no-cache, no-store, must-revalidate',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self'",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
