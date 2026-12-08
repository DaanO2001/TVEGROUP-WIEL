import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    localPatterns: [{ pathname: '/api/media/file/**' }, { pathname: '/**', search: '' }],
  },
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
