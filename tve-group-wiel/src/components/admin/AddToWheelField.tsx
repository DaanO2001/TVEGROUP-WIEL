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
        label="Tonen op het rad"
        onChange={setValue}
      />
      <p>Na publicatie bepaalt deze schakelaar of de pagina op het rad staat.</p>
    </div>
  )
}
