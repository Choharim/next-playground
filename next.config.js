/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.dummyjson.com',
      },
    ],
  },
  compiler: {
    emotion: true,
  },
  // Turbopack 설정 (빈 객체로 설정하여 webpack 경고 해결)
  turbopack: {},
}

module.exports = nextConfig
