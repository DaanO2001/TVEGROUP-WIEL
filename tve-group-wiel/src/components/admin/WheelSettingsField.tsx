'use client'

import { Collapsible, ErrorPill, useField, useTranslation } from '@payloadcms/ui'
import type { CollapsibleFieldClientProps } from 'payload'
import { useId } from 'react'

import { wheelRotationSpeed } from '@/lib/wheel'
import { WheelSettingsLabel } from './WheelLabels'

export function WheelSettingsField({ parentPath, readOnly }: CollapsibleFieldClientProps) {
  const { disabled, errorMessage, setValue, showError, value } = useField<number | null>({
    path: parentPath ? `${parentPath}.rotationSpeed` : 'rotationSpeed',
  })
  const { i18n } = useTranslation()
  const inputId = useId()
  const errorId = `${inputId}-error`
  const speed = value ?? wheelRotationSpeed.default

  return (
    <div className="field-type collapsible-field wheel-settings">
      <Collapsible
        className="collapsible-field__collapsible"
        collapsibleStyle={showError ? 'error' : 'default'}
        disableToggleIndicator
        hasContentRegion
        header={
          <div className="collapsible-field__row-label-wrap">
            <WheelSettingsLabel />
            {showError && <ErrorPill count={1} i18n={i18n} withMessage />}
          </div>
        }
        initCollapsed
      >
        <div className="wheel-speed-control">
          <div className="wheel-speed-control__label">
            <label htmlFor={inputId}>Draaisnelheid</label>
            <output htmlFor={inputId}>{speed}%</output>
          </div>
          <input
            aria-describedby={showError ? errorId : undefined}
            aria-invalid={showError || undefined}
            aria-valuetext={`${speed}%`}
            disabled={readOnly || disabled}
            id={inputId}
            max={wheelRotationSpeed.max}
            min={wheelRotationSpeed.min}
            onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
            type="range"
            value={speed}
          />
          {showError && (
            <p id={errorId} role="alert">
              {errorMessage}
            </p>
          )}
        </div>
      </Collapsible>
    </div>
  )
}
