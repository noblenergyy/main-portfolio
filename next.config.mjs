/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      // Eldov Power demo: static page in public/eldov-power
      { source: '/eldov-power', destination: '/eldov-power/index.html' },
    ]
  },
}

export default nextConfig