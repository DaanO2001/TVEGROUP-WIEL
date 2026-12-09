import type { CollectionConfig, PayloadRequest } from 'payload'

import { pageLayoutField } from '@/blocks/homepage'

const isAdmin = ({ req }: { req: PayloadRequest }) => req.user?.collection === 'admins'
const presentationHeader = { blockType: 'presentationHeader', enabled: true } as const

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
  // Keep the new-page form in place until the editor saves or publishes it.
  versions: { drafts: { validate: true, autosave: { showSaveDraftButton: true } } },
  hooks: {
    beforeValidate: [
      ({ data, operation }) => {
        if (!data || (operation !== 'create' && data.layout === undefined)) return data
        if (data.layout != null && !Array.isArray(data.layout)) return data
        const layout: unknown[] = data.layout ?? []
        if (
          layout.some(
            (block) =>
              block &&
              typeof block === 'object' &&
              'blockType' in block &&
              block.blockType === 'presentationHeader',
          )
        )
          return data
        return { ...data, layout: [{ ...presentationHeader }, ...layout] }
      },
    ],
  },
  fields: [
    {
      name: 'addToWheel',
      type: 'checkbox',
      label: 'Tonen op het rad',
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
    { ...pageLayoutField, defaultValue: () => [{ ...presentationHeader }] },
  ],
}
