'use client'

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { isMedia } from '@/components/homepage/MediaImage'
import { SmartLink } from '@/components/homepage/SmartLink'
import type { CMSLink } from '@/components/homepage/types'
import { clamp } from '@/lib/sales-layouts'
import type {
  SalesBeforeAfter,
  SalesHotspotImage,
  SalesImageCarousel,
  SalesImageGallery,
  SalesImpactStats,
  SalesInteractiveTimeline,
} from '@/payload-types'

import { accentStyle, ratioStyle, SalesImage } from './SalesMedia'

export function SalesLink({ link }: { link: CMSLink }) {
  return link.linkURL ? (
    <SmartLink className="section-link" href={link.linkURL} newTab={link.openInNewTab}>
      {link.linkLabel || 'Meer informatie'} <span aria-hidden="true">→</span>
    </SmartLink>
  ) : null
}

const icons = { plus: '+', info: 'i', star: '✦', arrow: '→' } as const

export function Arrow({
  direction,
  onClick,
  disabled,
}: {
  direction: 'prev' | 'next'
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      className="sales-icon-button"
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'prev' ? 'Vorige' : 'Volgende'}
    >
      {direction === 'prev' ? '←' : '→'}
    </button>
  )
}

export function PresentationVideo({
  url,
  poster,
  focus,
}: {
  url: string
  poster?: string
  focus: string
}) {
  const [playing, setPlaying] = useState(false)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const element = video.current
    if (!element) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !motion.matches) void element.play().catch(() => undefined)
      else element.pause()
    })
    observer.observe(element)
    const stopMotion = () => {
      if (motion.matches) element.pause()
    }
    motion.addEventListener('change', stopMotion)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', stopMotion)
    }
  }, [])

  return (
    <>
      <video
        ref={video}
        className="sales-hero-video"
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        style={{ objectPosition: focus }}
        src={url}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        className="sales-icon-button sales-video-control"
        type="button"
        aria-label={playing ? 'Video pauzeren' : 'Video afspelen'}
        onClick={() => {
          if (video.current?.paused) void video.current.play().catch(() => undefined)
          else video.current?.pause()
        }}
      >
        {playing ? 'Ⅱ' : '▶'}
      </button>
    </>
  )
}

const swipeHintThreshold = 3

function SwipeHint() {
  return (
    <p className="sales-swipe-hint">
      <span aria-hidden="true">↔</span> Swipe voor meer
    </p>
  )
}

export function Carousel({ block }: { block: SalesImageCarousel }) {
  const items = (block.items ?? []).filter(
    (item) => item.title || item.description || isMedia(item.image) || item.linkURL,
  )
  const visibleCount = Math.max(
    1,
    Math.min(items.length, Math.round(clamp(block.visibleCount ?? 3, 1, 3))),
  )

  return (
    <div className="sales-scroll-group">
      <div
        className={`sales-carousel sales-swipe-row sales-gap-${block.spacing ?? 'normal'}`}
        style={{ '--sales-count': visibleCount } as CSSProperties}
        tabIndex={0}
        role="region"
        aria-label="Swipebare beeldcarrousel"
      >
        {items.map((item, index) => (
          <article
            className="sales-carousel-card"
            style={{ ...ratioStyle(block.ratio ?? '4:3'), ...accentStyle(item) }}
            key={item.id ?? index}
          >
            {isMedia(item.image) && (
              <div className="sales-frame">
                <SalesImage
                  media={item.image}
                  focus={item.focus}
                  sizes="(max-width: 690px) 86vw, (max-width: 900px) 50vw, 33vw"
                />
              </div>
            )}
            <span className="card-shade" aria-hidden="true" />
            <div className="sales-carousel-caption">
              {item.title && <h3>{item.title}</h3>}
              {item.description && <p>{item.description}</p>}
              {item.linkURL && (
                <SmartLink
                  className="expertise-link"
                  href={item.linkURL}
                  newTab={item.openInNewTab}
                >
                  <span>{item.linkLabel || 'Meer informatie'}</span>
                  <span aria-hidden="true" className="expertise-arrow">
                    →
                  </span>
                </SmartLink>
              )}
            </div>
          </article>
        ))}
      </div>
      {items.length > swipeHintThreshold && <SwipeHint />}
    </div>
  )
}

export function Comparison({ block }: { block: SalesBeforeAfter }) {
  const [position, setPosition] = useState(block.start ?? 50)
  const hasBefore = isMedia(block.before)
  const hasAfter = isMedia(block.after)
  if (!hasBefore && !hasAfter) return null

  return (
    <div
      className="sales-comparison"
      style={
        {
          ...ratioStyle(block.ratio),
          ...accentStyle(block),
          '--split': `${position}%`,
        } as CSSProperties
      }
    >
      {hasAfter && (
        <div className="sales-frame">
          <SalesImage media={block.after} alignment={block.afterAlignment} sizes="100vw" />
        </div>
      )}
      {hasBefore && (
        <div className={hasAfter ? 'sales-frame sales-comparison-before' : 'sales-frame'}>
          <SalesImage media={block.before} alignment={block.beforeAlignment} sizes="100vw" />
        </div>
      )}
      {block.showLabels !== false && (
        <>
          {hasBefore && (
            <span className="sales-comparison-label">{block.beforeLabel || 'Voor'}</span>
          )}
          {hasAfter && (
            <span className="sales-comparison-label sales-comparison-label-after">
              {block.afterLabel || 'Na'}
            </span>
          )}
        </>
      )}
      {hasBefore && hasAfter && (
        <>
          <span className="sales-comparison-rule" aria-hidden="true">
            <span>↔</span>
          </span>
          <input
            aria-label="Vergelijk voor- en na-afbeelding"
            aria-valuetext={`${position}% voor`}
            value={position}
            onChange={(event) => setPosition(event.target.valueAsNumber)}
            type="range"
            min="0"
            max="100"
          />
        </>
      )}
    </div>
  )
}

export function Hotspots({ block }: { block: SalesHotspotImage }) {
  const items = (block.items ?? []).filter((item) => item.visible !== false)
  const [selected, setSelected] = useState<number | null>(null)
  const panel = useRef<HTMLElement>(null)
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const item = selected == null ? null : items[selected]
  if (!isMedia(block.image)) return null

  function close() {
    if (selected !== null) buttons.current[selected]?.focus()
    setSelected(null)
  }

  return (
    <div
      className="sales-hotspots"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close()
      }}
    >
      <div
        className="sales-hotspot-image"
        style={{ aspectRatio: `${block.image.width || 1600} / ${block.image.height || 900}` }}
      >
        <SalesImage media={block.image} sizes="100vw" />
        {items.map((point, index) => (
          <button
            aria-controls={`hotspot-${block.id || 'preview'}`}
            aria-expanded={selected === index}
            aria-label={point.displayTitle || point.title || `Hotspot ${index + 1}`}
            className="sales-hotspot-button"
            key={point.id ?? index}
            ref={(element) => {
              buttons.current[index] = element
            }}
            style={{ ...accentStyle(point), left: `${point.x ?? 50}%`, top: `${point.y ?? 50}%` }}
            type="button"
            onClick={() => {
              if (selected === index) close()
              else {
                setSelected(index)
                requestAnimationFrame(() => {
                  panel.current?.focus()
                  panel.current?.scrollIntoView({ block: 'nearest' })
                })
              }
            }}
          >
            {icons[point.icon ?? 'plus']}
          </button>
        ))}
      </div>
      <aside
        ref={panel}
        tabIndex={-1}
        id={`hotspot-${block.id || 'preview'}`}
        className="sales-hotspot-panel"
        hidden={!item}
      >
        {item && (
          <>
            {isMedia(item.image) && (
              <div className="sales-frame">
                <SalesImage media={item.image} sizes="(max-width: 760px) 100vw, 30vw" />
              </div>
            )}
            <div>
              <h3>{item.displayTitle || item.title || 'Projectdetail'}</h3>
              {item.description && <p>{item.description}</p>}
              <SalesLink link={item} />
            </div>
            <button
              className="sales-icon-button"
              type="button"
              aria-label="Hotspot sluiten"
              onClick={close}
            >
              ×
            </button>
          </>
        )}
      </aside>
    </div>
  )
}

type GalleryItem = NonNullable<SalesImageGallery['items']>[number]

export function Gallery({ block }: { block: SalesImageGallery }) {
  const configured = (block.items ?? []).filter((item) => isMedia(item.image))
  const configuredIDs = new Set(configured.map((item) => isMedia(item.image) && item.image.id))
  const gallery: GalleryItem[] = [
    ...configured,
    ...(block.images ?? []).flatMap((image) =>
      isMedia(image) && !configuredIDs.has(image.id) ? [{ image }] : [],
    ),
  ]
  const previewSize = 6
  const dialog = useRef<HTMLDialogElement>(null)
  const swipeStart = useRef<number | null>(null)
  const lastTrigger = useRef<HTMLButtonElement>(null)
  const tiles = useRef<HTMLDivElement>(null)
  const galleryId = useId()
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const selected = active === null ? null : gallery[active]
  const advance = (delta: number) => {
    if (gallery.length > 1)
      setActive((current) => ((current ?? 0) + delta + gallery.length) % gallery.length)
  }

  function toggleGallery() {
    if (tiles.current) tiles.current.scrollLeft = 0
    setExpanded(!expanded)
    if (expanded) {
      requestAnimationFrame(() => tiles.current?.scrollIntoView({ block: 'nearest' }))
    }
  }

  function tile(item: GalleryItem, index: number) {
    return (
      <button
        className="sales-gallery-tile"
        type="button"
        key={item.id ?? index}
        aria-label={
          item.title ||
          item.alt ||
          (isMedia(item.image) && item.image.alt) ||
          `Open afbeelding ${index + 1}`
        }
        onClick={(event) => {
          lastTrigger.current = event.currentTarget
          setActive(index)
          dialog.current?.showModal()
        }}
      >
        <div className="sales-frame">
          <SalesImage
            media={item.image}
            focus={item.focus}
            alt={item.alt}
            sizes={
              expanded
                ? '(max-width: 900px) 50vw, 33vw'
                : '(max-width: 690px) 74vw, (max-width: 900px) 50vw, 33vw'
            }
          />
        </div>
        {block.showTitles !== false && item.title && (
          <>
            <span className="card-shade" aria-hidden="true" />
            <strong className="sales-gallery-title">{item.title}</strong>
          </>
        )}
      </button>
    )
  }

  if (!gallery.length) return null

  return (
    <>
      <div className="sales-scroll-group">
        <div
          id={galleryId}
          ref={tiles}
          className={expanded ? 'sales-gallery-grid' : 'sales-gallery-track sales-swipe-row'}
          tabIndex={expanded ? undefined : 0}
          role="region"
          aria-label={expanded ? 'Alle galerijbeelden' : 'Swipebare beeldgalerij'}
          style={{ '--sales-count': Math.min(gallery.length, swipeHintThreshold) } as CSSProperties}
        >
          {(expanded ? gallery : gallery.slice(0, previewSize)).map(tile)}
        </div>
        {gallery.length > swipeHintThreshold && !expanded && <SwipeHint />}
        {gallery.length > swipeHintThreshold && (
          <button
            className="sales-gallery-more"
            type="button"
            onClick={toggleGallery}
            aria-controls={galleryId}
            aria-expanded={expanded}
          >
            {expanded ? 'Bekijk minder' : 'Bekijk meer'}
          </button>
        )}
      </div>
      <dialog
        ref={dialog}
        className="sales-lightbox"
        aria-label="Beeldgalerij"
        onClose={() => {
          setActive(null)
          lastTrigger.current?.focus()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') advance(1)
          if (event.key === 'ArrowLeft') advance(-1)
        }}
      >
        {selected && (
          <>
            <header>
              <span>
                {(active ?? 0) + 1} / {gallery.length}
              </span>
              <button
                autoFocus
                className="sales-icon-button"
                type="button"
                aria-label="Galerij sluiten"
                onClick={() => dialog.current?.close()}
              >
                ×
              </button>
            </header>
            <div
              className="sales-lightbox-visual"
              onTouchStart={(event) => {
                swipeStart.current = event.touches[0]?.clientX ?? null
              }}
              onTouchEnd={(event) => {
                const start = swipeStart.current
                const end = event.changedTouches[0]?.clientX
                swipeStart.current = null
                if (start != null && end != null && Math.abs(start - end) > 40)
                  advance(start > end ? 1 : -1)
              }}
            >
              <SalesImage media={selected.image} alt={selected.alt} contain sizes="100vw" eager />
            </div>
            <footer>
              <Arrow direction="prev" onClick={() => advance(-1)} disabled={gallery.length < 2} />
              <div aria-live="polite">
                {block.showTitles !== false && selected.title && <strong>{selected.title}</strong>}
                {selected.description && <p>{selected.description}</p>}
              </div>
              <Arrow direction="next" onClick={() => advance(1)} disabled={gallery.length < 2} />
            </footer>
          </>
        )}
      </dialog>
    </>
  )
}

export function Timeline({ block }: { block: SalesInteractiveTimeline }) {
  const items = (block.items ?? []).filter(
    (item) => item.title || item.description || isMedia(item.image),
  )
  const [index, setIndex] = useState(
    clamp(Math.round(block.initialStep ?? 1) - 1, 0, Math.max(items.length - 1, 0)),
  )
  const selected = items[index] ?? items[0]
  if (!selected) return null

  return (
    <div className={`sales-timeline sales-timeline-${block.orientation ?? 'horizontal'}`}>
      <ol aria-label="Stappen">
        {items.map((item, i) => (
          <li key={item.id ?? i}>
            <button
              type="button"
              style={accentStyle(item)}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span aria-hidden="true">
                {block.markers === 'icons'
                  ? icons[item.icon ?? 'plus']
                  : String(i + 1).padStart(2, '0')}
              </span>
              {item.title || `Stap ${i + 1}`}
            </button>
          </li>
        ))}
      </ol>
      <article
        key={index}
        className={block.animate !== false ? 'sales-enter' : undefined}
        aria-live="polite"
      >
        {isMedia(selected.image) && (
          <div className="sales-frame">
            <SalesImage media={selected.image} focus={selected.focus} />
          </div>
        )}
        <div>
          {selected.title && <h3>{selected.title}</h3>}
          {selected.description && <p>{selected.description}</p>}
        </div>
      </article>
    </div>
  )
}

function Count({ amount, animate }: { amount: number; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(amount)
  useEffect(() => {
    const element = ref.current
    if (!animate || !element || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const fraction = Math.min(1, (now - start) / 850)
          setCount(fraction === 1 ? amount : Math.round(amount * (1 - (1 - fraction) ** 3)))
          if (fraction < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [amount, animate])
  return <span ref={ref}>{count.toLocaleString('nl-NL')}</span>
}

export function Stats({ block }: { block: SalesImpactStats }) {
  return (
    <div
      className={`sales-stats sales-stats-${block.background ?? 'blue'}`}
      style={{ '--sales-count': Math.round(clamp(block.columns ?? 3, 2, 4)) } as CSSProperties}
    >
      {(block.items ?? [])
        .filter((item) => item.amount != null || item.title || item.description)
        .map((item, index) => (
          <article key={item.id ?? index}>
            {block.showImages !== false && isMedia(item.image) && (
              <div className="sales-frame">
                <SalesImage
                  media={item.image}
                  focus={item.focus}
                  sizes="(max-width: 650px) 50vw, 33vw"
                />
              </div>
            )}
            <div className="sales-card-copy">
              {item.amount != null && (
                <strong className="sales-amount">
                  {item.prefix}
                  <Count amount={item.amount} animate={block.countUp === true} />
                  {item.suffix}
                </strong>
              )}
              {item.title && <h3>{item.title}</h3>}
              {item.description && <p>{item.description}</p>}
            </div>
          </article>
        ))}
    </div>
  )
}

export function SectionIntro({
  eyebrow,
  heading,
  body,
  children,
}: {
  eyebrow?: string | null
  heading?: string | null
  body?: string | null
  children?: ReactNode
}) {
  if (!eyebrow && !heading && !body && !children) return null
  return (
    <div className="sales-intro">
      {eyebrow && <p className="sales-eyebrow">{eyebrow}</p>}
      {heading && <h2>{heading}</h2>}
      {body && <p>{body}</p>}
      {children}
    </div>
  )
}
