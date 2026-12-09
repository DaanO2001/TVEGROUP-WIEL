import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { DisciplineWheel } from '@/components/wheel/DisciplineWheel'
import { getMediaImageSource } from '@/lib/media-image'
import { defaultWheelItems, getWheelLink, wheelRotationSpeed } from '@/lib/wheel'
import type { Rad } from '@/payload-types'

export const metadata: Metadata = { title: 'TVE Group Wiel – Rad' }

export default async function WheelPage() {
  await connection()
  const payload = await getPayload({ config })
  const wheel = await payload.findGlobal({ slug: 'rad', depth: 1, overrideAccess: true })
  const configured: NonNullable<Rad['items']> = wheel.id ? (wheel.items ?? []) : defaultWheelItems
  const entries = configured.map(({ page, ...item }) => ({
    ...item,
    pageID: typeof page === 'number' ? page : page?.id,
  }))
  const pageIDs = entries.flatMap(({ destination, pageID }) =>
    destination === 'page' && pageID !== undefined ? [pageID] : [],
  )
  const publishedIDs = new Set(
    pageIDs.length
      ? (
          await payload.find({
            collection: 'pages',
            depth: 0,
            draft: false,
            overrideAccess: false,
            pagination: false,
            select: { title: true },
            where: { id: { in: pageIDs } },
          })
        ).docs.map((page) => page.id)
      : [],
  )

  const items = entries.flatMap((item) => {
    const label = item.label?.trim()
    if (!label) return []

    const href =
      item.destination === 'link'
        ? getWheelLink(item.url)
        : item.destination === 'page' && item.pageID !== undefined && publishedIDs.has(item.pageID)
          ? `/pagina/${item.pageID}`
          : undefined
    return [{ label, href }]
  })

  const backgroundUrl = getMediaImageSource(
    typeof wheel.background === 'object' ? wheel.background : null,
  )
  const logo = typeof wheel.logo === 'object' ? wheel.logo : null
  const logoUrl = getMediaImageSource(logo)

  return (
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
  )
}
