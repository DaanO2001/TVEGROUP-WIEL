import type { Access, CollectionConfig } from 'payload'
import { ValidationError } from 'payload'

import { isSiteAdmin } from '@/lib/admin-access'

const isAdmin: Access = ({ req }) => isSiteAdmin(req.user)
const ownsAccountOrIsAdmin: Access = ({ req }) => {
  if (isSiteAdmin(req.user)) return true
  return req.user?.collection === 'admins' && { id: { equals: req.user.id } }
}

export const Admins: CollectionConfig = {
  slug: 'admins',
  labels: {
    singular: 'Beheerder',
    plural: 'Beheerders',
  },
  access: {
    create: isAdmin,
    delete: ({ req }) =>
      isSiteAdmin(req.user) && req.user ? { id: { not_equals: req.user.id } } : false,
    read: ownsAccountOrIsAdmin,
    update: ownsAccountOrIsAdmin,
  },
  admin: {
    defaultColumns: ['email', 'role', 'manageWheel'],
    group: false,
    hidden: ({ user }) => Boolean(user && !isSiteAdmin(user)),
    useAsTitle: 'email',
  },
  auth: true,
  disableBulkDelete: true,
  disableBulkEdit: true,
  hooks: {
    beforeValidate: [
      async ({ data, operation, originalDoc, req }) => {
        if (!data) return data

        if (operation === 'create' && !req.user) {
          const { totalDocs } = await req.payload.count({
            collection: 'admins',
            overrideAccess: true,
            req,
          })
          if (totalDocs === 0) return { ...data, role: 'admin' }
        }

        if (
          isSiteAdmin(req.user) &&
          originalDoc?.id === req.user?.id &&
          data.role !== undefined &&
          data.role !== 'admin'
        ) {
          throw new ValidationError({
            errors: [{ path: 'role', message: 'Je kunt je eigen adminrol niet wijzigen.' }],
          })
        }

        return data
      },
    ],
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      label: 'Rol',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Redacteur', value: 'editor' },
        { label: 'Admin', value: 'admin' },
      ],
      access: {
        create: ({ req }) => isSiteAdmin(req.user),
        update: ({ req }) => isSiteAdmin(req.user),
      },
      admin: {
        description: 'Een admin kan accounts en rechten beheren.',
      },
    },
    {
      name: 'manageWheel',
      type: 'checkbox',
      label: 'Mag het rad beheren',
      defaultValue: false,
      required: true,
      access: {
        create: ({ req }) => isSiteAdmin(req.user),
        update: ({ req }) => isSiteAdmin(req.user),
      },
      admin: {
        description: 'Geeft een redacteur toegang tot de instellingen van het rad.',
      },
    },
  ],
  versions: false,
}
