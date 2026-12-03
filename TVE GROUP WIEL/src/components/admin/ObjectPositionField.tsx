'use client'

import { FieldDescription, FieldError, FieldLabel, useField } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'

import './ObjectPositionField.css'

const POSITION_PRESETS = [
  { label: 'Top left', value: 'left top' },
  { label: 'Top center', value: 'center top' },
  { label: 'Top right', value: 'right top' },
  { label: 'Center left', value: 'left center' },
  { label: 'Center', value: 'center' },
  { label: 'Center right', value: 'right center' },
  { label: 'Bottom left', value: 'left bottom' },
  { label: 'Bottom center', value: 'center bottom' },
  { label: 'Bottom right', value: 'right bottom' },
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
  const description =
    typeof field.admin?.description === 'string' ? field.admin.description : undefined

  return (
    <div className="object-position-field">
      <FieldLabel label={field.label} path={path} required={field.required} />
      <div className="object-position-control">
        <div aria-label="Image focus point" className="position-grid" role="group">
          {POSITION_PRESETS.map((preset) => (
            <button
              aria-label={preset.label}
              aria-pressed={value === preset.value}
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
        <div className="position-input-wrap">
          <input
            aria-label="Custom object position"
            disabled={isDisabled}
            list={`${path}-suggestions`}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Bijv. 43% center"
            type="text"
            value={value ?? ''}
          />
          <datalist id={`${path}-suggestions`}>
            {POSITION_PRESETS.map((preset) => (
              <option key={preset.value} value={preset.value}>
                {preset.label}
              </option>
            ))}
            <option value="43% center">43% horizontally, centered vertically</option>
            <option value="50% 30%">Centered horizontally, 30% from the top</option>
          </datalist>
          <small>Kies een ankerpunt of voer zelf percentages in.</small>
        </div>
      </div>
      {description ? <FieldDescription description={description} path={path} /> : null}
      <FieldError message={errorMessage} path={path} showError={showError} />
    </div>
  )
}
