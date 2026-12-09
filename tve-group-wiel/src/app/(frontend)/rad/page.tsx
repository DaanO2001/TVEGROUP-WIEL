import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { OfflinePresentation } from '@/components/sales/OfflinePresentation'
import { DisciplineWheel } from '@/components/wheel/DisciplineWheel'
import { getMediaImageSource } from '@/lib/media-image'
import {
  defaultWheelItems,
  getWheelLink,
  getWheelPageTarget,
  LEGACY_HOMEPAGE_KEY,
  wheelRotationSpeed,
} from '@/lib/wheel'
import type { Rad } from '@/payload-types'

export const metadata: Metadata = { title: 'TVE Group Wiel – Rad' }

export default async function WheelPage() {
  await connection()
  const payload = await getPayload({ config })
  const wheel = await payload.findGlobal({ slug: 'rad', depth: 1, overrideAccess: true })
  const configured: NonNullable<Rad['items']> = wheel.id ? (wheel.items ?? []) : defaultWheelItems
  const { docs: visiblePages } = await payload.find({
    collection: 'pages',
    depth: 0,
    draft: false,
    overrideAccess: false,
    pagination: false,
    select: { title: true, legacyKey: true },
    sort: 'id',
    where: { addToWheel: { equals: true } },
  })
  const visibleIDs = new Set(visiblePages.map(({ id }) => id))
  const legacyPageID = visiblePages.find(({ legacyKey }) => legacyKey === LEGACY_HOMEPAGE_KEY)?.id
  const linkedIDs = new Set<number>()

  const items = configured.flatMap((item) => {
    const label = item.label?.trim()
    if (!label) return []

    const url = item.destination === 'link' ? getWheelLink(item.url) : undefined
    const target = url ? getWheelPageTarget(url) : undefined
    const relatedPageID = typeof item.page === 'number' ? item.page : item.page?.id
    const isPage = item.destination === 'page' && relatedPageID != null
    const pageID = isPage ? relatedPageID : target === LEGACY_HOMEPAGE_KEY ? legacyPageID : target
    if (isPage || target !== undefined) {
      if (pageID === undefined || !visibleIDs.has(pageID)) return []
      linkedIDs.add(pageID)
    }

    return [
      {
        label,
        href: isPage ? `/pagina/${pageID}` : url,
      },
    ]
  })
  for (const { id, title } of visiblePages) {
    if (!linkedIDs.has(id))
      items.push({ label: title?.trim() || 'Naamloze pagina', href: `/pagina/${id}` })
  }

  const backgroundUrl = getMediaImageSource(
    typeof wheel.background === 'object' ? wheel.background : null,
  )
  const logo = typeof wheel.logo === 'object' ? wheel.logo : null
  const logoUrl = getMediaImageSource(logo)

  return (
    <>
      <DisciplineWheel
        items={items}
        visual={{
          backgroundColor: wheel.backgroundColor || '#233059',
          textColor: wheel.textColor || '#FFFFFF',
          mutedTextColor: wheel.mutedTextColor || '#99A1B8',
          wheelRadius: wheel.wheelRadius || 430,
          rotationSpeed: wheel.rotationSpeed ?? wheelRotationSpeed.default,
          labelSize: wheel.labelSize || 60,
          logoWidth: wheel.logoWidth || 340,
          backgroundUrl,
          logo: logoUrl ? { src: logoUrl, width: logo?.width, height: logo?.height } : undefined,
        }}
      />
      <OfflinePresentation />
    </>
  )
}
