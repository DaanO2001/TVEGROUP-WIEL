import { notFound, redirect } from 'next/navigation'
import { connection } from 'next/server'
import { getPayload } from 'payload'

import config from '@payload-config'
import { LEGACY_HOMEPAGE_KEY } from '@/lib/wheel'

export default async function WheelHomepage() {
  await connection()
  const payload = await getPayload({ config })
  const {
    docs: [page],
  } = await payload.find({
    collection: 'pages',
    depth: 0,
    limit: 1,
    overrideAccess: false,
    select: { title: true },
    where: { legacyKey: { equals: LEGACY_HOMEPAGE_KEY } },
  })
  if (!page) notFound()

  redirect(`/pagina/${page.id}`)
}
