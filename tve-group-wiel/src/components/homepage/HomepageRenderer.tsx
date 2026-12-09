import Image from 'next/image'

import { SalesBlock } from '@/components/sales/SalesBlock'

import { ExpertiseGallery } from './ExpertiseGallery'
import { isMedia, MediaImage } from './MediaImage'
import { ProjectGallery } from './ProjectGallery'
import { RefreshPageButton } from './RefreshPageButton'
import { SmartLink } from './SmartLink'
import type {
  CMSMedia,
  HomepageBlock,
  HomepageData,
  IntroBlock,
  PresentationHeaderBlock,
  ProjectsBlock,
  TextImageBlock,
} from './types'

function PresentationHeader({
  block,
  backToWheel,
  logo,
}: {
  block: PresentationHeaderBlock
  backToWheel: boolean
  logo?: CMSMedia | null
}) {
  return (
    <header className="presentation-header">
      <SmartLink
        aria-label={backToWheel ? 'Terug naar het rad' : block.backLabel || 'Terug naar TVE'}
        className="tve-logo-link"
        href={backToWheel ? '/rad' : block.backURL}
      >
        {isMedia(logo) ? (
          <MediaImage
            className="tve-logo"
            loading="eager"
            media={logo}
            sizes="(max-width: 759px) 120px, 158px"
          />
        ) : (
          <Image
            alt="TVE Group — Visualizing your world"
            className="tve-logo tve-logo--full"
            height={291}
            loading="eager"
            src="/brand/tve-group-logo-diap.svg"
            unoptimized
            width={858}
          />
        )}
      </SmartLink>
      {block.descriptor ? <RefreshPageButton>{block.descriptor}</RefreshPageButton> : null}
    </header>
  )
}

function Intro({ block }: { block: IntroBlock }) {
  const image = isMedia(block.image) ? (
    <MediaImage
      className="hero-image"
      media={block.image}
      preload
      sizes="(max-width: 759px) calc(100vw - 40px), (max-width: 980px) 36vw, (max-width: 1352px) 34vw, 460px"
    />
  ) : null
  const hasLink = Boolean(block.linkURL && (block.linkLabel || !image))
  const hasCopy = block.eyebrow || block.heading || block.body || hasLink
  if (!hasCopy && !image) return null

  return (
    <section className="intro">
      {hasCopy ? (
        <div className="intro-copy">
          {block.eyebrow ? <h1>{block.eyebrow}</h1> : null}
          {block.heading ? <h2>{block.heading}</h2> : null}
          {block.body ? <p>{block.body}</p> : null}
          {hasLink ? (
            <SmartLink className="section-link" href={block.linkURL} newTab={block.openInNewTab}>
              {block.linkLabel || 'Meer informatie'} <span aria-hidden="true">→</span>
            </SmartLink>
          ) : null}
        </div>
      ) : null}
      {image && block.linkURL ? (
        <SmartLink className="hero-image-link" href={block.linkURL} newTab={block.openInNewTab}>
          {image}
        </SmartLink>
      ) : (
        image
      )}
    </section>
  )
}

function Projects({ block }: { block: ProjectsBlock }) {
  const items = (block.items ?? []).filter(
    (item) =>
      item.title ||
      item.linkLabel ||
      isMedia(item.image) ||
      (item.interactionType === 'link'
        ? item.linkURL
        : isMedia(item.modalImage) || isMedia(item.modalVideo)),
  )
  if (!block.heading && !items.length) return null
  const headingId = block.heading && block.id ? `heading-${block.id}` : undefined

  return (
    <section className="projects-section" aria-labelledby={headingId}>
      {block.heading ? <h2 id={headingId}>{block.heading}</h2> : null}
      {items.length ? <ProjectGallery items={items} /> : null}
    </section>
  )
}

function TextImage({ block }: { block: TextImageBlock }) {
  const image = isMedia(block.image) ? (
    <div className="text-image-visual">
      <MediaImage fill media={block.image} sizes="(max-width: 759px) 100vw, 48vw" />
    </div>
  ) : null
  const hasLink = Boolean(block.linkURL)
  const hasCopy = block.eyebrow || block.heading || block.body || hasLink
  if (!hasCopy && !image) return null
  const imageLeft = block.imageSide === 'left'
  const layout = !image || !hasCopy ? 'single-column' : imageLeft ? 'image-left' : 'image-right'

  return (
    <section className={`text-image-section ${layout}`}>
      {imageLeft ? image : null}
      {hasCopy ? (
        <div className="text-image-copy">
          {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
          {block.heading ? <h2>{block.heading}</h2> : null}
          {block.body ? <p>{block.body}</p> : null}
          {hasLink ? (
            <SmartLink className="section-link" href={block.linkURL} newTab={block.openInNewTab}>
              {block.linkLabel || 'Meer informatie'} <span aria-hidden="true">→</span>
            </SmartLink>
          ) : null}
        </div>
      ) : null}
      {imageLeft ? null : image}
    </section>
  )
}

function renderBlock(block: HomepageBlock, backToWheel: boolean, logo?: CMSMedia | null) {
  if (block.enabled === false) return null

  switch (block.blockType) {
    case 'presentationHeader':
      return <PresentationHeader backToWheel={backToWheel} block={block} logo={logo} />
    case 'intro':
      return <Intro block={block} />
    case 'expertise': {
      const items = (block.items ?? []).filter(
        (item) =>
          item.title ||
          item.compactTitle ||
          item.description ||
          isMedia(item.image) ||
          item.linkLabel ||
          item.linkURL,
      )
      if (!block.heading && !items.length) return null
      const headingId = block.heading && block.id ? `heading-${block.id}` : undefined
      return (
        <section className="expertise-section" aria-labelledby={headingId}>
          {block.heading ? <h2 id={headingId}>{block.heading}</h2> : null}
          {items.length ? (
            <ExpertiseGallery initiallyActive={block.initiallyActive} items={items} />
          ) : null}
        </section>
      )
    }
    case 'projects':
      return <Projects block={block} />
    case 'textImage':
      return <TextImage block={block} />
    default:
      return <SalesBlock block={block} />
  }
}

export function HomepageRenderer({
  homepage,
  backToWheel = false,
  blockLabels,
  logo,
}: {
  homepage: HomepageData
  backToWheel?: boolean
  blockLabels?: Readonly<Record<string, string>>
  logo?: CMSMedia | null
}) {
  const blocks = homepage.layout ?? []
  const hasHeader = blocks.some(
    (block) => block.blockType === 'presentationHeader' && block.enabled !== false,
  )
  const returnLink =
    backToWheel && !hasHeader ? (
      <SmartLink className="section-link" href="/rad">
        ← Terug naar het rad
      </SmartLink>
    ) : null

  if (!blocks.length) {
    return <main className="page-shell empty-homepage">{returnLink}</main>
  }

  return (
    <main className="page-shell">
      {returnLink}
      {blocks.map((block, index) => {
        const content = renderBlock(block, backToWheel, logo)
        const label = content && blockLabels?.[block.blockType]
        return (
          <div
            className={label ? 'homepage-block homepage-block--labeled' : 'homepage-block'}
            key={block.id ?? `${block.blockType}-${index}`}
          >
            {label ? <p className="homepage-block-label">{label}</p> : null}
            {content}
          </div>
        )
      })}
    </main>
  )
}
