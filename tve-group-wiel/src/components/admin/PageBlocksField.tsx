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

  const allowedBlocks = field.blocks.filter(
    (block) =>
      !Array.isArray(filter) || filter.includes(typeof block === 'string' ? block : block.slug),
  )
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
                addFieldRow({ blockType, path, schemaPath: schemaPath ?? field.name })
                closeModal(drawer)
              }}
            />
          </Drawer>
        </>
      )}
    </div>
  )
}
