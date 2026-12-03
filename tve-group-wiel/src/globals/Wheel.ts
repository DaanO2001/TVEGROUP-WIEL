import type { GlobalConfig } from 'payload'

import { defaultWheelItems, getWheelLink } from '@/lib/wheel'

export const Wheel: GlobalConfig = {
  slug: 'rad',
  label: 'Rad',
  admin: {
    group: 'Website-inhoud',
    description:
      'Bewerk de woorden op het rad, sleep ze in de juiste volgorde en kies waar elk woord naartoe gaat.',
  },
  access: {
    read: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Woorden op het rad',
      labels: { singular: 'Woord', plural: 'Woorden' },
      defaultValue: defaultWheelItems,
      fields: [
        { name: 'label', type: 'text', label: 'Woord' },
        {
          name: 'destination',
          type: 'select',
          label: 'Bestemming',
          options: [
            { label: 'Startpagina uit Payload', value: 'homepage' },
            { label: 'Pagina uit Payload', value: 'page' },
            { label: 'Link naar een URL', value: 'link' },
          ],
        },
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          label: 'Pagina',
          filterOptions: { _status: { equals: 'published' } },
          admin: { condition: (_, siblingData) => siblingData?.destination === 'page' },
        },
        {
          name: 'url',
          type: 'text',
          label: 'Pagina-URL',
          validate: (value?: string | null) =>
            !value || Boolean(getWheelLink(value)) || 'Vul een intern pad of een volledige URL in.',
          admin: { condition: (_, siblingData) => siblingData?.destination === 'link' },
        },
      ],
    },
  ],
}
