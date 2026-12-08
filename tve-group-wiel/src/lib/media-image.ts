export const MAX_WEB_IMAGE_DIMENSION = 2560

export function getMediaImageSource(
  media?: {
    url?: string | null
    width?: number | null
    height?: number | null
    updatedAt?: string | null
  } | null,
) {
  const src = media?.url
  if (!src || !src.startsWith('/api/media/file/')) return src ?? undefined

  const url = new URL(src, 'http://payload.local')
  if (media.updatedAt) url.searchParams.set('v', media.updatedAt)

  // Vercel's image optimizer accepts sources up to 8192px per side.
  if (Math.max(media.width ?? 0, media.height ?? 0) > 8192) {
    url.searchParams.set('width', String(MAX_WEB_IMAGE_DIMENSION))
    url.searchParams.set('height', String(MAX_WEB_IMAGE_DIMENSION))
  }

  return url.pathname + url.search
}
