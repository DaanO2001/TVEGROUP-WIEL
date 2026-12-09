'use client'

import {
  BlockSelector,
  BlocksField,
  CirclePlusIcon,
  Drawer,
  DrawerToggler,
  useForm,
  useFormFields,
  useFormInitializing,
  useModal,
  usePathname,
} from '@payloadcms/ui'
import type { BlocksFieldClientProps } from 'payload'
import { useId, useLayoutEffect, useRef } from 'react'

import { retiredLayeredCase } from '@/lib/sales-layouts'

export function PageBlocksField(props: BlocksFieldClientProps) {
  const { field, path, readOnly, schemaPath } = props
  const pathname = usePathname()
  const initializing = useFormInitializing()
  const rows = useFormFields(([fields]) => fields[path]?.rows)
  const dispatchFields = useFormFields(([, dispatch]) => dispatch)
  const filter = useFormFields(([fields]) => fields[path]?.filterOptions)
  const { addFieldRow, disabled } = useForm()
  const { closeModal } = useModal()
  const drawer = useId()
  const openedPath = useRef<string | null>(null)
  const pendingRows = useRef(new Set<string>())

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

  useLayoutEffect(() => {
    if (!rows || !pendingRows.current.size) return

    let changed = false
    const updatedRows = rows.map((row) => {
      if (!row.id || row.isLoading || !pendingRows.current.delete(row.id) || !row.collapsed) {
        return row
      }
      changed = true
      return { ...row, collapsed: false }
    })
    if (changed) dispatchFields({ type: 'SET_ROW_COLLAPSED', path, updatedRows })
  }, [dispatchFields, path, rows])

  const allowedBlocks = field.blocks.filter((block) => {
    const slug = typeof block === 'string' ? block : block.slug
    return slug !== retiredLayeredCase && (!Array.isArray(filter) || filter.includes(slug))
  })
  const canAdd = !readOnly && (!field.maxRows || (rows?.length ?? 0) < field.maxRows)

  return (
    <div className="page-block-editor">
      <BlocksField {...props} />
      {canAdd && (
        <>
          <DrawerToggler
            className="page-editor-add-block"
            disabled={disabled || initializing}
            slug={drawer}
          >
            <CirclePlusIcon />
            Voeg blok toe
          </DrawerToggler>
          <Drawer slug={drawer} title="Voeg blok toe">
            <BlockSelector
              blocks={allowedBlocks}
              onSelect={(blockType) => {
                const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) =>
                  byte.toString(16).padStart(2, '0'),
                ).join('')
                pendingRows.current.add(id)
                addFieldRow({
                  blockType,
                  path,
                  schemaPath: schemaPath ?? field.name,
                  subFieldState: { id: { initialValue: id, value: id, valid: true } },
                })
                closeModal(drawer)
              }}
            />
          </Drawer>
        </>
      )}
    </div>
  )
}
