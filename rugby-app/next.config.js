/** @type {import('next').NextConfig} */
const nextConfig = {
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.api-sports.io',
      },
      {
        protocol: 'https',
        hostname: 'media.apifootball.com',
      },
      {
        protocol: 'https',
        hostname: '**.api-sports.io',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
      },
    ],
  },
}

module.exports = nextConfig
