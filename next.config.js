/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/index.old-reference.html', destination: '/', permanent: true },
      { source: '/archive.html', destination: '/archive', permanent: true },
      { source: '/events.html', destination: '/events', permanent: true },
      { source: '/museum.html', destination: '/museum', permanent: true },
    ];
  },
};

module.exports = nextConfig;
