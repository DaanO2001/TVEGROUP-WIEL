import type { GlobalConfig } from 'payload'

import { homepageBlocks, pageLayoutField } from '@/blocks/homepage'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Startpagina',
  admin: {
    hidden: true,
  },
  access: {
    read: ({ req }) => req.user?.collection === 'admins',
    readVersions: ({ req }) => req.user?.collection === 'admins',
    update: () => false,
  },
  versions: {
    drafts: {
      autosave: true,
    },
  },
  fields: [{ ...pageLayoutField, blocks: homepageBlocks, filterOptions: undefined }],
}
