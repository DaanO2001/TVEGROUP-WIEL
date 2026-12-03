'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { COMPANY_COLORS } from '@/lib/company-colors'

import { MediaImage } from './MediaImage'
import { SmartLink } from './SmartLink'
import type { ExpertiseItem } from './types'

export function ExpertiseGallery({
  initiallyActive = 0,
  items,
}: {
  initiallyActive?: number | null
  items: ExpertiseItem[]
}) {
  const safeInitial = Math.max(0, Math.min(items.length - 1, initiallyActive ?? 0))
  const [activeItem, setActiveItem] = useState(safeInitial)
  const galleryRef = useRef<HTMLDivElement>(null)
  const wheelLock = useRef(false)

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    const onWheel = (event: WheelEvent) => {
      if (window.innerWidth < 760 || wheelLock.current) return
      const direction = Math.sign(
        Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX,
      )
      if (!direction) return

      setActiveItem((current) => {
        const next = Math.max(0, Math.min(items.length - 1, current + direction))
        if (next === current) return current
        event.preventDefault()
        wheelLock.current = true
        window.setTimeout(() => {
          wheelLock.current = false
        }, 520)
        return next
      })
    }

    gallery.addEventListener('wheel', onWheel, { passive: false })
    return () => gallery.removeEventListener('wheel', onWheel)
  }, [items.length])

  return (
    <div className="expertise-gallery" ref={galleryRef}>
      {items.map((item, index) => {
        const active = activeItem === index
        const title = item.title || item.compactTitle
        const accentColor =
          (item.accentColorPreset && COMPANY_COLORS[item.accentColorPreset]) ||
          item.accentColor ||
          '#EA6611'
        const accentStyle = { '--accent-color': accentColor } as CSSProperties
        const linkContent = item.linkLabel ? (
          <>
            <span>{item.linkLabel}</span>
            <span aria-hidden="true" className="expertise-arrow">
              →
            </span>
          </>
        ) : null

        return (
          <article
            className={`expertise-card ${active ? 'is-active' : ''}`}
            key={item.id ?? index}
            style={accentStyle}
          >
            <button
              aria-label={`Bekijk ${title || `expertisekaart ${index + 1}`}`}
              aria-pressed={active}
              className="expertise-card-trigger"
              onClick={() => setActiveItem(index)}
              type="button"
            />
            <MediaImage
              className="expertise-image"
              fill
              media={item.image}
              priority={active}
              sizes={active ? '(max-width: 759px) 84vw, 50vw' : '(max-width: 759px) 84vw, 25vw'}
              style={{ objectPosition: item.objectPosition || 'center' }}
            />
            <span className="card-shade" />
            <span className="expertise-detail">
              {title ? <strong>{title}</strong> : null}
              {item.description ? <span>{item.description}</span> : null}
              {linkContent && item.linkURL ? (
                <SmartLink
                  className="expertise-link"
                  href={item.linkURL}
                  newTab={item.openInNewTab}
                >
                  {linkContent}
                </SmartLink>
              ) : linkContent ? (
                <span className="expertise-link">{linkContent}</span>
              ) : null}
            </span>
            <span className="expertise-compact">
              {title ? <strong>{title}</strong> : null}
              <span aria-hidden="true" className="expertise-arrow">
                →
              </span>
            </span>
          </article>
        )
      })}
    </div>
  )
}
