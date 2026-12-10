/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { dangerouslyAllowSVG: true },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.sejeeswarank.me' }],
        destination: 'https://sejeeswarank.me/:path*',
        permanent: true,
      },
    ]
  },
}
module.exports = nextConfig
