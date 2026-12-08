'use client'

import { PopupList, useConfig, useDocumentInfo } from '@payloadcms/ui'

export function PageHistoryMenuItem() {
  const { config } = useConfig()
  const { id } = useDocumentInfo()
  if (!id) return null

  const href = `${config.routes.admin}/collections/pages/${encodeURIComponent(id)}/versions`
  return <PopupList.Button href={href}>Versiegeschiedenis</PopupList.Button>
}
