import type { CSSProperties } from 'react'

import { isMedia } from '@/components/homepage/MediaImage'
import { getMediaImageSource } from '@/lib/media-image'
import {
  editorialKeys,
  editorialLayouts,
  focusPosition,
  layerKeys,
  layerStyle,
  layerTransform,
} from '@/lib/sales-layouts'
import type {
  SalesSplitScreen,
  SalesFullscreenHero,
  SalesEditorialGrid,
  SalesLayeredCase,
  SalesBeforeAfter,
  SalesHotspotImage,
  SalesImageCarousel,
  SalesImageGallery,
  SalesImpactStats,
  SalesInteractiveTimeline,
} from '@/payload-types'

import {
  Carousel,
  Comparison,
  Gallery,
  Hotspots,
  PresentationVideo,
  SalesLink,
  SectionIntro,
  Stats,
  Timeline,
} from './SalesInteractions'
import { accentStyle, SalesImage } from './SalesMedia'

export type SalesBlockData =
  | SalesSplitScreen
  | SalesFullscreenHero
  | SalesEditorialGrid
  | SalesLayeredCase
  | SalesBeforeAfter
  | SalesHotspotImage
  | SalesImageCarousel
  | SalesImageGallery
  | SalesImpactStats
  | SalesInteractiveTimeline

function SplitScreen({ block }: { block: SalesSplitScreen }) {
  const hasImage = isMedia(block.image)
  const hasCopy = block.eyebrow || block.heading || block.subtitle || block.body || block.linkURL
  if (!hasImage && !hasCopy) return null
  return (
    <section
      className={`sales-block sales-split sales-enter ${hasImage && hasCopy ? `sales-split-${block.imageSide ?? 'left'}` : 'sales-split-single'}`}
      style={
        {
          ...accentStyle(block),
          '--sales-image-width': `${block.balance ?? 55}fr`,
          '--sales-copy-width': `${100 - Number(block.balance ?? 55)}fr`,
        } as CSSProperties
      }
    >
      {hasImage && (
        <div className="sales-frame">
          <SalesImage media={block.image} focus={block.focus} contain={block.fit === 'contain'} />
        </div>
      )}
      {hasCopy && (
        <div className="sales-split-copy">
          {block.eyebrow && <p className="sales-eyebrow">{block.eyebrow}</p>}
          {block.heading && <h2>{block.heading}</h2>}
          {block.subtitle && <p className="sales-subtitle">{block.subtitle}</p>}
          {block.body && <p>{block.body}</p>}
          <SalesLink link={block} />
        </div>
      )}
    </section>
  )
}

function FullscreenHero({ block }: { block: SalesFullscreenHero }) {
  const video = isMedia(block.video) ? block.video.url : null
  const image = video && isMedia(block.poster) ? block.poster : block.image
  const hasMedia = video || isMedia(image)
  if (!hasMedia && !(block.eyebrow || block.heading || block.body || block.linkURL)) return null
  return (
    <section
      className={`sales-block sales-hero ${block.animate !== false ? 'sales-enter' : ''}`}
      style={
        {
          '--sales-overlay': (block.overlay ?? 70) / 100,
          '--sales-align': block.horizontal ?? 'left',
          '--sales-vertical': block.vertical ?? 'end',
        } as CSSProperties
      }
    >
      {isMedia(image) && (
        <div className="sales-frame">
          <SalesImage media={image} focus={block.focus} sizes="100vw" eager />
        </div>
      )}
      {video && (
        <PresentationVideo
          url={video}
          poster={getMediaImageSource(isMedia(image) ? image : undefined)}
          focus={focusPosition(block.focus)}
        />
      )}
      {hasMedia && <div className="sales-hero-overlay" aria-hidden="true" />}
      <SectionIntro {...block}>
        <SalesLink link={block} />
      </SectionIntro>
    </section>
  )
}

function Editorial({ block }: { block: SalesEditorialGrid }) {
  const variant =
    editorialLayouts.find((layout) => layout.value === block.variant) ?? editorialLayouts[0]
  const images = editorialKeys.slice(0, variant.slots).flatMap((key) => {
    const item = block[key]
    return isMedia(item?.image) ? [item] : []
  })
  return (
    <section className={`sales-block sales-editorial sales-editorial-${variant.value}`}>
      <SectionIntro {...block}>
        <SalesLink link={block} />
      </SectionIntro>
      {images.length > 0 && (
        <div className="sales-editorial-images" data-count={images.length}>
          {images.map((item, index) => (
            <div className="sales-frame" key={index}>
              <SalesImage media={item?.image} focus={item?.focus} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

function LayeredCase({ block }: { block: SalesLayeredCase }) {
  const layers = layerKeys.flatMap((key, index) =>
    isMedia(block[key]?.image) ? [{ index, item: block[key] }] : [],
  )

  return (
    <section className="sales-block sales-case">
      <SectionIntro {...block}>
        <SalesLink link={block} />
      </SectionIntro>
      {layers.length > 0 && (
        <div className={`sales-composition sales-composition-${block.composition ?? 'devices'}`}>
          {layers.map(({ item, index }) => (
            <div
              className={`sales-frame sales-layer sales-layer-${index}`}
              key={index}
              style={
                layers.length === 1
                  ? layerStyle({ x: 50, y: 50, width: 78, rotation: 0, order: 1 })
                  : layerStyle(layerTransform(block.composition, index, item))
              }
            >
              <SalesImage media={item?.image} focus={item?.focus} />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export function SalesBlock({ block }: { block: SalesBlockData }) {
  switch (block.blockType) {
    case 'splitScreen':
      return <SplitScreen block={block} />
    case 'fullscreenHero':
      return <FullscreenHero block={block} />
    case 'editorialGrid':
      return <Editorial block={block} />
    case 'layeredCase':
      return <LayeredCase block={block} />
  }

  return (
    <section className={`sales-block sales-${block.blockType}`}>
      <SectionIntro {...block} />
      {block.blockType === 'beforeAfter' && <Comparison block={block} />}
      {block.blockType === 'hotspotImage' && <Hotspots block={block} />}
      {block.blockType === 'imageCarousel' && <Carousel block={block} />}
      {block.blockType === 'imageGallery' && <Gallery block={block} />}
      {block.blockType === 'impactStats' && <Stats block={block} />}
      {block.blockType === 'interactiveTimeline' && <Timeline block={block} />}
    </section>
  )
}
