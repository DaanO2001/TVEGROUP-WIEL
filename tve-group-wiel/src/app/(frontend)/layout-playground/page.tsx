import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { HomepageRenderer } from '@/components/homepage/HomepageRenderer'
import type { HomepageBlock } from '@/components/homepage/types'
import { getSalesExamples } from '@/lib/layout-examples'
import type { Media } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Layout Playground',
  robots: { index: false, follow: false },
}

const localMedia = [
  { url: '/rad/achtergrond.jpg', width: 1920, height: 1080, alt: 'Achtergrond uit het TVE Rad' },
  { url: '/rad/logo.png', width: 517, height: 209, alt: 'TVE Group-beeldmerk' },
  {
    url: '/admin-previews/magazine.svg',
    width: 160,
    height: 94,
    alt: 'Voorbeeld van een magazine-indeling',
  },
  {
    url: '/admin-previews/devices.svg',
    width: 160,
    height: 94,
    alt: 'Schematische laptop- en tabletcompositie',
  },
].map((image, index): Media => ({
  ...image,
  id: -index - 1,
  createdAt: '2026-12-09',
  updatedAt: '2026-12-09',
}))

export default async function LayoutPlayground({
  searchParams,
}: {
  searchParams: Promise<{ blok?: string }>
}) {
  await connection()
  if (
    process.env.VERCEL_ENV === 'production' ||
    (process.env.NODE_ENV === 'production' && process.env.TVE_LAYOUT_PLAYGROUND !== '1')
  )
    notFound()

  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'media',
    depth: 0,
    limit: 6,
    overrideAccess: false,
    where: { mimeType: { like: 'image/%' } },
  })
  const sample = [...docs.filter(({ url }) => url), ...localMedia]
  const blocks = getSalesExamples(sample, '#layout-playground')
  const { blok } = await searchParams
  const layout: HomepageBlock[] = blocks
    .filter(({ block }) => !blok || block.blockType === blok)
    .map(({ block }) => ({ ...block, id: block.blockType }))

  return (
    <>
      <nav id="layout-playground" className="sales-playground" aria-label="Layout Playground">
        <h1>Layout Playground</h1>
        <p>Lokale voorbeelden met fictieve projectteksten en resultaten.</p>
        <a aria-current={!blok ? 'page' : undefined} href="/layout-playground">
          Alle blokken
        </a>
        {blocks.map(({ label, block }) => (
          <a
            key={block.blockType}
            aria-current={blok === block.blockType ? 'page' : undefined}
            href={`/layout-playground?blok=${block.blockType}`}
          >
            {label}
          </a>
        ))}
      </nav>
      <HomepageRenderer homepage={{ layout }} />
    </>
  )
}
