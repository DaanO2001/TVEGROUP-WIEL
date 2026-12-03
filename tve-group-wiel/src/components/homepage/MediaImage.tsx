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
  priority = false,
  sizes,
  style,
}: {
  media?: CMSMedia | string | number | null
  className?: string
  fill?: boolean
  priority?: boolean
  sizes?: string
  style?: CSSProperties
}) {
  if (!isMedia(media) || !media.url) return null

  if (fill) {
    return (
      <Image
        alt={media.alt ?? ''}
        className={className}
        fill
        priority={priority}
        sizes={sizes}
        src={media.url}
        style={style}
      />
    )
  }

  return (
    <Image
      alt={media.alt ?? ''}
      className={className}
      height={media.height ?? 900}
      priority={priority}
      src={media.url}
      style={style}
      width={media.width ?? 1600}
    />
  )
}
