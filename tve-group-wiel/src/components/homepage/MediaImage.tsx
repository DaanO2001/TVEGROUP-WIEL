import Image from 'next/image'
import type { CSSProperties } from 'react'

import type { CMSMedia } from './types'

export function isMedia(media: CMSMedia | string | number | null | undefined): media is CMSMedia {
  return typeof media === 'object' && media !== null && Boolean(media.url)
}

export function MediaImage({
  media,
  className,
  fill = false,
  loading,
  preload = false,
  sizes,
  style,
}: {
  media?: CMSMedia | string | number | null
  className?: string
  fill?: boolean
  loading?: 'eager' | 'lazy'
  preload?: boolean
  sizes?: string
  style?: CSSProperties
}) {
  if (!isMedia(media) || !media.url) return null

  const src =
    media.updatedAt && media.url.startsWith('/api/media/file/')
      ? `${media.url}${media.url.includes('?') ? '&' : '?'}v=${encodeURIComponent(media.updatedAt)}`
      : media.url
  const imageProps = { alt: media.alt ?? '', className, loading, preload, sizes, src, style }

  if (fill) {
    return <Image {...imageProps} fill />
  }

  return (
    <Image
      {...imageProps}
      height={media.height ?? 900}
      width={media.width ?? 1600}
    />
  )
}
