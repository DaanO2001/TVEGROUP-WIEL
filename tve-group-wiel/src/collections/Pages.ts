import type { CollectionConfig, PayloadRequest } from 'payload'

import { pageLayoutField } from '@/blocks/homepage'

const isAdmin = ({ req }: { req: PayloadRequest }) => req.user?.collection === 'admins'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Pagina', plural: 'Pagina’s' },
  admin: {
    group: 'Website-inhoud',
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'updatedAt'],
  },
  access: {
    create: isAdmin,
    read: ({ req }) => isAdmin({ req }) || { _status: { equals: 'published' } },
    update: isAdmin,
    delete: isAdmin,
    readVersions: isAdmin,
  },
  versions: { drafts: { autosave: true } },
  fields: [
    { name: 'title', type: 'text', label: 'Paginatitel' },
    {
      name: 'legacyKey',
      type: 'text',
      unique: true,
      admin: { hidden: true },
      hooks: { beforeDuplicate: [() => null] },
    },
    pageLayoutField,
  ],
}
