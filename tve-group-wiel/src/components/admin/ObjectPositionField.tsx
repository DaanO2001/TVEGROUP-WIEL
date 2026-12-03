'use client'

import { FieldError, useField } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'

import './ObjectPositionField.css'

const POSITION_PRESETS = [
  { label: 'Linksboven', value: 'left top' },
  { label: 'Midden boven', value: 'center top' },
  { label: 'Rechtsboven', value: 'right top' },
  { label: 'Midden links', value: 'left center' },
  { label: 'Midden', value: 'center' },
  { label: 'Midden rechts', value: 'right center' },
  { label: 'Linksonder', value: 'left bottom' },
  { label: 'Midden onder', value: 'center bottom' },
  { label: 'Rechtsonder', value: 'right bottom' },
] as const

export function ObjectPositionField({
  field,
  path: pathFromProps,
  readOnly,
}: TextFieldClientProps) {
  const { disabled, errorMessage, path, setValue, showError, value } = useField<string>({
    potentiallyStalePath: pathFromProps,
  })
  const isDisabled = Boolean(readOnly || disabled)
  const label = typeof field.label === 'string' ? field.label : 'Afbeeldingspositie'
  const position = value || 'center'
  const selectedPosition = POSITION_PRESETS.find((preset) => preset.value === position)

  return (
    <div className="object-position-field">
      <details>
        <summary>
          {label} · {selectedPosition?.label ?? 'Aangepast'}
        </summary>
        <div aria-label={label} className="position-grid" role="group">
          {POSITION_PRESETS.map((preset) => (
            <button
              aria-label={preset.label}
              aria-pressed={position === preset.value}
              disabled={isDisabled}
              key={preset.value}
              onClick={() => setValue(preset.value)}
              title={preset.label}
              type="button"
            >
              <span />
            </button>
          ))}
        </div>
      </details>
      <FieldError message={errorMessage} path={path} showError={showError} />
    </div>
  )
}
