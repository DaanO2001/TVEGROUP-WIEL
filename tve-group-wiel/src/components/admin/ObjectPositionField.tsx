'use client'

import { FieldDescription, FieldError, FieldLabel, useField } from '@payloadcms/ui'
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
  const description =
    typeof field.admin?.description === 'string' ? field.admin.description : undefined

  return (
    <div className="object-position-field">
      <FieldLabel label={field.label} path={path} required={field.required} />
      <div className="object-position-control">
        <div aria-label="Focuspunt van afbeelding" className="position-grid" role="group">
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
            aria-label="Aangepaste afbeeldingspositie"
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
            <option value="43% center">43% horizontaal, verticaal gecentreerd</option>
            <option value="50% 30%">Horizontaal gecentreerd, 30% vanaf boven</option>
          </datalist>
          <small>Kies een ankerpunt of voer zelf percentages in.</small>
        </div>
      </div>
      {description ? <FieldDescription description={description} path={path} /> : null}
      <FieldError message={errorMessage} path={path} showError={showError} />
    </div>
  )
}
