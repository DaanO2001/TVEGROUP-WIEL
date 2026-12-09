'use client'

import { FieldDescription, FieldError, FieldLabel, useField } from '@payloadcms/ui'
import type { SelectFieldClientProps } from 'payload'
import { useRef } from 'react'

import { COMPANY_COLOR_OPTIONS } from '@/lib/company-colors'

import './BrandColorField.css'

export function BrandColorPresetField({
  field,
  path: pathFromProps,
  readOnly,
}: SelectFieldClientProps) {
  const {
    disabled: fieldDisabled,
    errorMessage,
    path,
    setValue,
    showError,
    value,
  } = useField<string>({
    potentiallyStalePath: pathFromProps,
  })
  const disabled = Boolean(readOnly || fieldDisabled)
  const dropdownRef = useRef<HTMLDetailsElement>(null)
  const selectedOption = COMPANY_COLOR_OPTIONS.find((option) => option.value === value)
  const colorPath = path.replace(/accentColorPreset$/, 'accentColor')
  const {
    disabled: colorDisabled,
    setValue: setColorValue,
    value: customColorValue,
  } = useField<string>({ path: colorPath })
  const customColor = /^#[0-9a-f]{6}$/i.test(customColorValue ?? '') ? customColorValue : '#EA6611'
  const description =
    typeof field.admin?.description === 'string' ? field.admin.description : undefined

  return (
    <div className="brand-color-field">
      <FieldLabel label={field.label} path={path} required={field.required} />
      <details className="brand-color-select" ref={dropdownRef}>
        <summary
          aria-disabled={disabled}
          onClick={(event) => {
            if (disabled) event.preventDefault()
          }}
        >
          <span
            aria-hidden="true"
            className="brand-color-dot"
            style={{ backgroundColor: selectedOption?.color ?? customColor }}
          />
          <span>{selectedOption?.label ?? 'Aangepaste kleur'}</span>
          <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 18 18" width="18">
            <path d="m5 7 4 4 4-4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
          </svg>
        </summary>
        <div aria-label="Bedrijfskleur" className="brand-color-options">
          {COMPANY_COLOR_OPTIONS.filter((option) => option.value !== value).map((option) => (
            <button
              disabled={disabled}
              key={option.value}
              onClick={() => {
                setValue(option.value)
                dropdownRef.current?.removeAttribute('open')
              }}
              type="button"
            >
              <span
                aria-hidden="true"
                className="brand-color-dot"
                style={{ background: option.color }}
              />
              <span>{option.label}</span>
            </button>
          ))}
          <div className="brand-color-custom-option">
            <button
              aria-pressed={!value || value === 'custom'}
              disabled={disabled}
              onClick={() => setValue('custom')}
              type="button"
            >
              <span
                aria-hidden="true"
                className="brand-color-dot"
                style={{ backgroundColor: customColor }}
              />
              <span>Aangepaste kleur</span>
              {!value || value === 'custom' ? <span aria-hidden="true">✓</span> : null}
            </button>
            <label className="inline-color-picker">
              <input
                aria-label="Kies een aangepaste kleur"
                disabled={disabled || colorDisabled}
                onChange={(event) => {
                  setColorValue(event.target.value.toUpperCase())
                  setValue('custom')
                }}
                onClick={() => setValue('custom')}
                type="color"
                value={customColor}
              />
              <span>{customColor.toUpperCase()}</span>
            </label>
          </div>
        </div>
      </details>
      {description ? <FieldDescription description={description} path={path} /> : null}
      <FieldError message={errorMessage} path={path} showError={showError} />
    </div>
  )
}
