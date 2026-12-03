import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'

import config from '@payload-config'
import { HOMEPAGE_CACHE_TAG } from '@/globals/Homepage'

async function fetchHomepage() {
  const payload = await getPayload({ config })

  return payload.findGlobal({
    slug: 'homepage',
    depth: 2,
    draft: false,
    overrideAccess: false,
  })
}

const getCachedHomepage = unstable_cache(fetchHomepage, ['cms-home-v2'], {
  tags: [HOMEPAGE_CACHE_TAG],
  revalidate: 60,
})

export async function getHomepage() {
  if (process.env.NODE_ENV === 'development') {
    return fetchHomepage()
  }

  return getCachedHomepage()
}
