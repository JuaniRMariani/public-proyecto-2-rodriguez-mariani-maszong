/** @type {import('next').NextConfig} */
const nextConfig = { 
  images: {
    domains: [
      'res.cloudinary.com',
      'images.unsplash.com'
    ],
  },
  sassOptions: {
    includePaths: ['./styles', './components'],
  },
}

module.exports = nextConfig