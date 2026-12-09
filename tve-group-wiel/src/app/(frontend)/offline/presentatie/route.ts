import { getPayload } from 'payload'

import config from '@payload-config'
import { LEGACY_HOMEPAGE_KEY } from '@/lib/wheel'
import { getMediaImageSource } from '@/lib/media-image'

function collectMedia(value: unknown, urls: Set<string>) {
  if (value == null || typeof value !== 'object') return
  if (Array.isArray(value)) {
    value.forEach((element) => collectMedia(element, urls))
    return
  }
  if ('enabled' in value && value.enabled === false) return
  if ('visible' in value && value.visible === false) return
  if ('url' in value && 'mimeType' in value && typeof value.url === 'string') {
    urls.add(value.url)
    if (typeof value.mimeType === 'string' && value.mimeType.startsWith('image/')) {
      const image = getMediaImageSource(value as Parameters<typeof getMediaImageSource>[0])
      if (image) urls.add(image)
    }
    return
  }
  Object.values(value).forEach((element) => collectMedia(element, urls))
}

export async function GET() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'pages',
    pagination: false,
    draft: false,
    depth: 2,
    overrideAccess: false,
    where: { _status: { equals: 'published' } },
    select: { layout: true, legacyKey: true },
  })
  const wheel = await payload.findGlobal({
    slug: 'rad',
    depth: 1,
    overrideAccess: true,
    select: { background: true, logo: true },
  })
  const media = new Set(['/rad/achtergrond.jpg', '/rad/logo.png'])
  collectMedia(wheel, media)
  docs.forEach(({ layout }) =>
    layout?.forEach((block) => {
      if (block.enabled === false) return
      // The rendered HTML already identifies immediately visible assets.
      if (block.blockType === 'projects') {
        block.items?.forEach((item) => {
          if (item.interactionType === 'modal') {
            collectMedia(item.modalImage, media)
            collectMedia(item.modalVideo, media)
          }
        })
      } else if (block.blockType === 'interactiveTimeline' || block.blockType === 'hotspotImage') {
        collectMedia(block.items, media)
      } else if (block.blockType === 'imageGallery') {
        collectMedia(block.items, media)
        collectMedia(block.images, media)
      }
    }),
  )
  const legacy = docs.find((doc) => doc.legacyKey === LEGACY_HOMEPAGE_KEY)
  return Response.json(
    {
      documents: ['/rad', ...docs.map((page) => `/pagina/${page.id}`)],
      media: [...media],
      legacyPage: legacy ? `/pagina/${legacy.id}` : null,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
