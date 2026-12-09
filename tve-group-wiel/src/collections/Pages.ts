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
    components: {
      edit: { editMenuItems: ['@/components/admin/PageHistoryMenuItem#PageHistoryMenuItem'] },
      views: {
        edit: {
          api: { tab: { condition: () => false } },
          default: {
            tab: {
              condition: ({ req }) => /\/versions(?:\/|$)/.test(req.pathname ?? ''),
              label: 'Terug naar de pagina',
            },
          },
          versions: { tab: { condition: () => false } },
        },
      },
    },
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
    {
      name: 'addToWheel',
      type: 'checkbox',
      label: 'Automatisch toevoegen aan het rad',
      defaultValue: false,
      hooks: { beforeDuplicate: [() => false] },
      admin: {
        components: { Field: '@/components/admin/AddToWheelField#AddToWheelField' },
      },
    },
    {
      name: 'title',
      type: 'text',
      label: 'Paginatitel',
      admin: { className: 'page-editor-title' },
    },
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
