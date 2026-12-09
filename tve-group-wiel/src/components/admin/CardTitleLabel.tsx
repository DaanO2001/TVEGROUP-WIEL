'use client'

import { useRowLabel } from '@payloadcms/ui'

export function CardTitleLabel() {
  const { data } = useRowLabel<{ title?: string | null }>()

  return <span className="row-label">{data?.title?.trim() || 'Nieuwe kaart'}</span>
}
