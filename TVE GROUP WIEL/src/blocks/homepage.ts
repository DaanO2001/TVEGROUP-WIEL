import type { Block, Field } from 'payload'

import { COMPANY_COLOR_OPTIONS } from '@/lib/company-colors'

const enabledField: Field = {
  name: 'enabled',
  type: 'checkbox',
  defaultValue: true,
  label: 'Show this block',
}

const linkFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'linkLabel',
        type: 'text',
        label: 'Link label',
        admin: { width: '50%' },
      },
      {
        name: 'linkURL',
        type: 'text',
        label: 'Link URL',
        admin: {
          description: 'Use an internal path such as /contact or a complete external URL.',
          width: '50%',
        },
      },
    ],
  },
  {
    name: 'openInNewTab',
    type: 'checkbox',
    defaultValue: false,
    label: 'Open link in a new tab',
  },
]

export const PresentationHeaderBlock: Block = {
  slug: 'presentationHeader',
  interfaceName: 'PresentationHeaderBlock',
  labels: {
    singular: 'Presentation header',
    plural: 'Presentation headers',
  },
  fields: [
    enabledField,
    {
      type: 'row',
      fields: [
        { name: 'backLabel', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'backURL', type: 'text', required: true, admin: { width: '50%' } },
      ],
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
    },
    { name: 'descriptor', type: 'text', required: true },
  ],
}

export const IntroBlock: Block = {
  slug: 'intro',
  interfaceName: 'IntroBlock',
  fields: [
    enabledField,
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', type: 'text', required: true, admin: { width: '35%' } },
        { name: 'heading', type: 'text', required: true, admin: { width: '65%' } },
      ],
    },
    { name: 'body', type: 'textarea', required: true },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
    },
    ...linkFields,
  ],
}

export const ExpertiseBlock: Block = {
  slug: 'expertise',
  interfaceName: 'ExpertiseBlock',
  fields: [
    enabledField,
    {
      type: 'row',
      fields: [
        { name: 'heading', type: 'text', required: true, admin: { width: '65%' } },
        {
          name: 'initiallyActive',
          type: 'number',
          defaultValue: 1,
          min: 0,
          label: 'Initially active card (starts at 0)',
          admin: { width: '35%' },
        },
      ],
    },
    { name: 'hint', type: 'text' },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Expertise card', plural: 'Expertise cards' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'title', type: 'text', required: true, admin: { width: '50%' } },
            {
              name: 'compactTitle',
              type: 'text',
              required: true,
              admin: { width: '50%' },
            },
          ],
        },
        { name: 'description', type: 'textarea', required: true },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          filterOptions: { mimeType: { contains: 'image' } },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'accentColor',
              type: 'text',
              required: true,
              defaultValue: '#EA6611',
              label: 'Custom color',
              validate: (value: unknown) =>
                typeof value === 'string' && /^#[0-9A-F]{6}$/i.test(value)
                  ? true
                  : 'Choose a valid six-digit color.',
              admin: {
                hidden: true,
              },
            },
            {
              name: 'accentColorPreset',
              type: 'select',
              label: 'Company color',
              defaultValue: 'custom',
              options: [
                ...COMPANY_COLOR_OPTIONS.map(({ label, value }) => ({ label, value })),
                { label: 'Custom color', value: 'custom' },
              ],
              admin: {
                components: {
                  Field: '@/components/admin/BrandColorField#BrandColorPresetField',
                },
                description: 'Choose a company color or set a custom color at the bottom.',
                width: '50%',
              },
            },
            {
              name: 'objectPosition',
              type: 'text',
              required: true,
              defaultValue: 'center',
              admin: {
                components: {
                  Field: '@/components/admin/ObjectPositionField#ObjectPositionField',
                },
                description: 'Controls which part of the image stays visible when it is cropped.',
                width: '50%',
              },
            },
          ],
        },
        ...linkFields,
      ],
    },
  ],
}

export const ProjectsBlock: Block = {
  slug: 'projects',
  interfaceName: 'ProjectsBlock',
  fields: [
    enabledField,
    { name: 'heading', type: 'text', required: true },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Project card', plural: 'Project cards' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', required: true },
        {
          name: 'image',
          type: 'upload',
          label: 'Tile preview image',
          relationTo: 'media',
          required: true,
          filterOptions: { mimeType: { contains: 'image' } },
        },
        {
          name: 'visualStyle',
          type: 'select',
          defaultValue: 'cover',
          required: true,
          options: [
            { label: 'Full image', value: 'cover' },
            { label: 'Device on green background', value: 'deviceGreen' },
            { label: 'Device on gold background', value: 'deviceGold' },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'interactionType',
              type: 'select',
              defaultValue: 'modal',
              label: 'On click',
              options: [
                { label: 'Open project modal', value: 'modal' },
                { label: 'Open link', value: 'link' },
              ],
              admin: { width: '100%' },
            },
            {
              name: 'modalContentType',
              type: 'select',
              defaultValue: 'image',
              label: 'Modal media',
              options: [
                { label: 'Image', value: 'image' },
                { label: 'Video', value: 'video' },
              ],
              admin: {
                hidden: true,
              },
            },
          ],
        },
        {
          name: 'modalImage',
          type: 'upload',
          label: 'Large modal image',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image' } },
          admin: {
            condition: (_, siblingData) => siblingData?.interactionType !== 'link',
            description: 'Optional. Falls back to the tile preview image.',
          },
        },
        {
          name: 'modalVideo',
          type: 'upload',
          label: 'Modal video',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'video' } },
          admin: {
            condition: (_, siblingData) => siblingData?.interactionType !== 'link',
            description: 'Optional. When set, the modal plays this video instead of the image.',
          },
        },
        ...linkFields,
      ],
    },
  ],
}

export const TextImageBlock: Block = {
  slug: 'textImage',
  interfaceName: 'TextImageBlock',
  labels: {
    singular: 'Text with image',
    plural: 'Text with image',
  },
  fields: [
    enabledField,
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea', required: true },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
    },
    {
      name: 'imageSide',
      type: 'radio',
      defaultValue: 'right',
      required: true,
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
      admin: { layout: 'horizontal' },
    },
    ...linkFields,
  ],
}

export const homepageBlocks = [
  PresentationHeaderBlock,
  IntroBlock,
  ExpertiseBlock,
  ProjectsBlock,
  TextImageBlock,
]
