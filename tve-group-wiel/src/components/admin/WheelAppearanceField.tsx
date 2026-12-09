'use client'

import {
  Collapsible,
  ErrorPill,
  RenderFields,
  useField,
  useTranslation,
  WatchChildErrors,
} from '@payloadcms/ui'
import type { CollapsibleFieldClientProps } from 'payload'
import { useState } from 'react'

import { WheelAppearanceLabel } from './WheelLabels'

export function WheelAppearanceField({
  field,
  indexPath = '',
  parentPath = '',
  parentSchemaPath = '',
  path,
  permissions,
  readOnly,
}: CollapsibleFieldClientProps) {
  const { disabled } = useField({ path })
  const { i18n } = useTranslation()
  const [errorCount, setErrorCount] = useState(0)

  return (
    <div className="field-type collapsible-field wheel-appearance">
      <WatchChildErrors
        fields={field.fields}
        path={path.split('.').slice(0, -1)}
        setErrorCount={setErrorCount}
      />
      <Collapsible
        className="collapsible-field__collapsible"
        collapsibleStyle={errorCount ? 'error' : 'default'}
        disableToggleIndicator
        hasContentRegion
        header={
          <div className="collapsible-field__row-label-wrap">
            <WheelAppearanceLabel />
            {errorCount > 0 && <ErrorPill count={errorCount} i18n={i18n} withMessage />}
          </div>
        }
        initCollapsed
      >
        <RenderFields
          fields={field.fields}
          parentIndexPath={indexPath}
          parentPath={parentPath}
          parentSchemaPath={parentSchemaPath}
          permissions={permissions ?? {}}
          readOnly={readOnly || disabled}
        />
      </Collapsible>
    </div>
  )
}
