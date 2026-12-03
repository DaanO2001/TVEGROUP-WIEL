import { ExpertiseGallery } from './ExpertiseGallery'
import { MediaImage } from './MediaImage'
import { ProjectGallery } from './ProjectGallery'
import { SmartLink } from './SmartLink'
import type {
  HomepageBlock,
  HomepageData,
  IntroBlock,
  PresentationHeaderBlock,
  ProjectsBlock,
  TextImageBlock,
} from './types'

function PresentationHeader({ block }: { block: PresentationHeaderBlock }) {
  return (
    <header className="presentation-header">
      <SmartLink className="back-link" href={block.backURL}>
        <span aria-hidden="true">←</span>
        {block.backLabel}
      </SmartLink>
      <MediaImage className="tve-logo" media={block.logo} priority />
      <p>{block.descriptor}</p>
    </header>
  )
}

function Intro({ block }: { block: IntroBlock }) {
  const image = <MediaImage className="hero-image" media={block.image} priority />

  return (
    <section className="intro">
      <div className="intro-copy">
        <h1>{block.eyebrow}</h1>
        <h2>{block.heading}</h2>
        <p>{block.body}</p>
        {block.linkLabel && block.linkURL ? (
          <SmartLink className="section-link" href={block.linkURL} newTab={block.openInNewTab}>
            {block.linkLabel} <span aria-hidden="true">→</span>
          </SmartLink>
        ) : null}
      </div>
      {block.linkURL ? (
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
  const items = block.items ?? []

  return (
    <section className="projects-section" aria-labelledby={`heading-${block.id}`}>
      <h2 id={`heading-${block.id}`}>{block.heading}</h2>
      {items.length ? (
        <ProjectGallery items={items} />
      ) : (
        <p className="empty-state">Voeg projectkaarten toe in Payload.</p>
      )}
    </section>
  )
}

function TextImage({ block }: { block: TextImageBlock }) {
  const image = (
    <div className="text-image-visual">
      <MediaImage fill media={block.image} sizes="(max-width: 759px) 100vw, 48vw" />
    </div>
  )

  return (
    <section className={`text-image-section image-${block.imageSide}`}>
      {block.imageSide === 'left' ? image : null}
      <div className="text-image-copy">
        {block.eyebrow ? <p className="eyebrow">{block.eyebrow}</p> : null}
        <h2>{block.heading}</h2>
        <p>{block.body}</p>
        {block.linkLabel && block.linkURL ? (
          <SmartLink className="section-link" href={block.linkURL} newTab={block.openInNewTab}>
            {block.linkLabel} <span aria-hidden="true">→</span>
          </SmartLink>
        ) : null}
      </div>
      {block.imageSide === 'right' ? image : null}
    </section>
  )
}

function renderBlock(block: HomepageBlock) {
  if (block.enabled === false) return null

  switch (block.blockType) {
    case 'presentationHeader':
      return <PresentationHeader block={block} />
    case 'intro':
      return <Intro block={block} />
    case 'expertise': {
      const items = block.items ?? []
      return (
        <section className="expertise-section" aria-labelledby={`heading-${block.id}`}>
          <h2 id={`heading-${block.id}`}>{block.heading}</h2>
          {items.length ? (
            <ExpertiseGallery initiallyActive={block.initiallyActive} items={items} />
          ) : (
            <p className="empty-state">Voeg expertisekaarten toe in Payload.</p>
          )}
          {block.hint ? <p className="scroll-hint">{block.hint}</p> : null}
        </section>
      )
    }
    case 'projects':
      return <Projects block={block} />
    case 'textImage':
      return <TextImage block={block} />
  }
}

export function HomepageRenderer({ homepage }: { homepage: HomepageData }) {
  const blocks = homepage.layout ?? []

  if (!blocks.length) {
    return (
      <main className="page-shell empty-homepage">
        <p>De homepage heeft nog geen blokken. Voeg ze toe via Payload Admin.</p>
      </main>
    )
  }

  return (
    <main className="page-shell">
      {blocks.map((block, index) => (
        <div className="homepage-block" key={block.id ?? `${block.blockType}-${index}`}>
          {renderBlock(block)}
        </div>
      ))}
    </main>
  )
}
