import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const nextConfig: NextConfig = {
  images: {
    minimumCacheTTL: 86_400,
  },
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
