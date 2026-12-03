'use client'

import { useEffect, useRef, useState } from 'react'

import { isMedia, MediaImage } from './MediaImage'
import { SmartLink } from './SmartLink'
import type { CMSMedia, ProjectItem } from './types'

function Icon({
  name,
}: {
  name: 'back' | 'close' | 'forward' | 'mute' | 'pause' | 'play' | 'replay' | 'volume'
}) {
  const paths = {
    back: <path d="M11 8 5 12l6 4V8Zm8 0-6 4 6 4V8Z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    forward: <path d="m13 8 6 4-6 4V8ZM5 8l6 4-6 4V8Z" />,
    mute: <path d="m5 10 4-3v10l-4-3H2v-4h3Zm8-1 6 6m0-6-6 6" />,
    pause: <path d="M8 6h3v12H8V6Zm5 0h3v12h-3V6Z" />,
    play: <path d="m9 6 10 6-10 6V6Z" />,
    replay: <path d="M6 8H2V4m1 4a9 9 0 1 1-1 7m5-3a5 5 0 1 0 2-4" />,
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

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const minutes = Math.floor(seconds / 60)
  return `${minutes}:${Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0')}`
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
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  const seek = (amount: number) => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + amount))
  }

  const togglePlayback = async () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) await video.play()
    else video.pause()
  }

  return (
    <>
      <video
        className="project-modal-video"
        onClick={togglePlayback}
        onDurationChange={(event) => setDuration(event.currentTarget.duration || 0)}
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        playsInline
        poster={poster?.url ?? undefined}
        ref={videoRef}
        src={media.url ?? undefined}
      />
      <div className="video-controls" role="group" aria-label="Video controls">
        <button
          aria-label="Replay"
          onClick={() => {
            if (!videoRef.current) return
            videoRef.current.currentTime = 0
            void videoRef.current.play()
          }}
          type="button"
        >
          <Icon name="replay" />
        </button>
        <button aria-label="Back 10 seconds" onClick={() => seek(-10)} type="button">
          <Icon name="back" />
        </button>
        <button aria-label={playing ? 'Pause' : 'Play'} onClick={togglePlayback} type="button">
          <Icon name={playing ? 'pause' : 'play'} />
        </button>
        <button aria-label="Forward 10 seconds" onClick={() => seek(10)} type="button">
          <Icon name="forward" />
        </button>
        <button
          aria-label={muted ? 'Unmute' : 'Mute'}
          onClick={() => {
            const video = videoRef.current
            if (!video) return
            video.muted = !video.muted
            setMuted(video.muted)
          }}
          type="button"
        >
          <Icon name={muted ? 'mute' : 'volume'} />
        </button>
        <input
          aria-label="Video progress"
          max={duration || 0}
          min="0"
          onChange={(event) => {
            const nextTime = Number(event.target.value)
            if (videoRef.current) videoRef.current.currentTime = nextTime
            setCurrentTime(nextTime)
          }}
          step="0.1"
          type="range"
          value={Math.min(currentTime, duration || 0)}
        />
        <span>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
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
  const showVideo = Boolean(video)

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
        <div className={`project-modal-stage ${showVideo ? 'has-video' : ''}`}>
          {showVideo ? (
            <VideoPlayer media={video!} poster={poster} />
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
