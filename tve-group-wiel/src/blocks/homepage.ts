import type { Block, Field } from 'payload'

import { COMPANY_COLOR_OPTIONS } from '@/lib/company-colors'

const enabledField: Field = {
  name: 'enabled',
  type: 'checkbox',
  defaultValue: true,
  label: 'Toon dit blok',
}

const linkFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'linkLabel',
        type: 'text',
        label: 'Linktekst',
        admin: { width: '50%' },
      },
      {
        name: 'linkURL',
        type: 'text',
        label: 'Link-URL',
        admin: {
          description: 'Gebruik een intern pad, zoals /contact, of een volledige externe URL.',
          width: '50%',
        },
      },
    ],
  },
  {
    name: 'openInNewTab',
    type: 'checkbox',
    defaultValue: false,
    label: 'Open link in een nieuw tabblad',
  },
]

export const PresentationHeaderBlock: Block = {
  slug: 'presentationHeader',
  interfaceName: 'PresentationHeaderBlock',
  labels: {
    singular: 'Presentatiekop',
    plural: 'Presentatiekoppen',
  },
  fields: [
    enabledField,
    {
      type: 'row',
      fields: [
        {
          name: 'backLabel',
          type: 'text',
          label: 'Teruglinktekst',
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'backURL',
          type: 'text',
          label: 'Teruglink-URL',
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'logo',
      type: 'upload',
      label: 'Logo',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
    },
    { name: 'descriptor', type: 'text', label: 'Ondertitel', required: true },
  ],
}

export const IntroBlock: Block = {
  slug: 'intro',
  interfaceName: 'IntroBlock',
  labels: {
    singular: 'Introductieblok',
    plural: 'Introductieblokken',
  },
  fields: [
    enabledField,
    {
      type: 'row',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Boventitel',
          required: true,
          admin: { width: '35%' },
        },
        {
          name: 'heading',
          type: 'text',
          label: 'Koptekst',
          required: true,
          admin: { width: '65%' },
        },
      ],
    },
    { name: 'body', type: 'textarea', label: 'Tekst', required: true },
    {
      name: 'image',
      type: 'upload',
      label: 'Afbeelding',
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
  labels: {
    singular: 'Expertiseblok',
    plural: 'Expertiseblokken',
  },
  fields: [
    enabledField,
    {
      type: 'row',
      fields: [
        {
          name: 'heading',
          type: 'text',
          label: 'Koptekst',
          required: true,
          admin: { width: '65%' },
        },
        {
          name: 'initiallyActive',
          type: 'number',
          defaultValue: 1,
          min: 0,
          label: 'Kaart die standaard actief is (begint bij 0)',
          admin: { width: '35%' },
        },
      ],
    },
    { name: 'hint', type: 'text', label: 'Hulptekst' },
    {
      name: 'items',
      type: 'array',
      label: 'Kaarten',
      required: true,
      minRows: 1,
      labels: { singular: 'Expertisekaart', plural: 'Expertisekaarten' },
      admin: { initCollapsed: true },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Titel',
              required: true,
              admin: { width: '50%' },
            },
            {
              name: 'compactTitle',
              type: 'text',
              label: 'Korte titel',
              required: true,
              admin: { width: '50%' },
            },
          ],
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Beschrijving',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Afbeelding',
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
              label: 'Aangepaste kleur',
              validate: (value: unknown) =>
                typeof value === 'string' && /^#[0-9A-F]{6}$/i.test(value)
                  ? true
                  : 'Kies een geldige kleurcode van zes tekens.',
              admin: {
                hidden: true,
              },
            },
            {
              name: 'accentColorPreset',
              type: 'select',
              label: 'Bedrijfskleur',
              defaultValue: 'custom',
              options: [
                ...COMPANY_COLOR_OPTIONS.map(({ label, value }) => ({ label, value })),
                { label: 'Aangepaste kleur', value: 'custom' },
              ],
              admin: {
                components: {
                  Field: '@/components/admin/BrandColorField#BrandColorPresetField',
                },
                description: 'Kies een bedrijfskleur of stel hieronder een aangepaste kleur in.',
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
                description: 'Bepaalt welk deel van de afbeelding zichtbaar blijft bij het bijsnijden.',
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
  labels: {
    singular: 'Projectenblok',
    plural: 'Projectenblokken',
  },
  fields: [
    enabledField,
    { name: 'heading', type: 'text', label: 'Koptekst', required: true },
    {
      name: 'items',
      type: 'array',
      label: 'Projecten',
      required: true,
      minRows: 1,
      labels: { singular: 'Projectkaart', plural: 'Projectkaarten' },
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', type: 'text', label: 'Titel', required: true },
        {
          name: 'image',
          type: 'upload',
          label: 'Voorbeeldafbeelding van tegel',
          relationTo: 'media',
          required: true,
          filterOptions: { mimeType: { contains: 'image' } },
        },
        {
          name: 'visualStyle',
          type: 'select',
          label: 'Weergavestijl',
          defaultValue: 'cover',
          required: true,
          options: [
            { label: 'Volledige afbeelding', value: 'cover' },
            { label: 'Apparaat op groene achtergrond', value: 'deviceGreen' },
            { label: 'Apparaat op gouden achtergrond', value: 'deviceGold' },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'interactionType',
              type: 'select',
              defaultValue: 'modal',
              label: 'Bij klikken',
              options: [
                { label: 'Open projectvenster', value: 'modal' },
                { label: 'Open externe link', value: 'link' },
              ],
              admin: { width: '100%' },
            },
            {
              name: 'modalContentType',
              type: 'select',
              defaultValue: 'image',
              label: 'Media in venster',
              options: [
                { label: 'Afbeelding', value: 'image' },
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
          label: 'Grote afbeelding in venster',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image' } },
          admin: {
            condition: (_, siblingData) => siblingData?.interactionType !== 'link',
            description: 'Optioneel. Als dit veld leeg is, wordt de voorbeeldafbeelding gebruikt.',
          },
        },
        {
          name: 'modalVideo',
          type: 'upload',
          label: 'Video in venster',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'video' } },
          admin: {
            condition: (_, siblingData) => siblingData?.interactionType !== 'link',
            description: 'Optioneel. Deze video wordt in plaats van de afbeelding getoond.',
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
    singular: 'Tekst met afbeelding',
    plural: 'Tekst met afbeelding',
  },
  fields: [
    enabledField,
    { name: 'eyebrow', type: 'text', label: 'Boventitel' },
    { name: 'heading', type: 'text', label: 'Koptekst', required: true },
    { name: 'body', type: 'textarea', label: 'Tekst', required: true },
    {
      name: 'image',
      type: 'upload',
      label: 'Afbeelding',
      relationTo: 'media',
      required: true,
      filterOptions: { mimeType: { contains: 'image' } },
    },
    {
      name: 'imageSide',
      type: 'radio',
      label: 'Afbeeldingspositie',
      defaultValue: 'right',
      required: true,
      options: [
        { label: 'Links', value: 'left' },
        { label: 'Rechts', value: 'right' },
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
