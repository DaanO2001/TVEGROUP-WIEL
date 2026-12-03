import { revalidateTag } from 'next/cache'
import type { GlobalConfig } from 'payload'

import { homepageBlocks } from '@/blocks/homepage'

export const HOMEPAGE_CACHE_TAG = 'homepage'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: {
    group: 'Website',
    description:
      'Build the homepage from independent blocks. Drag blocks and cards to change their order.',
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
  fields: [
    {
      name: 'layout',
      type: 'blocks',
      blocks: homepageBlocks,
      labels: {
        singular: 'Page block',
        plural: 'Page blocks',
      },
    },
  ],
}
