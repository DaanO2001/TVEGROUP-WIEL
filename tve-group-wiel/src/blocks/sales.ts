import type { Block, CheckboxField, Field, SelectField, TextField, UploadField } from 'payload'

import { COMPANY_COLOR_OPTIONS } from '@/lib/company-colors'
import {
  compositionNames,
  editorialKeys,
  editorialLayouts,
  imageRatios,
  layerKeys,
} from '@/lib/sales-layouts'

import { blockComponents, blockVisibility, cardAdmin, folded, linkSettings } from './shared'

const editor = '@/components/admin/SalesFields#'
const presentation = 'Presentatie & introductie'
const visual = 'Interactief & visueel'
const results = 'Informatie & resultaten'

const text = (name: string, label: string): TextField => ({ name, label, type: 'text' })
const copy = (label = 'Tekst'): Field => ({ name: 'body', label, type: 'textarea' })
const eyebrow = text('eyebrow', 'Boventitel')
const heading = text('heading', 'Titel')
const title = text('title', 'Titel')
const description: Field = { name: 'description', label: 'Beschrijving', type: 'textarea' }
const media = (name = 'image', label = 'Afbeelding', kind = 'image'): UploadField => ({
  name,
  label,
  type: 'upload',
  relationTo: 'media',
  filterOptions: { mimeType: { contains: kind } },
})

const appearance = (fields: Field[]) => folded('Weergave aanpassen', fields)
const flag = (name: string, label: string, defaultValue = true): CheckboxField => ({
  name,
  label,
  type: 'checkbox',
  defaultValue,
})
const number = (
  name: string,
  label: string,
  min: number,
  max: number,
  defaultValue?: number,
  step = 1,
): Field => ({
  name,
  label,
  type: 'number',
  min,
  max,
  defaultValue,
  admin: { step },
})
const hiddenNumber = (name: string, min: number, max: number, defaultValue?: number): Field => ({
  name,
  type: 'number',
  min,
  max,
  defaultValue,
  admin: { hidden: true },
})
const select = (
  name: string,
  label: string,
  defaultValue: string,
  options: SelectField['options'],
): SelectField => ({
  name,
  label,
  type: 'select',
  defaultValue,
  options,
})
const aspect = (initial = '16:9') => select('ratio', 'Beeldverhouding', initial, [...imageRatios])
const accent = (): Field => ({
  type: 'row',
  fields: [
    {
      name: 'accentColor',
      type: 'text',
      defaultValue: '#EA6611',
      admin: { hidden: true },
      validate: (value: unknown) =>
        value == null ||
        value === '' ||
        (typeof value === 'string' && /^#[0-9A-F]{6}$/i.test(value))
          ? true
          : 'Kies een geldige kleurcode van zes tekens.',
    },
    {
      ...select('accentColorPreset', 'Accentkleur', 'custom', [
        ...COMPANY_COLOR_OPTIONS,
        { label: 'Aangepaste kleur', value: 'custom' },
      ]),
      dbName: 'accent',
      admin: { components: { Field: '@/components/admin/BrandColorField#BrandColorPresetField' } },
    },
  ],
})
const icon = select('icon', 'Icoon', 'plus', [
  { label: 'Plus', value: 'plus' },
  { label: 'Informatie', value: 'info' },
  { label: 'Ster', value: 'star' },
  { label: 'Pijl', value: 'arrow' },
])
const focus = (imageName = 'image', label = 'Focuspunt'): Field => ({
  name: 'focus',
  label,
  type: 'text',
  defaultValue: '50% 50%',
  validate: (value: unknown) =>
    !value || (typeof value === 'string' && /^\d{1,3}(\.\d+)?% \d{1,3}(\.\d+)?%$/.test(value))
      ? true
      : 'Kies een geldig focuspunt.',
  admin: { components: { Field: { path: editor + 'FocusField', clientProps: { imageName } } } },
})
const list = (singular: string, plural: string, fields: Field[], component?: string): Field => ({
  name: 'items',
  label: plural,
  type: 'array',
  labels: { singular, plural },
  fields,
  admin: {
    ...cardAdmin,
    initCollapsed: false,
    components: { ...cardAdmin.components, ...(component ? { Field: editor + component } : {}) },
  },
})
const ui = (name: string, component: string): Field => ({
  name,
  type: 'ui',
  admin: { components: { Field: editor + component } },
})
const alignment = (name: string): Field => ({
  name,
  type: 'group',
  admin: { hidden: true },
  fields: [
    hiddenNumber('x', -50, 50, 0),
    hiddenNumber('y', -50, 50, 0),
    hiddenNumber('zoom', 1, 3, 1),
  ],
})

function block(
  slug: string,
  name: string,
  group: string,
  description: string,
  fields: Field[],
): Block {
  return {
    slug,
    dbName: slug === 'interactiveTimeline' ? 'timeline' : undefined,
    interfaceName: `Sales${slug.charAt(0).toUpperCase()}${slug.slice(1)}`,
    labels: { singular: name, plural: name },
    admin: {
      group,
      components: blockComponents,
      images: {
        thumbnail: { url: `/admin-previews/${slug}.webp`, alt: description },
      },
    },
    fields: [...fields, blockVisibility],
  }
}

export const salesBlocks = [
  block('splitScreen', 'Split screen', presentation, 'Groot projectbeeld naast titel en tekst', [
    eyebrow,
    heading,
    text('subtitle', 'Subtitel'),
    copy(),
    media(),
    linkSettings,
    appearance([
      select('imageSide', 'Afbeelding', 'left', [
        { label: 'Links', value: 'left' },
        { label: 'Rechts', value: 'right' },
      ]),
      select(
        'balance',
        'Verhouding beeld / tekst',
        '55',
        ['50', '55', '60'].map((value) => ({ value, label: `${value}/${100 - Number(value)}` })),
      ),
      select('fit', 'Schaal', 'cover', [
        { label: 'Beeldvullend', value: 'cover' },
        { label: 'Volledige afbeelding', value: 'contain' },
      ]),
      focus(),
      accent(),
    ]),
  ]),
  block(
    'fullscreenHero',
    'Fullscreen hero',
    presentation,
    'Beeldvullende introductie met een titel over foto of video',
    [
      eyebrow,
      heading,
      copy('Introductie'),
      media(),
      media('video', 'Achtergrondvideo', 'video'),
      media('poster', 'Posterafbeelding'),
      linkSettings,
      appearance([
        select('horizontal', 'Horizontale positie tekst', 'left', [
          { label: 'Links', value: 'left' },
          { label: 'Midden', value: 'center' },
          { label: 'Rechts', value: 'right' },
        ]),
        select('vertical', 'Verticale positie tekst', 'end', [
          { label: 'Boven', value: 'start' },
          { label: 'Midden', value: 'center' },
          { label: 'Onder', value: 'end' },
        ]),
        number('overlay', 'Sterkte van de overlay (%)', 20, 95, 70),
        focus(),
        flag('animate', 'Entree-animatie'),
      ]),
    ],
  ),
  block(
    'editorialGrid',
    'Editorial grid',
    presentation,
    'Magazine-opmaak met grote en kleine beelden',
    [
      eyebrow,
      heading,
      copy('Introductie'),
      linkSettings,
      {
        ...select('variant', 'Indeling', 'feature', [...editorialLayouts]),
        admin: { components: { Field: editor + 'LayoutChoiceField' } },
      },
      ui('slotNotice', 'EditorialNotice'),
      ...editorialKeys.map((name, index): Field => ({
        name,
        type: 'group',
        label: index === 0 ? 'Hoofdafbeelding' : `Detailafbeelding ${index}`,
        admin: {
          condition: (_, sibling) =>
            index < (editorialLayouts.find(({ value }) => value === sibling?.variant)?.slots ?? 3),
        },
        fields: [media(), appearance([focus()])],
      })),
    ],
  ),
  block(
    'layeredCase',
    'Gelaagde projectcase',
    presentation,
    'Overlappende projectbeelden in een vooraf ontworpen compositie',
    [
      { ...heading, label: 'Projecttitel' },
      copy('Korte beschrijving'),
      linkSettings,
      {
        ...select('composition', 'Compositie', 'devices', [...compositionNames]),
        admin: { components: { Field: editor + 'LayoutChoiceField' } },
      },
      ...layerKeys.map((name, index): Field => ({
        name,
        type: 'group',
        label: index === 0 ? 'Hoofdbeeld' : `Beeldlaag ${index + 1}`,
        fields: [
          {
            ...media(),
            admin: {
              components: { Field: { path: editor + 'LayerMediaField', clientProps: { index } } },
            },
          },
          appearance([focus()]),
          ...[
            hiddenNumber('x', 0, 100),
            hiddenNumber('y', 0, 100),
            hiddenNumber('width', 12, 95),
            hiddenNumber('rotation', -18, 18),
            hiddenNumber('order', 0, 20),
          ],
        ],
      })),
      ui('compositionEditor', 'CompositionEditor'),
    ],
  ),
  block(
    'imageCarousel',
    'Beeldcarrousel',
    visual,
    'Swipebare rij projectkaarten met titel en link',
    [
      eyebrow,
      heading,
      copy('Introductie'),
      list('Kaart', 'Kaarten', [
        title,
        description,
        media(),
        linkSettings,
        appearance([focus(), accent()]),
      ]),
      appearance([
        number('visibleCount', 'Zichtbare kaarten in landscape', 1, 4, 3),
        aspect('4:3'),
        select('spacing', 'Tussenruimte', 'normal', [
          { label: 'Compact', value: 'compact' },
          { label: 'Normaal', value: 'normal' },
          { label: 'Ruim', value: 'wide' },
        ]),
        { ...flag('arrows', 'Pijlen tonen'), admin: { hidden: true } },
        { ...flag('indicators', 'Positie-indicator tonen'), admin: { hidden: true } },
      ]),
    ],
  ),
  block(
    'beforeAfter',
    'Voor & na slider',
    visual,
    'Vergelijk twee beelden door een lijn te verschuiven',
    [
      heading,
      copy('Omschrijving'),
      media('before', 'Voor-afbeelding'),
      media('after', 'Na-afbeelding'),
      { ...text('beforeLabel', 'Label links'), defaultValue: 'Voor' },
      { ...text('afterLabel', 'Label rechts'), defaultValue: 'Na' },
      appearance([
        number('start', 'Beginpositie (%)', 0, 100, 50),
        flag('showLabels', 'Labels tonen'),
        aspect(),
        accent(),
      ]),
      alignment('beforeAlignment'),
      alignment('afterAlignment'),
      ui('alignmentEditor', 'AlignmentEditor'),
    ],
  ),
  block(
    'hotspotImage',
    'Interactieve hotspots',
    visual,
    'Aanraakpunten op een projectfoto openen details',
    [
      heading,
      copy('Introductie'),
      media('image', 'Hoofdafbeelding'),
      list(
        'Hotspot',
        'Hotspots',
        [
          text('title', 'Interne naam'),
          text('displayTitle', 'Zichtbare titel'),
          description,
          media('image', 'Detailafbeelding'),
          linkSettings,
          appearance([accent(), icon]),
          flag('visible', 'Zichtbaar'),
          hiddenNumber('x', 0, 100, 50),
          hiddenNumber('y', 0, 100, 50),
        ],
        'HotspotField',
      ),
    ],
  ),
  block(
    'imageGallery',
    'Beeldgalerij',
    visual,
    'Swipebare fotogalerij met extra rijen en schermvullende lightbox',
    [
      heading,
      copy('Introductie'),
      {
        name: 'images',
        label: 'Afbeeldingen in één keer kiezen',
        type: 'upload',
        relationTo: 'media',
        hasMany: true,
        filterOptions: { mimeType: { contains: 'image' } },
        admin: {
          description:
            'Kies meerdere beelden. Gebruik Beelden bewerken om per beeld een titel of focuspunt in te stellen.',
        },
      },
      list(
        'Beeld',
        'Beelden bewerken',
        [
          media(),
          title,
          description,
          text('alt', 'Alternatieve tekst'),
          {
            ...select('size', 'Beeldformaat', 'medium', ['small', 'medium', 'large']),
            admin: { hidden: true },
          },
          appearance([focus()]),
        ],
        'GalleryImagesField',
      ),
      appearance([flag('showTitles', 'Titels tonen')]),
    ],
  ),
  block(
    'interactiveTimeline',
    'Interactieve tijdlijn',
    results,
    'Selecteer stappen om fase, beeld en uitleg te tonen',
    [
      heading,
      copy('Introductie'),
      list('Stap', 'Stappen', [title, description, media(), appearance([icon, accent(), focus()])]),
      appearance([
        select('orientation', 'Richting', 'horizontal', [
          { label: 'Horizontaal', value: 'horizontal' },
          { label: 'Verticaal', value: 'vertical' },
        ]),
        number('initialStep', 'Standaard actieve stap', 1, 99, 1),
        select('markers', 'Stapaanduiding', 'numbers', [
          { label: 'Nummers', value: 'numbers' },
          { label: 'Iconen', value: 'icons' },
        ]),
        flag('animate', 'Wisselanimatie'),
      ]),
    ],
  ),
  block(
    'impactStats',
    'Impact in cijfers',
    results,
    'Grote resultaatcijfers met optionele projectbeelden',
    [
      eyebrow,
      heading,
      copy('Introductie'),
      list('Statistiek', 'Statistieken', [
        { name: 'amount', type: 'number', label: 'Getal' },
        text('prefix', 'Voorvoegsel'),
        text('suffix', 'Achtervoegsel'),
        title,
        description,
        media(),
        appearance([focus(), accent()]),
      ]),
      appearance([
        number('columns', 'Aantal kolommen', 2, 4, 3),
        select('background', 'Achtergrondstijl', 'blue', [
          { label: 'Zachtblauwe tegels', value: 'blue' },
          { label: 'Donkerblauwe strook', value: 'dark' },
        ]),
        flag('countUp', 'Oplopende cijfers', false),
        flag('showImages', 'Afbeeldingen tonen'),
      ]),
    ],
  ),
]
