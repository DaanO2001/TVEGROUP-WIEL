import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { DisciplineWheel } from '@/components/wheel/DisciplineWheel'
import { defaultWheelItems, getWheelLink, WHEEL_HOMEPAGE_PATH } from '@/lib/wheel'
import type { Rad } from '@/payload-types'

export const metadata: Metadata = { title: 'TVE Group Wiel – Rad' }

export default async function WheelPage() {
  await connection()
  const payload = await getPayload({ config })
  const wheel = await payload.findGlobal({ slug: 'rad', depth: 0, overrideAccess: true })
  const configured: NonNullable<Rad['items']> = wheel.id ? (wheel.items ?? []) : defaultWheelItems
  const pageIDs = configured.flatMap((item) =>
    item.destination === 'page' && typeof item.page === 'number' ? [item.page] : [],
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

  const items = configured.flatMap((item) => {
    const label = item.label?.trim()
    if (!label) return []

    const href =
      item.destination === 'homepage'
        ? WHEEL_HOMEPAGE_PATH
        : item.destination === 'link'
          ? getWheelLink(item.url)
          : item.destination === 'page' &&
              typeof item.page === 'number' &&
              publishedIDs.has(item.page)
            ? `/pagina/${item.page}`
            : undefined
    return [{ label, href }]
  })

  return <DisciplineWheel items={items} />
}
