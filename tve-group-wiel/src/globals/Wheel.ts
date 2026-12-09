import type { GlobalConfig } from 'payload'

import { canManageWheel } from '@/lib/admin-access'
import { defaultWheelItems, getWheelLink, wheelRotationSpeed } from '@/lib/wheel'

export const Wheel: GlobalConfig = {
  slug: 'rad',
  label: 'Rad',
  admin: {
    group: 'Website-inhoud',
    description:
      'Bewerk de woorden op het rad en kies hun volgorde. De schakelaar Tonen op het rad bepaalt welke gepubliceerde pagina’s verschijnen.',
  },
  access: {
    read: ({ req }) => canManageWheel(req.user),
    update: ({ req }) => canManageWheel(req.user),
  },
  fields: [
    {
      type: 'collapsible',
      label: 'Uiterlijk',
      admin: {
        className: 'wheel-appearance',
        initCollapsed: true,
        components: { Label: '@/components/admin/WheelLabels#WheelAppearanceLabel' },
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'background',
              type: 'upload',
              label: 'Achtergrondafbeelding',
              relationTo: 'media',
              filterOptions: { mimeType: { contains: 'image' } },
              admin: {
                width: '50%',
                description: 'Wordt over het veld met de gekozen achtergrondkleur geplaatst.',
              },
            },
            {
              name: 'logo',
              type: 'upload',
              label: 'Logo',
              relationTo: 'media',
              filterOptions: { mimeType: { contains: 'image' } },
              admin: {
                width: '50%',
                description: 'Dit logo wordt gebruikt op het rad en in alle presentatiekoppen.',
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'backgroundColor',
              type: 'text',
              label: 'Achtergrondkleur',
              defaultValue: '#233059',
              admin: { width: '33%' },
            },
            {
              name: 'textColor',
              type: 'text',
              label: 'Tekstkleur',
              defaultValue: '#FFFFFF',
              admin: { width: '33%' },
            },
            {
              name: 'mutedTextColor',
              type: 'text',
              label: 'Inactieve tekstkleur',
              defaultValue: '#99A1B8',
              admin: { width: '34%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'wheelRadius',
              type: 'number',
              label: 'Straal van het rad (px)',
              defaultValue: 430,
              min: 150,
              max: 620,
              admin: { width: '33%' },
            },
            {
              name: 'labelSize',
              type: 'number',
              label: 'Tekstgrootte (px)',
              defaultValue: 60,
              min: 14,
              max: 80,
              admin: { width: '33%' },
            },
            {
              name: 'logoWidth',
              type: 'number',
              label: 'Logobreedte (px)',
              defaultValue: 340,
              min: 80,
              max: 600,
              admin: { width: '34%' },
            },
          ],
        },
        {
          name: 'rotationSpeed',
          type: 'number',
          label: 'Draaisnelheid (%)',
          defaultValue: wheelRotationSpeed.default,
          min: wheelRotationSpeed.min,
          max: wheelRotationSpeed.max,
          admin: {
            description:
              '100% is de standaardsnelheid. Een hoger getal laat het rad sneller draaien.',
          },
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: 'Woorden op het rad',
      labels: { singular: 'Woord', plural: 'Woorden' },
      defaultValue: defaultWheelItems,
      admin: {
        className: 'wheel-word-editor',
        initCollapsed: true,
        components: { RowLabel: '@/components/admin/WheelLabels#WheelWordLabel' },
      },
      fields: [
        { name: 'label', type: 'text', label: 'Woord' },
        {
          name: 'destination',
          type: 'select',
          label: 'Bestemming',
          options: [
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
          admin: {
            condition: (_, siblingData) => siblingData?.destination === 'page',
            description: 'Zet Tonen op het rad aan in de pagina-editor om dit woord te tonen.',
          },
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
