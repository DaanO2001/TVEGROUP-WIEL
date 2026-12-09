'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'

type WheelItem = { label: string; href?: string }

export type WheelVisualSettings = {
  backgroundColor: string
  textColor: string
  mutedTextColor: string
  wheelRadius: number
  rotationSpeed: number
  labelSize: number
  logoWidth: number
  backgroundUrl?: string
  logo?: { src: string; width?: number | null; height?: number | null }
}

export function DisciplineWheel({
  items,
  visual,
}: {
  items: WheelItem[]
  visual: WheelVisualSettings
}) {
  const router = useRouter()
  const [position, setPosition] = useState(0)
  const [hasFocus, setHasFocus] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const gesture = useRef<{ x: number; y: number } | null>(null)
  const lastMove = useRef(-Infinity)
  const lastSwipe = useRef(-Infinity)
  const spokes = useRef<HTMLDivElement>(null)
  const previousPosition = useRef(position)
  const count = items.length || 1
  const selected = ((position % count) + count) % count
  const step = 360 / count
  const durationMultiplier = 100 / visual.rotationSpeed
  const turnDuration = 480 * durationMultiplier

  useEffect(() => {
    const hasTurned = previousPosition.current !== position
    previousPosition.current = position
    const wheel = spokes.current
    if (!hasTurned || !wheel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const motionBlur = wheel.animate(
      [
        { filter: 'blur(0px)' },
        { filter: 'blur(2.2px)', offset: 0.18 },
        { filter: 'blur(0px)' },
      ],
      { duration: turnDuration },
    )
    return () => motionBlur.cancel()
  }, [position, turnDuration])

  useEffect(() => {
    if (count < 2 || hasFocus || isDragging) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setTimeout(() => setPosition(position + 1), 3000 * durationMultiplier)
    return () => window.clearTimeout(timer)
  }, [count, durationMultiplier, hasFocus, isDragging, position])

  function choose(index: number) {
    if (index === selected) {
      const href = items[index]?.href
      if (href?.startsWith('/') && !/^\/(?:rad(?:\/startpagina)?|pagina\/\d+)(?:[?#]|$)/.test(href)) router.push(href)
      else if (href) window.location.assign(href)
      return
    }

    const distance = (index - selected + count) % count
    setPosition((previous) => previous + (distance > count / 2 ? distance - count : distance))
  }

  function handleSwipe(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    gesture.current = null
    setIsDragging(false)
    if (!start) return

    const x = event.clientX - start.x
    const y = event.clientY - start.y
    const delta = Math.abs(y) >= Math.abs(x) ? y : -x
    if (Math.abs(delta) < 38) return

    lastSwipe.current = event.timeStamp
    setPosition((previous) => previous + Math.sign(delta))
  }

  return (
    <main
      className="discipline-wheel"
      aria-label="Rad met TVE-disciplines"
      style={
        {
          '--wheel-background': visual.backgroundColor,
          '--wheel-text': visual.textColor,
          '--wheel-text-muted': visual.mutedTextColor,
          '--wheel-radius': `clamp(150px, 28vw, ${visual.wheelRadius}px)`,
          '--wheel-turn-duration': `${turnDuration}ms`,
          '--wheel-label-size': `clamp(14px, 4.4vw, ${visual.labelSize}px)`,
          '--wheel-logo-width': `clamp(86px, 30vw, ${visual.logoWidth}px)`,
          // The letters in the bundled 209px-high logo end at pixel 172.
          '--wheel-logo-baseline': visual.logo ? '100%' : '82.3%',
        } as CSSProperties
      }
    >
      <Image
        alt=""
        className="discipline-wheel-background"
        fetchPriority="high"
        fill
        loading="eager"
        sizes="100vw"
        src={visual.backgroundUrl ?? '/rad/achtergrond.jpg'}
        unoptimized={!visual.backgroundUrl}
      />
      {items.length > 0 ? (
        <section
          aria-label="Kies een discipline"
          className="discipline-wheel-stage"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false)
          }}
          onFocus={(event) => setHasFocus(event.target.matches(':focus-visible'))}
          onKeyDown={(event) => {
            if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return
            event.preventDefault()
            const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1
            setPosition((previous) => previous + direction)
            const next = (selected + direction + count) % count
            event.currentTarget.querySelectorAll('button')[next]?.focus({ preventScroll: true })
          }}
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return
            setHasFocus(false)
            setIsDragging(true)
            gesture.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerCancel={() => {
            gesture.current = null
            setIsDragging(false)
          }}
          onPointerLeave={() => {
            gesture.current = null
            setIsDragging(false)
          }}
          onPointerUp={handleSwipe}
          onWheel={(event) => {
            if (event.ctrlKey || event.timeStamp - lastMove.current < 420) return
            const delta =
              Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
            if (!delta) return
            lastMove.current = event.timeStamp
            setPosition((previous) => previous + Math.sign(delta))
          }}
        >
          <div className="discipline-wheel-brand">
            <Image
              alt="TVE"
              className="discipline-wheel-logo"
              height={visual.logo?.height || 209}
              loading="eager"
              sizes={`clamp(86px, 30vw, ${visual.logoWidth}px)`}
              src={visual.logo?.src ?? '/rad/logo.png'}
              unoptimized={!visual.logo}
              width={visual.logo?.width || 517}
            />
            <div
              className="discipline-wheel-spokes"
              ref={spokes}
              style={{ '--rotation': `${-position * step}deg` } as CSSProperties}
            >
              {items.map((item, index) => (
                <div
                  className="discipline-wheel-spoke"
                  key={index}
                  style={{ rotate: `${index * step}deg` }}
                >
                  <button
                    aria-current={index === selected ? 'true' : undefined}
                    className="discipline-wheel-label"
                    onClick={(event) => {
                      if (event.timeStamp - lastSwipe.current > 260) choose(index)
                    }}
                    tabIndex={index === selected ? 0 : -1}
                    type="button"
                  >
                    <span>/{item.label}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <p className="discipline-wheel-empty">Er staan nog geen woorden op het rad.</p>
      )}
    </main>
  )
}
