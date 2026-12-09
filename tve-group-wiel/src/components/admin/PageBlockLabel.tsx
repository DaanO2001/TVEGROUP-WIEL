'use client'

import { getTranslation } from '@payloadcms/translations'
import {
  Drawer,
  DrawerContentContainer,
  Pill,
  PopupList,
  RenderFields,
  SectionTitle,
  useConfig,
  useDrawerSlug,
  useModal,
  useRowLabel,
  useTranslation,
} from '@payloadcms/ui'
import type { BlockRowLabelClientProps } from 'payload'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function PageBlockLabel({ readOnly }: BlockRowLabelClientProps) {
  const { data, path, rowNumber } = useRowLabel<{ blockType?: string }>()
  const blockType = data?.blockType ?? ''
  const { getEntityConfig } = useConfig()
  const { i18n } = useTranslation()
  const { openModal } = useModal()
  const drawer = useDrawerSlug('page-block-settings')
  const labelRef = useRef<HTMLSpanElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [menuTarget, setMenuTarget] = useState<Element | null>(null)
  const layout = getEntityConfig({ collectionSlug: 'pages' }).fields.find(
    (field) => field.type === 'blocks',
  )
  const block =
    layout?.type === 'blocks' &&
    layout.blocks.find((candidate) => typeof candidate !== 'string' && candidate.slug === blockType)
  const settings =
    typeof block === 'object' &&
    block.fields.find(
      (field) =>
        field.type === 'collapsible' && field.admin?.className === 'page-block-settings-fields',
    )

  useEffect(() => {
    const header = labelRef.current
      ?.closest('.blocks-field__row')
      ?.querySelector(':scope > .collapsible__toggle-wrap')
    if (!header) return

    // Payload beta.11 has no block menu slot. Locate this row's native menu through its trigger.
    const locateMenu = () => {
      const trigger = header.querySelector<HTMLButtonElement>('.array-actions__button')
      triggerRef.current = trigger
      const popupID = trigger?.getAttribute('aria-controls')
      const popup = popupID ? document.getElementById(popupID) : null
      setMenuTarget(popup?.querySelector('.popup__scroll-container') ?? null)
    }

    locateMenu()
    const observer = new MutationObserver(locateMenu)
    observer.observe(header, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <span className="blocks-field__block-number" ref={labelRef}>
        {String((rowNumber ?? 0) + 1).padStart(2, '0')}
      </span>
      <Pill
        className={`blocks-field__block-pill blocks-field__block-pill-${blockType}`}
        pillStyle="white"
        size="small"
      >
        {typeof block === 'object'
          ? getTranslation(block.labels?.singular ?? blockType, i18n)
          : blockType}
      </Pill>
      <SectionTitle path={`${path}.blockName`} readOnly={Boolean(readOnly)} />
      {menuTarget && settings && settings.type === 'collapsible' && (
        <>
          {createPortal(
            <PopupList.MenuItem>
              <PopupList.Button
                onClick={() => {
                  triggerRef.current?.click()
                  openModal(drawer)
                }}
              >
                Blokinstellingen
              </PopupList.Button>
            </PopupList.MenuItem>,
            menuTarget,
          )}
          <Drawer slug={drawer} title="Blokinstellingen">
            <DrawerContentContainer>
              <RenderFields
                fields={settings.fields}
                forceRender
                parentIndexPath=""
                parentPath={path}
                parentSchemaPath={`layout${blockType}`}
                permissions={true}
                readOnly={Boolean(readOnly)}
              />
            </DrawerContentContainer>
          </Drawer>
        </>
      )}
    </>
  )
}
