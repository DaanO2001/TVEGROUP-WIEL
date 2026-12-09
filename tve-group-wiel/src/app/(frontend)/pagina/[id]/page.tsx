import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { getPayload } from 'payload'
import { cache } from 'react'

import config from '@payload-config'
import { pageLayoutField } from '@/blocks/homepage'
import { HomepageRenderer } from '@/components/homepage/HomepageRenderer'
import { PreviewContentRefresh } from '@/components/homepage/PreviewContentRefresh'
import type { HomepageData } from '@/components/homepage/types'
import { testPageKey } from '@/lib/layout-examples'

const blockLabels = Object.fromEntries(
  pageLayoutField.blocks.flatMap((block) =>
    typeof block !== 'string' && typeof block.labels?.singular === 'string'
      ? [[block.slug, block.labels.singular]]
      : [],
  ),
)

const findPage = cache(async (id: string) => {
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2_147_483_647) return null
  const payload = await getPayload({ config })
  return payload.findByID({
    collection: 'pages',
    id: Number(id),
    depth: 2,
    draft: false,
    overrideAccess: false,
    disableErrors: true,
  })
})

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await findPage((await params).id)
  return { title: page?.title || undefined }
}

export default async function CmsPage({ params }: Props) {
  await connection()
  const page = await findPage((await params).id)
  if (!page) notFound()
  const payload = await getPayload({ config })
  const { logo } = await payload.findGlobal({
    slug: 'rad',
    depth: 1,
    overrideAccess: true,
    select: { logo: true },
  })

  return (
    <>
      <HomepageRenderer
        backToWheel
        blockLabels={page.legacyKey === testPageKey ? blockLabels : undefined}
        homepage={page as HomepageData}
        logo={typeof logo === 'object' ? logo : null}
      />
      <PreviewContentRefresh />
    </>
  )
}
