import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { DisciplineWheel } from '@/components/wheel/DisciplineWheel'
import { defaultWheelItems, getWheelLink, WHEEL_HOMEPAGE_PATH } from '@/lib/wheel'

export const metadata: Metadata = { title: 'TVE Group Wiel – Rad' }

export default async function WheelPage() {
  await connection()
  const payload = await getPayload({ config })
  const wheel = await payload.findGlobal({ slug: 'rad', depth: 0, overrideAccess: true })
  const items = (wheel.id ? (wheel.items ?? []) : defaultWheelItems).flatMap((item) => {
    const label = item.label?.trim()
    if (!label) return []

    const href =
      item.destination === 'homepage'
        ? WHEEL_HOMEPAGE_PATH
        : item.destination === 'link'
          ? getWheelLink(item.url)
          : undefined
    return [{ label, href }]
  })

  return <DisciplineWheel items={items} />
}
