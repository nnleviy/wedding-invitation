/** @type {import('next').NextConfig} */
const nextConfig = {
  // ... ваши другие настройки ...
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.mds.yandex.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;