import type { Block, CollapsibleField, Field } from 'payload'

import { COMPANY_COLOR_OPTIONS } from '@/lib/company-colors'

function folded(label: string, fields: Field[]): CollapsibleField {
  return {
    type: 'collapsible',
    label,
    admin: { initCollapsed: true, className: 'page-editor-secondary' },
    fields,
  }
}

function blockSettings(fields: Field[] = []): CollapsibleField {
  return {
    type: 'collapsible',
    label: 'Blokinstellingen',
    admin: {
      className: 'page-block-settings-fields',
      components: { Field: '@payloadcms/ui#NullField' },
    },
    fields: [
      { name: 'enabled', type: 'checkbox', defaultValue: true, label: 'Tonen op de website' },
      ...fields,
    ],
  }
}

const linkSettings = folded('Knop of link', [
  { name: 'linkLabel', type: 'text', admin: { hidden: true } },
  {
    name: 'linkURL',
    type: 'text',
    label: 'Link-URL',
    admin: { placeholder: '/contact of https://…' },
  },
  {
    name: 'openInNewTab',
    type: 'checkbox',
    defaultValue: false,
    label: 'Open link in een nieuw tabblad',
  },
])

const blockComponents = { Label: '@/components/admin/PageBlockLabel#PageBlockLabel' }
const cardAdmin = {
  initCollapsed: true,
  components: { RowLabel: '@/components/admin/CardTitleLabel#CardTitleLabel' },
}

export const PresentationHeaderBlock: Block = {
  slug: 'presentationHeader',
  interfaceName: 'PresentationHeaderBlock',
  labels: {
    singular: 'Presentatiekop',
    plural: 'Presentatiekoppen',
  },
  admin: {
    group: 'Pagina opbouwen',
    components: blockComponents,
    images: {
      thumbnail: {
        url: '/admin-previews/presentatiekop.webp',
        alt: 'Logo links en een ondertitel rechts',
      },
    },
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      label: 'Logo',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
      admin: { hidden: true },
    },
    { name: 'descriptor', type: 'text', label: 'Ondertitel' },
    { name: 'backLabel', type: 'text', admin: { hidden: true } },
    { name: 'backURL', type: 'text', admin: { hidden: true } },
    blockSettings(),
  ],
}

export const IntroBlock: Block = {
  slug: 'intro',
  interfaceName: 'IntroBlock',
  labels: {
    singular: 'Introductieblok',
    plural: 'Introductieblokken',
  },
  admin: {
    group: 'Pagina opbouwen',
    components: blockComponents,
    images: {
      thumbnail: {
        url: '/admin-previews/introductie.webp',
        alt: 'Introductietekst links met een grote foto rechts',
      },
    },
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Boventitel',
          admin: { width: '35%' },
        },
        {
          name: 'heading',
          type: 'text',
          label: 'Koptekst',
          admin: { width: '65%' },
        },
      ],
    },
    { name: 'body', type: 'textarea', label: 'Tekst' },
    {
      name: 'image',
      type: 'upload',
      label: 'Afbeelding',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
    },
    linkSettings,
    blockSettings(),
  ],
}

export const ExpertiseBlock: Block = {
  slug: 'expertise',
  interfaceName: 'ExpertiseBlock',
  labels: {
    singular: 'Expertiseblok',
    plural: 'Expertiseblokken',
  },
  admin: {
    group: 'Werk en diensten tonen',
    components: blockComponents,
    images: {
      thumbnail: {
        url: '/admin-previews/expertise.webp',
        alt: 'Expertisekaarten naast elkaar met één uitgelichte kaart',
      },
    },
  },
  fields: [
    { name: 'heading', type: 'text', label: 'Koptekst' },
    { name: 'hint', type: 'text', admin: { hidden: true } },
    {
      name: 'items',
      type: 'array',
      label: 'Kaarten',
      labels: { singular: 'Expertisekaart', plural: 'Expertisekaarten' },
      admin: cardAdmin,
      fields: [
        { name: 'title', type: 'text', label: 'Titel' },
        { name: 'compactTitle', type: 'text', admin: { hidden: true } },
        {
          name: 'description',
          type: 'textarea',
          label: 'Beschrijving',
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Afbeelding',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image' } },
        },
        folded('Kaartweergave', [
          {
            name: 'objectPosition',
            type: 'text',
            label: 'Afbeeldingspositie',
            defaultValue: 'center',
            admin: {
              components: {
                Field: '@/components/admin/ObjectPositionField#ObjectPositionField',
              },
            },
          },
          {
            type: 'row',
            fields: [
              {
                name: 'accentColor',
                type: 'text',
                defaultValue: '#EA6611',
                label: 'Aangepaste kleur',
                validate: (value: unknown) =>
                  value == null ||
                  value === '' ||
                  (typeof value === 'string' && /^#[0-9A-F]{6}$/i.test(value))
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
            ],
          },
        ]),
        linkSettings,
      ],
    },
    blockSettings([
      {
        name: 'initiallyActive',
        type: 'number',
        defaultValue: 1,
        min: 0,
        label: 'Standaard geselecteerde kaart',
        admin: { description: 'De eerste kaart heeft nummer 0.' },
      },
    ]),
  ],
}

export const ProjectsBlock: Block = {
  slug: 'projects',
  interfaceName: 'ProjectsBlock',
  labels: {
    singular: 'Projectenblok',
    plural: 'Projectenblokken',
  },
  admin: {
    group: 'Werk en diensten tonen',
    components: blockComponents,
    images: {
      thumbnail: {
        url: '/admin-previews/projecten.webp',
        alt: 'Drie projecttegels met een voorbeeldafbeelding en titel',
      },
    },
  },
  fields: [
    { name: 'heading', type: 'text', label: 'Koptekst' },
    {
      name: 'items',
      type: 'array',
      label: 'Projecten',
      labels: { singular: 'Projectkaart', plural: 'Projectkaarten' },
      admin: cardAdmin,
      fields: [
        { name: 'title', type: 'text', label: 'Titel' },
        {
          name: 'image',
          type: 'upload',
          label: 'Voorbeeldafbeelding van tegel',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image' } },
        },
        folded('Tegelweergave', [
          {
            name: 'visualStyle',
            type: 'select',
            label: 'Weergavestijl',
            defaultValue: 'cover',
            options: [
              { label: 'Volledige afbeelding', value: 'cover' },
              { label: 'Apparaat op groene achtergrond', value: 'deviceGreen' },
              { label: 'Apparaat op gouden achtergrond', value: 'deviceGold' },
            ],
          },
        ]),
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
        linkSettings,
      ],
    },
    blockSettings(),
  ],
}

export const TextImageBlock: Block = {
  slug: 'textImage',
  interfaceName: 'TextImageBlock',
  labels: {
    singular: 'Tekst met afbeelding',
    plural: 'Tekst met afbeelding',
  },
  admin: {
    group: 'Pagina opbouwen',
    components: blockComponents,
    images: {
      thumbnail: {
        url: '/admin-previews/tekst-met-afbeelding.webp',
        alt: 'Een tekstkolom naast een afbeelding',
      },
    },
  },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Boventitel' },
    { name: 'heading', type: 'text', label: 'Koptekst' },
    { name: 'body', type: 'textarea', label: 'Tekst' },
    {
      name: 'image',
      type: 'upload',
      label: 'Afbeelding',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'image' } },
    },
    linkSettings,
    blockSettings([
      {
        name: 'imageSide',
        type: 'radio',
        label: 'Afbeelding naast de tekst',
        defaultValue: 'right',
        options: [
          { label: 'Links', value: 'left' },
          { label: 'Rechts', value: 'right' },
        ],
        admin: { layout: 'horizontal' },
      },
    ]),
  ],
}

export const homepageBlocks = [
  PresentationHeaderBlock,
  IntroBlock,
  ExpertiseBlock,
  ProjectsBlock,
  TextImageBlock,
]

export const pageLayoutField: Field = {
  name: 'layout',
  type: 'blocks',
  blocks: homepageBlocks,
  label: 'Paginablokken',
  labels: { singular: 'Blok', plural: 'Blokken' },
  admin: { initCollapsed: true, className: 'page-editor-blocks' },
}
