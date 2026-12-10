const withMDX = require('@next/mdx')({ extension: /\.mdx?$/ })
/** @type {import('next').NextConfig} */
module.exports = withMDX({
  swcMinify: true,
  pageExtensions: ['js', 'ts', 'tsx', 'mdx'],
  images: {
    unoptimized: true,
    domains: ['s3.us-west-001.backblazeb2.com'],
  },
  redirects: async function () {
    return [
      {
        source: '/exhibition',
        destination: '/',
        permanent: true,
      },
    ]
  },
  rewrites: async function () {
    return ['artist', 'excerpts', 'worklist'].map(dir => ({
      source: `/${dir}/:path*`,
      destination: `https://s3.us-west-001.backblazeb2.com/cbcampbell-dispersions/dispersions-${dir}/:path*`,
    }))
  },
  headers: async function () {
    return ['artist', 'excerpts', 'worklist'].map(dir => ({
      source: `/${dir}/:path*`,
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    }))
  },
})
