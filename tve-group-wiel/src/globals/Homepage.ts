import { revalidateTag } from 'next/cache'
import type { GlobalConfig } from 'payload'

import { pageLayoutField } from '@/blocks/homepage'

export const HOMEPAGE_CACHE_TAG = 'homepage'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Startpagina',
  admin: {
    group: 'Website-inhoud',
    description:
      'Stel de startpagina samen met losse blokken. Sleep blokken en kaarten om de volgorde te wijzigen.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      return { _status: { equals: 'published' } }
    },
    readVersions: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
  },
  versions: {
    drafts: {
      autosave: true,
    },
  },
  hooks: {
    afterChange: [
      ({ doc, req }) => {
        if (!req.context.disableRevalidate) {
          req.payload.logger.info('Revalidating the homepage')
          revalidateTag(HOMEPAGE_CACHE_TAG, { expire: 0 })
        }
        return doc
      },
    ],
  },
  fields: [pageLayoutField],
}
