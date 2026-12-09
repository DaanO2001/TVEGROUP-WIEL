import type { CSSProperties } from 'react'

import { isMedia, MediaImage } from '@/components/homepage/MediaImage'
import type { CMSMedia } from '@/components/homepage/types'
import { COMPANY_COLORS } from '@/lib/company-colors'
import { alignmentStyle, focusPosition, type ImageAlignment } from '@/lib/sales-layouts'

export type MediaValue = CMSMedia | string | number | null

export function SalesImage({
  media,
  focus,
  contain,
  sizes = '(max-width: 760px) 100vw, 55vw',
  alt,
  alignment,
  eager,
}: {
  media?: MediaValue
  focus?: string | null
  contain?: boolean
  sizes?: string
  alt?: string | null
  alignment?: ImageAlignment | null
  eager?: boolean
}) {
  if (!isMedia(media)) return null

  return (
    <MediaImage
      fill
      loading={eager ? 'eager' : undefined}
      media={alt == null ? media : { ...media, alt }}
      sizes={sizes}
      style={{
        objectFit: contain ? 'contain' : 'cover',
        objectPosition: focusPosition(focus),
        ...alignmentStyle(alignment),
      }}
    />
  )
}

export function ratioStyle(ratio?: string | null): CSSProperties {
  return { aspectRatio: (ratio ?? '16:9').replace(':', '/') }
}

type Colored = { accentColor?: string | null; accentColorPreset?: string | null }

export function accentStyle(item: Colored): CSSProperties {
  const preset = item.accentColorPreset as keyof typeof COMPANY_COLORS
  const color = COMPANY_COLORS[preset] || item.accentColor || '#EA6611'
  return { '--sales-accent': color } as CSSProperties
}
