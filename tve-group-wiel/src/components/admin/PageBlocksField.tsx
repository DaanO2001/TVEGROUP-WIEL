'use client'

import { BlocksField, useFormFields, useFormInitializing, usePathname } from '@payloadcms/ui'
import type { BlocksFieldClientProps } from 'payload'
import { useLayoutEffect, useRef } from 'react'

export function PageBlocksField(props: BlocksFieldClientProps) {
  const { path } = props
  const pathname = usePathname()
  const initializing = useFormInitializing()
  const rows = useFormFields(([fields]) => fields[path]?.rows)
  const dispatchFields = useFormFields(([, dispatch]) => dispatch)
  const openedPath = useRef<string | null>(null)

  useLayoutEffect(() => {
    if (initializing || !rows || openedPath.current === pathname) return

    openedPath.current = pathname
    if (rows.some((row) => row.collapsed !== true)) {
      dispatchFields({
        type: 'SET_ALL_ROWS_COLLAPSED',
        path,
        updatedRows: rows.map((row) => ({ ...row, collapsed: true })),
      })
    }
  }, [dispatchFields, initializing, path, pathname, rows])

  return <BlocksField {...props} />
}
