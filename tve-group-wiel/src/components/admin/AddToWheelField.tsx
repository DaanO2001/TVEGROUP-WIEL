'use client'

import { Switch, useField } from '@payloadcms/ui'
import type { CheckboxFieldClientProps } from 'payload'

export function AddToWheelField({ path, readOnly }: CheckboxFieldClientProps) {
  const { value, setValue, disabled } = useField<boolean>({ path })

  return (
    <div className="page-wheel-switch">
      <Switch
        checked={value === true}
        disabled={readOnly || disabled}
        label="Automatisch toevoegen aan het rad"
        onChange={setValue}
      />
      <p>De pagina verschijnt op het rad zodra je haar publiceert.</p>
    </div>
  )
}
