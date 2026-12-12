/**
 * @type { import('next').NextConfig}
 */
const { withSentryConfig } = require('@sentry/nextjs')

const nextConfig = {
  experimental: {
    externalDir: true,
    swcFileReading: false,
    workerThreads: true,
    esmExternals: 'loose',
  },
  output: 'standalone',
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(woff|woff2|eot|ttf|otf)$/i,
      type: 'asset/resource',
      generator: {
        filename: 'static/fonts/[name][ext]',
      },
    })

    return config
  },
}

module.exports = withSentryConfig(nextConfig, { silent: true }, { hideSourceMaps: true })
