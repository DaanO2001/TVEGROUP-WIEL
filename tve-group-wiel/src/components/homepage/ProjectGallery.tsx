'use client'

import { useEffect, useRef, useState } from 'react'

import { isMedia, MediaImage } from './MediaImage'
import { SmartLink } from './SmartLink'
import type { CMSMedia, ProjectItem } from './types'

function Icon({ name }: { name: 'close' | 'mute' | 'volume' }) {
  const paths = {
    close: <path d="m6 6 12 12M18 6 6 18" />,
    mute: <path d="m5 10 4-3v10l-4-3H2v-4h3Zm8-1 6 6m0-6-6 6" />,
    volume: <path d="m5 10 4-3v10l-4-3H2v-4h3Zm8-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12" />,
  }

  return (
    <svg aria-hidden="true" fill="none" height="22" viewBox="0 0 24 24" width="22">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
        {paths[name]}
      </g>
    </svg>
  )
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const styleClass =
    project.visualStyle === 'deviceGreen'
      ? 'project-still--idaita'
      : project.visualStyle === 'deviceGold'
        ? 'project-still--lifestyle'
        : 'project-still--cover'

  return (
    <div className="project-visual">
      <div className={`project-still ${styleClass}`}>
        {styleClass === 'project-still--cover' ? (
          <MediaImage fill media={project.image} sizes="(max-width: 759px) 100vw, 33vw" />
        ) : (
          <div className="site-device">
            <MediaImage fill media={project.image} sizes="(max-width: 759px) 72vw, 24vw" />
          </div>
        )}
      </div>
    </div>
  )
}

function ProjectCard({ project, clickable = false }: { project: ProjectItem; clickable?: boolean }) {
  const title = project.title || (!clickable && project.linkLabel)

  return (
    <article className="project-card">
      {isMedia(project.image) ? <ProjectVisual project={project} /> : null}
      {title ? <strong>{title}</strong> : null}
      {clickable ? <span>{project.linkLabel || 'Bekijk project'} →</span> : null}
    </article>
  )
}

function VideoPlayer({ media, poster }: { media: CMSMedia; poster?: CMSMedia }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
    if (video.paused && !video.ended) {
      void video.play().catch(() => undefined)
    }
  }

  return (
    <>
      <video
        autoPlay
        className="project-modal-video"
        disablePictureInPicture
        muted={muted}
        playsInline
        poster={poster?.url ?? undefined}
        ref={videoRef}
        src={media.url ?? undefined}
      />
      <button
        aria-label="Videogeluid"
        aria-pressed={!muted}
        className="project-video-sound"
        onClick={toggleSound}
        title={muted ? 'Geluid aanzetten' : 'Geluid dempen'}
        type="button"
      >
        <Icon name={muted ? 'mute' : 'volume'} />
      </button>
    </>
  )
}

function ProjectModal({ onClose, project }: { onClose: () => void; project: ProjectItem }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const configuredModalImage = project.modalImage
  const modalImage =
    configuredModalImage && isMedia(configuredModalImage) ? configuredModalImage : project.image
  const poster = isMedia(modalImage) ? modalImage : undefined
  const configuredVideo = project.modalVideo
  const video = configuredVideo && isMedia(configuredVideo) ? configuredVideo : undefined

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div
      aria-labelledby="project-modal-title"
      aria-modal="true"
      className="project-modal-backdrop"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose()
      }}
      role="dialog"
    >
      <div className="project-modal-panel">
        <header>
          <h2 id="project-modal-title">{project.title || project.linkLabel || 'Project'}</h2>
          <button aria-label="Close project" onClick={onClose} ref={closeRef} type="button">
            <Icon name="close" />
          </button>
        </header>
        <div className="project-modal-stage">
          {video ? (
            <VideoPlayer media={video} poster={poster} />
          ) : (
            <MediaImage
              fill
              loading="eager"
              media={modalImage}
              sizes="(max-width: 1180px) 92vw, 1072px"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function ProjectGallery({ items }: { items: ProjectItem[] }) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const closeModal = () => {
    setActiveProject(null)
    window.setTimeout(() => triggerRef.current?.focus(), 0)
  }

  return (
    <>
      <div className="project-grid">
        {items.map((project, index) => {
          const key = project.id ?? index
          if (project.interactionType === 'link' && project.linkURL) {
            return (
              <SmartLink
                className="project-card-link"
                href={project.linkURL}
                key={key}
                newTab={project.openInNewTab}
              >
                <ProjectCard clickable project={project} />
              </SmartLink>
            )
          }

          const hasModalMedia =
            isMedia(project.modalVideo) || isMedia(project.modalImage) || isMedia(project.image)
          if (!hasModalMedia || project.interactionType === 'link') {
            return <ProjectCard key={key} project={project} />
          }

          return (
            <button
              className="project-card-link"
              key={key}
              onClick={(event) => {
                triggerRef.current = event.currentTarget
                setActiveProject(project)
              }}
              type="button"
            >
              <ProjectCard clickable project={project} />
            </button>
          )
        })}
      </div>
      {activeProject ? <ProjectModal onClose={closeModal} project={activeProject} /> : null}
    </>
  )
}
