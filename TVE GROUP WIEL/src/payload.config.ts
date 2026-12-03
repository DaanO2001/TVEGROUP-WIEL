import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { sharpTransformer } from '@payloadcms/transformer-sharp'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { Homepage } from './globals/Homepage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const databaseURL = process.env.DATABASE_URL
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
  db: mongooseAdapter({
    url: databaseURL ?? '',
  }),
  editor: lexicalEditor(),
  secret: secret ?? '',
  upload: {
    transformers: [sharpTransformer({ collections: { media: { crop: true, focalPoint: true } } })],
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
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [Admins, Media, Folders, Tags],
  globals: [Homepage],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
})
