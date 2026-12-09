'use client'

import { getTranslation } from '@payloadcms/translations'
import {
  Pill,
  PopupList,
  SectionTitle,
  useConfig,
  useField,
  useRowLabel,
  useTranslation,
} from '@payloadcms/ui'
import type { BlockRowLabelClientProps } from 'payload'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function PageBlockLabel({ readOnly }: BlockRowLabelClientProps) {
  const { data, path, rowNumber } = useRowLabel<{ blockType?: string }>()
  const blockType = data?.blockType ?? ''
  const { value, setValue, disabled } = useField<boolean | null>({ path: `${path}.enabled` })
  const visible = value !== false
  const { getEntityConfig } = useConfig()
  const { i18n } = useTranslation()
  const labelRef = useRef<HTMLSpanElement>(null)
  const [menuTarget, setMenuTarget] = useState<Element | null>(null)
  const layout = getEntityConfig({ collectionSlug: 'pages' }).fields.find(
    (field) => field.type === 'blocks',
  )
  const block =
    layout?.type === 'blocks' &&
    layout.blocks.find((candidate) => typeof candidate !== 'string' && candidate.slug === blockType)
  const thumbnail = typeof block === 'object' ? block.admin?.images?.thumbnail : undefined
  const thumbnailURL = typeof thumbnail === 'string' ? thumbnail : thumbnail?.url
  useEffect(() => {
    const header = labelRef.current
      ?.closest('.blocks-field__row')
      ?.querySelector(':scope > .collapsible__toggle-wrap')
    if (!header) return

    // Payload beta.11 has no block menu slot. Locate this row's native menu through its trigger.
    const locateMenu = () => {
      const trigger = header.querySelector<HTMLButtonElement>('.array-actions__button')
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
      {thumbnailURL ? (
        <img alt="" className="blocks-field__block-thumbnail" src={thumbnailURL} />
      ) : null}
      <span
        className="blocks-field__block-number"
        data-block-hidden={!visible || undefined}
        ref={labelRef}
      >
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
      {menuTarget &&
        createPortal(
          <div data-popup-prevent-close role="none">
            <PopupList.MenuItem>
              <PopupList.Button
                ariaChecked={visible}
                className="block-visibility-toggle"
                disabled={readOnly || disabled}
                icon={<span aria-hidden="true" className="block-visibility-toggle__track" />}
                onClick={() => setValue(!visible)}
                role="menuitemcheckbox"
              >
                {visible ? 'Zichtbaar' : 'Verborgen'}
              </PopupList.Button>
            </PopupList.MenuItem>
          </div>,
          menuTarget,
        )}
    </>
  )
}
