'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'

type WheelItem = { label: string; href?: string }

const PRESENTATION_URL = 'https://presentatie.guyiday.com/'

export function DisciplineWheel({ items }: { items: WheelItem[] }) {
  const router = useRouter()
  const [position, setPosition] = useState(0)
  const gesture = useRef<{ x: number; y: number } | null>(null)
  const lastMove = useRef(-Infinity)
  const lastSwipe = useRef(-Infinity)
  const count = items.length || 1
  const selected = ((position % count) + count) % count
  const step = 360 / count
  const selectedItem = items[selected]

  function choose(index: number) {
    if (index === selected) {
      const href = items[index]?.href
      if (href?.startsWith('/')) router.push(href)
      else if (href) window.location.assign(href)
      return
    }

    const distance = (index - selected + count) % count
    setPosition((previous) => previous + (distance > count / 2 ? distance - count : distance))
  }

  function handleSwipe(event: PointerEvent<HTMLElement>) {
    const start = gesture.current
    gesture.current = null
    if (!start) return

    const x = event.clientX - start.x
    const y = event.clientY - start.y
    const delta = Math.abs(y) >= Math.abs(x) ? y : x
    if (Math.abs(delta) < 38) return

    lastSwipe.current = event.timeStamp
    setPosition((previous) => previous - Math.sign(delta))
  }

  return (
    <main className="discipline-wheel" aria-label="Rad met TVE-disciplines">
      <a
        className="discipline-wheel-return"
        href={PRESENTATION_URL}
        onClick={(event) => {
          if (
            !document.referrer ||
            new URL(document.referrer).origin === window.location.origin ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return
          }
          event.preventDefault()
          window.history.back()
        }}
      >
        ← Terug naar presentatie
      </a>
      {selectedItem ? (
        <>
          <section
            aria-label="Kies een discipline"
            className="discipline-wheel-stage"
            onKeyDown={(event) => {
              if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return
              event.preventDefault()
              const direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1
              setPosition((previous) => previous + direction)
              const next = (selected + direction + count) % count
              event.currentTarget.querySelectorAll('button')[next]?.focus({ preventScroll: true })
            }}
            onPointerDown={(event) => {
              if (event.isPrimary && event.button === 0)
                gesture.current = { x: event.clientX, y: event.clientY }
            }}
            onPointerCancel={() => {
              gesture.current = null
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
            <Image
              alt="TVE"
              className="discipline-wheel-logo"
              height={209}
              src="/rad/logo.png"
              width={517}
            />
            <div
              className="discipline-wheel-spokes"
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
                    /{item.label}
                  </button>
                </div>
              ))}
            </div>
          </section>
          <nav aria-label="Bediening van het rad" className="discipline-wheel-controls">
            <button
              aria-label="Vorige discipline"
              onClick={() => setPosition(position - 1)}
              type="button"
            >
              ←
            </button>
            <button disabled={!selectedItem.href} onClick={() => choose(selected)} type="button">
              {selectedItem.label}
            </button>
            <button
              aria-label="Volgende discipline"
              onClick={() => setPosition(position + 1)}
              type="button"
            >
              →
            </button>
          </nav>
        </>
      ) : (
        <p className="discipline-wheel-empty">Er staan nog geen woorden op het rad.</p>
      )}
    </main>
  )
}
