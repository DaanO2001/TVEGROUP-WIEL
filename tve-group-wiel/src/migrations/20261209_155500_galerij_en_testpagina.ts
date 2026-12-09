import type { MigrateUpArgs } from '@payloadcms/db-postgres'

import { extraGalleryExamples, testPageKey } from '../lib/layout-examples'
import { retiredLayeredCase } from '../lib/sales-layouts'
import type { Page } from '../payload-types'

function updateExampleLayout(layout?: Page['layout']) {
  let changed = false
  const next = (layout ?? [])
    .filter((block) => {
      if (block.blockType !== retiredLayeredCase) return true
      changed = true
      return false
    })
    .map((block) => {
      if (block.blockType !== 'imageGallery' || block.heading !== 'Bekijk het werk van dichtbij')
        return block
      const items = block.items ?? []
      const exampleTitles = ['Overzicht', 'Detail', 'Merkbeeld', 'Compositie']
      if (
        items.length !== exampleTitles.length ||
        !items.every((item, index) => item.title === exampleTitles[index])
      )
        return block
      if (!items.every((item) => item.image != null)) return block
      changed = true
      return {
        ...block,
        items: [...items, ...extraGalleryExamples(items.map((item) => item.image))],
      }
    })
  return changed ? next : null
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const {
    docs: [page],
  } = await payload.find({
    collection: 'pages',
    req,
    overrideAccess: true,
    draft: false,
    depth: 0,
    limit: 1,
    where: { legacyKey: { equals: testPageKey }, _status: { equals: 'published' } },
  })
  if (!page) return

  const latest = await payload.findByID({
    collection: 'pages',
    id: page.id,
    req,
    overrideAccess: true,
    draft: true,
    depth: 0,
  })
  const publishedLayout = updateExampleLayout(page.layout)
  const draftLayout = latest._status === 'draft' ? updateExampleLayout(latest.layout) : null

  if (publishedLayout) {
    await payload.update({
      collection: 'pages',
      id: page.id,
      req,
      overrideAccess: true,
      draft: false,
      data: { layout: publishedLayout, _status: 'published' },
    })
  }
  if (latest._status === 'draft' && (publishedLayout || draftLayout)) {
    await payload.update({
      collection: 'pages',
      id: page.id,
      req,
      overrideAccess: true,
      draft: true,
      data: {
        title: latest.title,
        addToWheel: latest.addToWheel,
        layout: draftLayout ?? latest.layout,
      },
    })
  }
}

export async function down(): Promise<void> {
  // Preserve the example page and its edits.
}
