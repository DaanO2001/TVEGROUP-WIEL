import type { CollectionConfig } from 'payload'
import { revalidateTag } from 'next/cache'

import { createFolderField, createTagField } from 'payload'
import { HOMEPAGE_CACHE_TAG } from '@/globals/Homepage'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Mediabestand',
    plural: 'Mediabestanden',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          revalidateTag(HOMEPAGE_CACHE_TAG, { expire: 0 })
        }
        return doc
      },
    ],
    afterDelete: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          revalidateTag(HOMEPAGE_CACHE_TAG, { expire: 0 })
        }
        return doc
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alternatieve tekst',
    },
    createFolderField({ relationTo: 'folders' }),
    createTagField({ relationTo: 'tags' }),
  ],
  upload: {
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=3600')
      return headers
    },
  },
}
