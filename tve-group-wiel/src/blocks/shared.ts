import type { CollapsibleField, Field } from 'payload'

export function folded(label: string, fields: Field[]): CollapsibleField {
  return {
    type: 'collapsible',
    label,
    admin: { initCollapsed: true, className: 'page-editor-secondary' },
    fields,
  }
}

export const blockVisibility: Field = {
  name: 'enabled',
  type: 'checkbox',
  defaultValue: true,
  label: 'Zichtbaar',
  admin: { hidden: true },
}

export const linkSettings = folded('Knop of link', [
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

export const blockComponents = { Label: '@/components/admin/PageBlockLabel#PageBlockLabel' }
export const cardAdmin = {
  initCollapsed: true,
  components: { RowLabel: '@/components/admin/CardTitleLabel#CardTitleLabel' },
}
