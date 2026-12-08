import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { sharpTransformer } from '@payloadcms/transformer-sharp'
import { nl as adminLanguage } from '@payloadcms/translations/languages/nl'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Pages } from './collections/Pages'
import { Tags } from './collections/Tags'
import { Homepage } from './globals/Homepage'
import { Wheel } from './globals/Wheel'
import { MAX_WEB_IMAGE_DIMENSION } from './lib/media-image'
import { supabaseRootCertificate } from './lib/supabase-ca'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseURL = process.env.DATABASE_URL
const connectionURL = databaseURL ? new URL(databaseURL) : undefined
const supabaseTLS = connectionURL?.hostname.endsWith('.pooler.supabase.com')
  ? { ca: supabaseRootCertificate, rejectUnauthorized: true }
  : undefined

if (connectionURL && supabaseTLS) {
  if (process.env.VERCEL === '1' && (!connectionURL.port || connectionURL.port === '5432')) {
    // Vercel builds and functions share connections through the transaction pooler.
    connectionURL.port = '6543'
  }

  // node-postgres replaces the explicit SSL options when the URL has an SSL mode.
  connectionURL.searchParams.delete('sslmode')
  connectionURL.searchParams.delete('ssl')
}

const secret = process.env.PAYLOAD_SECRET
const blobToken = process.env.BLOB_READ_WRITE_TOKEN

if (process.env.VERCEL === '1') {
  const missing = [
    !databaseURL && 'DATABASE_URL',
    !secret && 'PAYLOAD_SECRET',
    !blobToken && 'BLOB_READ_WRITE_TOKEN',
  ].filter(Boolean)

  if (missing.length) {
    throw new Error(`Set these environment variables in Vercel: ${missing.join(', ')}`)
  }
}

export default buildConfig({
  db: postgresAdapter({
    disableCreateDatabase: true,
    migrationDir: path.join(dirname, 'migrations'),
    pool: {
      connectionString: supabaseTLS ? connectionURL?.toString() : databaseURL,
      ssl: supabaseTLS,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 10_000,
      max: 2,
    },
    push: false,
    schemaName: 'payload',
  }),
  editor: lexicalEditor(),
  secret: secret ?? '',
  upload: {
    transformers: [
      sharpTransformer({
        collections: {
          media: {
            crop: true,
            focalPoint: true,
            resizeOptions: {
              fit: 'inside',
              width: MAX_WEB_IMAGE_DIMENSION,
              height: MAX_WEB_IMAGE_DIMENSION,
              withoutEnlargement: true,
            },
          },
        },
        dynamic: {
          collections: ['media'],
          fit: 'inside',
          maxWidth: MAX_WEB_IMAGE_DIMENSION,
          maxHeight: MAX_WEB_IMAGE_DIMENSION,
          withoutEnlargement: true,
        },
      }),
    ],
  },
  storage: [
    vercelBlobStorage({
      collections: { media: true },
      clientUploads: true,
      token: blobToken,
    }),
  ],
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    components: { afterNavLinks: ['@/components/admin/WebsiteContentNav#WebsiteContentNav'] },
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'nl',
    supportedLanguages: { nl: adminLanguage },
  },
  collections: [Admins, Media, Folders, Tags, Pages],
  globals: [Homepage, Wheel],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'Engels' }],
    fallback: true,
    defaultLocale: 'en',
  },
})
