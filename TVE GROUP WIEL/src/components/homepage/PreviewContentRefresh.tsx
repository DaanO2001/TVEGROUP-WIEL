'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function PreviewContentRefresh() {
  const router = useRouter()

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return

    const refreshVisiblePreview = () => {
      if (document.visibilityState === 'visible') {
        router.refresh()
      }
    }

    const interval = window.setInterval(refreshVisiblePreview, 5000)
    window.addEventListener('focus', refreshVisiblePreview)
    document.addEventListener('visibilitychange', refreshVisiblePreview)

    return () => {
      window.clearInterval(interval)
      window.removeEventListener('focus', refreshVisiblePreview)
      document.removeEventListener('visibilitychange', refreshVisiblePreview)
    }
  }, [router])

  return null
}
