'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'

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
  const activeIndex = useRef(safeInitial)
  const galleryRef = useRef<HTMLDivElement>(null)

  const selectCard = useCallback((index: number) => {
    activeIndex.current = index
    setActiveItem(index)
  }, [])

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    let lastChange = -Infinity
    const onWheel = (event: WheelEvent) => {
      if (window.innerWidth < 760 || event.ctrlKey) return
      const direction = Math.sign(
        Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX,
      )
      if (!direction) return

      const current = Math.min(activeIndex.current, items.length - 1)
      const next = current + direction
      if (next < 0 || next >= items.length) return

      event.preventDefault()
      if (event.timeStamp - lastChange < 450) return

      lastChange = event.timeStamp
      selectCard(next)
    }

    gallery.addEventListener('wheel', onWheel, { passive: false })
    return () => gallery.removeEventListener('wheel', onWheel)
  }, [items.length, selectCard])

  return (
    <div className="expertise-gallery" ref={galleryRef}>
      {items.map((item, index) => {
        const active = Math.min(activeItem, items.length - 1) === index
        const title = item.title || item.compactTitle
        const accentColor =
          (item.accentColorPreset && COMPANY_COLORS[item.accentColorPreset]) ||
          item.accentColor ||
          '#EA6611'
        const accentStyle = { '--accent-color': accentColor } as CSSProperties
        const linkContent = item.linkURL ? (
          <>
            <span>{item.linkLabel || 'Meer informatie'}</span>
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
              onClick={() => selectCard(index)}
              type="button"
            />
            <MediaImage
              className="expertise-image"
              fill
              media={item.image}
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
            <span aria-hidden="true" className="expertise-compact">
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
