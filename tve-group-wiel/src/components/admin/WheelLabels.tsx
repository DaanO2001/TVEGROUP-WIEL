'use client'

import { useRowLabel } from '@payloadcms/ui'

export function WheelWordLabel() {
  const { data } = useRowLabel<{ label?: string | null }>()

  return <span className="wheel-word-label">{data?.label?.trim() || 'Nieuw woord'}</span>
}

export function WheelAppearanceLabel() {
  return (
    <>
      <span className="sr-only">Uiterlijk</span>
      <svg
        aria-hidden="true"
        fill="none"
        height="22"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
        width="22"
      >
        <path d="M12 3a9 9 0 1 0 0 18h1.5a1.5 1.5 0 0 0 1.1-2.5 1.5 1.5 0 0 1 1.1-2.5H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10Z" />
        <path d="M7.5 12h.01M10 7.5h.01M14.5 7.5h.01M17.5 11h.01" strokeWidth="2.6" />
      </svg>
    </>
  )
}
