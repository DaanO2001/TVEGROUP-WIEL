'use client'

import {
  ArrayField,
  UploadField,
  FieldError,
  useConfig,
  useField,
  useForm,
  useFormFields,
} from '@payloadcms/ui'
import type {
  ArrayFieldClientProps,
  SelectFieldClientProps,
  TextFieldClientProps,
  UIFieldClientProps,
  UploadFieldClientProps,
} from 'payload'
import { useEffect, useRef, useState, type PointerEvent } from 'react'

import { Hotspots } from '@/components/sales/SalesInteractions'
import type { Media, SalesHotspotImage } from '@/payload-types'
import { getMediaImageSource } from '@/lib/media-image'
import {
  alignmentStyle,
  clamp,
  compositionNames,
  editorialKeys,
  editorialLayouts,
  focusPosition,
  layerKeys,
  layerStyle,
  layerTransform,
  type LayerTransform,
} from '@/lib/sales-layouts'

import '@/app/(frontend)/sales.css'
import './SalesFields.css'

const parent = (path: string) => path.slice(0, path.lastIndexOf('.'))

function mediaID(value: unknown): number | undefined {
  if (typeof value === 'object' && value !== null && 'id' in value) value = value.id
  if (typeof value === 'object' && value !== null && 'value' in value) value = value.value
  const id = Number(value)
  return Number.isInteger(id) && id > 0 ? id : undefined
}

function useMedia(value: unknown) {
  const id = mediaID(value)
  const { config } = useConfig()
  const [result, setResult] = useState<{ id: number; doc: Media | null }>()
  useEffect(() => {
    if (!id) return
    const controller = new AbortController()
    void fetch(`${config.routes.api}/media/${id}?depth=0`, { signal: controller.signal })
      .then(async (response) => {
        if (response.ok) setResult({ id, doc: (await response.json()) as Media })
        else setResult({ id, doc: null })
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ id, doc: null })
      })
    return () => controller.abort()
  }, [config.routes.api, id])
  return result && result.id === id ? result.doc : undefined
}

function useCanvasFields() {
  const fields = useFormFields(([state]) => state)
  const { dispatchFields, setModified } = useForm()
  return {
    value: <T,>(path: string) => fields[path]?.value as T | undefined,
    rows: (path: string) => fields[path]?.rows ?? [],
    write: (values: Record<string, unknown>) => {
      for (const [path, value] of Object.entries(values)) {
        dispatchFields({ type: 'UPDATE', path, value, valid: true })
      }
      setModified(true)
    },
  }
}

function coordinates(event: PointerEvent, element = event.currentTarget) {
  const bounds = element.getBoundingClientRect()
  return {
    x: Math.round(clamp(((event.clientX - bounds.left) / bounds.width) * 100, 0, 100)),
    y: Math.round(clamp(((event.clientY - bounds.top) / bounds.height) * 100, 0, 100)),
  }
}

function FocusCanvas({
  media,
  position,
  label,
  change,
}: {
  media?: Media | null
  position?: string | null
  label: string
  change?: (position: string) => void
}) {
  const src = getMediaImageSource(media)
  const [x, y] = focusPosition(position).split(' ').map(parseFloat)
  return src ? (
    <div className="sales-field-focus">
      <button
        className="sales-field-focus-canvas"
        type="button"
        aria-label={label}
        disabled={!change}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0 || !change) return
          const point = coordinates(event)
          change(`${point.x}% ${point.y}%`)
        }}
        onKeyDown={(event) => {
          const offsets: Record<string, [number, number]> = {
            ArrowLeft: [-2, 0],
            ArrowRight: [2, 0],
            ArrowUp: [0, -2],
            ArrowDown: [0, 2],
          }
          const offset = offsets[event.key]
          if (!offset || !change) return
          event.preventDefault()
          change(`${clamp(x + offset[0], 0, 100)}% ${clamp(y + offset[1], 0, 100)}%`)
        }}
      >
        <img alt={media?.alt ?? ''} src={src} />
        <span aria-hidden="true" style={{ left: `${x}%`, top: `${y}%` }} />
      </button>
      <p>Klik op het belangrijkste onderdeel van het beeld, of gebruik de pijltjestoetsen.</p>
    </div>
  ) : (
    <p>Kies eerst een afbeelding om het focuspunt in te stellen.</p>
  )
}

export function FocusField({
  path,
  field,
  readOnly,
  imageName = 'image',
}: TextFieldClientProps & { imageName?: string }) {
  const root = parent(path)
  const image = useFormFields(([fields]) => {
    const poster = fields[`${root}.poster`]?.value
    if (poster && fields[`${root}.video`]?.value) return poster
    return fields[`${root}.${imageName}`]?.value
  })
  const media = useMedia(image)
  const { value, setValue, disabled, showError, errorMessage } = useField<string>({ path })
  const label = typeof field.label === 'string' ? field.label : 'Focuspunt'
  return (
    <div className="sales-field">
      <strong>{label}</strong>
      <FocusCanvas
        media={media}
        position={value}
        label={label}
        change={readOnly || disabled ? undefined : setValue}
      />
      <FieldError message={errorMessage} path={path} showError={showError} />
    </div>
  )
}

export function LayoutChoiceField({ path, field, readOnly }: SelectFieldClientProps) {
  const { value, setValue, disabled, showError, errorMessage } = useField<string>({ path })
  const layouts = field.name === 'composition' ? compositionNames : editorialLayouts
  const label = typeof field.label === 'string' ? field.label : 'Indeling'
  return (
    <div className="sales-field">
      <strong>{label}</strong>
      <div className="sales-layout-choices" role="group" aria-label={label}>
        {layouts.map((layout) => (
          <button
            type="button"
            key={layout.value}
            disabled={readOnly || disabled}
            aria-pressed={(value ?? layouts[0].value) === layout.value}
            onClick={() => setValue(layout.value)}
          >
            <img alt="" src={`/admin-previews/${layout.value}.svg`} />
            {layout.label}
          </button>
        ))}
      </div>
      <FieldError message={errorMessage} path={path} showError={showError} />
    </div>
  )
}

export function LayerMediaField({
  index = 0,
  ...props
}: UploadFieldClientProps & { index?: number }) {
  const root = parent(parent(props.path))
  const value = useFormFields(([fields]) => fields[`${root}.composition`]?.value)
  const preset = compositionNames.find((choice) => choice.value === value) ?? compositionNames[0]
  return (
    <UploadField
      {...props}
      field={{ ...props.field, label: preset.slots[index] ?? 'Afbeelding' }}
    />
  )
}

export function EditorialNotice({ path }: UIFieldClientProps) {
  const root = parent(path)
  const { value } = useCanvasFields()
  const variant =
    editorialLayouts.find((layout) => layout.value === value(`${root}.variant`)) ??
    editorialLayouts[0]
  const hidden = editorialKeys
    .slice(variant.slots)
    .filter((key) => mediaID(value(`${root}.${key}.image`)))
  return hidden.length ? (
    <p role="status">
      {hidden.length} ingevulde afbeelding(en) worden in deze variant overgeslagen. Ze blijven
      beschikbaar als je terugwisselt.
    </p>
  ) : null
}

type NumericControl = {
  label: string
  min: number
  max: number
  step?: number
  value: number
  change: (value: number) => void
}

function NumericInput({ label, min, max, step = 1, value, change }: NumericControl) {
  return (
    <label className="sales-field-range">
      <span>
        {label} <span aria-hidden="true">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => change(event.currentTarget.valueAsNumber)}
      />
    </label>
  )
}

export function CompositionEditor({ path, readOnly }: UIFieldClientProps) {
  const root = parent(path)
  const { value, write } = useCanvasFields()
  const preset =
    compositionNames.find((choice) => choice.value === value(`${root}.composition`)) ??
    compositionNames[0]
  const [selected, setSelected] = useState<number | null>(null)
  const stage = useRef<HTMLDivElement>(null)
  const dragging = useRef<{ index: number; offsetX: number; offsetY: number } | null>(null)
  const canvasFields = layerKeys.map((key, index) => {
    const prefix = `${root}.${key}`
    return {
      prefix,
      media: value(`${prefix}.image`),
      focus: value<string>(`${prefix}.focus`),
      transform: layerTransform(preset.value, index, {
        x: value(`${prefix}.x`),
        y: value(`${prefix}.y`),
        width: value(`${prefix}.width`),
        rotation: value(`${prefix}.rotation`),
        order: value(`${prefix}.order`),
      }),
    }
  })
  const active = selected === null ? undefined : canvasFields[selected]
  const activeMedia = useMedia(active?.media)
  const update = (index: number, patch: Partial<LayerTransform>) =>
    write(
      Object.fromEntries(
        Object.entries(patch).map(([field, next]) => [
          `${canvasFields[index].prefix}.${field}`,
          next,
        ]),
      ),
    )

  return (
    <details className="sales-field">
      <summary>Afbeeldingen finetunen</summary>
      <div
        className={`sales-composition sales-composition-${preset.value} sales-field-composition`}
        ref={stage}
        onPointerMove={(event) => {
          if (!dragging.current || readOnly) return
          const { index, offsetX, offsetY } = dragging.current
          const point = coordinates(event)
          update(index, {
            x: clamp(point.x + offsetX, 0, 100),
            y: clamp(point.y + offsetY, 0, 100),
          })
        }}
        onPointerUp={() => {
          dragging.current = null
        }}
        onPointerCancel={() => {
          dragging.current = null
        }}
      >
        {canvasFields.map((layer, index) => (
          <LayerPreview
            key={layer.prefix}
            mediaValue={layer.media}
            className={`sales-layer-${index}`}
            selected={index === selected}
            label={preset.slots[index]}
            style={layerStyle(layer.transform)}
            focus={layer.focus}
            onSelect={() => setSelected(index)}
            onPointerDown={(event) => {
              if (readOnly || !event.isPrimary || event.button !== 0 || !stage.current) return
              setSelected(index)
              const point = coordinates(event, stage.current)
              dragging.current = {
                index,
                offsetX: layer.transform.x - point.x,
                offsetY: layer.transform.y - point.y,
              }
              event.currentTarget.setPointerCapture(event.pointerId)
            }}
          />
        ))}
      </div>
      <div className="sales-field-actions">
        {preset.slots.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          disabled={readOnly}
          onClick={() =>
            write(
              Object.fromEntries(
                canvasFields.flatMap(({ prefix }) =>
                  ['x', 'y', 'width', 'rotation', 'order', 'focus'].map((key) => [
                    `${prefix}.${key}`,
                    key === 'focus' ? '50% 50%' : null,
                  ]),
                ),
              ),
            )
          }
        >
          Herstel compositie
        </button>
      </div>
      {active && selected !== null && !readOnly && (
        <>
          <div className="sales-field-ranges">
            <NumericInput
              label="Grootte"
              min={12}
              max={95}
              value={active.transform.width}
              change={(width) => update(selected, { width })}
            />
            <NumericInput
              label="Rotatie"
              min={-18}
              max={18}
              value={active.transform.rotation}
              change={(rotation) => update(selected, { rotation })}
            />
          </div>
          <div className="sales-field-actions">
            <button
              type="button"
              onClick={() =>
                update(selected, {
                  order: Math.min(
                    20,
                    Math.max(...canvasFields.map((layer) => layer.transform.order)) + 1,
                  ),
                })
              }
            >
              Naar voren
            </button>
            <button
              type="button"
              onClick={() =>
                update(selected, {
                  order: Math.max(
                    0,
                    Math.min(...canvasFields.map((layer) => layer.transform.order)) - 1,
                  ),
                })
              }
            >
              Naar achteren
            </button>
          </div>
          <FocusCanvas
            media={activeMedia}
            position={active.focus}
            label="Focuspunt beeldlaag"
            change={(focus) => write({ [`${active.prefix}.focus`]: focus })}
          />
          <details>
            <summary>Geavanceerd</summary>
            <div className="sales-field-ranges">
              <NumericInput
                label="Horizontaal"
                min={0}
                max={100}
                value={active.transform.x}
                change={(x) => update(selected, { x })}
              />
              <NumericInput
                label="Verticaal"
                min={0}
                max={100}
                value={active.transform.y}
                change={(y) => update(selected, { y })}
              />
            </div>
          </details>
        </>
      )}
    </details>
  )
}

function LayerPreview({
  mediaValue,
  className,
  selected,
  label,
  style,
  focus,
  onSelect,
  onPointerDown,
}: {
  mediaValue: unknown
  className: string
  selected: boolean
  label: string
  style: React.CSSProperties
  focus?: string
  onSelect: () => void
  onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void
}) {
  const media = useMedia(mediaValue)
  const src = getMediaImageSource(media)
  return (
    <button
      className={`sales-layer ${className}`}
      type="button"
      aria-label={label}
      aria-pressed={selected}
      style={style}
      onClick={onSelect}
      onPointerDown={onPointerDown}
    >
      {src ? (
        <img src={src} alt="" style={{ objectPosition: focusPosition(focus) }} />
      ) : (
        <span>{label}</span>
      )}
    </button>
  )
}

export function AlignmentEditor({ path, readOnly }: UIFieldClientProps) {
  const root = parent(path)
  const { value, write } = useCanvasFields()
  const before = useMedia(value(`${root}.before`))
  const after = useMedia(value(`${root}.after`))
  const [position, setPosition] = useState(50)
  const [side, setSide] = useState<'before' | 'after'>('before')
  const alignment = (key: string) => ({
    x: value<number>(`${root}.${key}Alignment.x`) ?? 0,
    y: value<number>(`${root}.${key}Alignment.y`) ?? 0,
    zoom: value<number>(`${root}.${key}Alignment.zoom`) ?? 1,
  })
  const update = (key: string, next: number) => write({ [`${root}.${side}Alignment.${key}`]: next })
  const active = alignment(side)
  const ratio = value<string>(`${root}.ratio`) ?? '16:9'

  return (
    <details className="sales-field">
      <summary>Afbeeldingen uitlijnen</summary>
      {!before || !after ? (
        <p>Kies een voor- en na-afbeelding om ze uit te lijnen.</p>
      ) : (
        <>
          <div
            className="sales-comparison sales-field-comparison"
            style={
              {
                aspectRatio: ratio.replace(':', '/'),
                '--split': `${position}%`,
              } as React.CSSProperties
            }
          >
            <div className="sales-frame">
              <img
                alt={after.alt}
                src={getMediaImageSource(after)}
                style={alignmentStyle(alignment('after'))}
              />
            </div>
            <div className="sales-frame sales-comparison-before">
              <img
                alt={before.alt}
                src={getMediaImageSource(before)}
                style={alignmentStyle(alignment('before'))}
              />
            </div>
            <span className="sales-comparison-rule" aria-hidden="true">
              <span>↔</span>
            </span>
            <input
              aria-label="Vergelijk de uitlijning"
              type="range"
              min={0}
              max={100}
              value={position}
              onChange={(event) => setPosition(event.target.valueAsNumber)}
            />
          </div>
          {!readOnly && (
            <>
              <div className="sales-field-actions">
                <button
                  type="button"
                  aria-pressed={side === 'before'}
                  onClick={() => setSide('before')}
                >
                  Voor-afbeelding
                </button>
                <button
                  type="button"
                  aria-pressed={side === 'after'}
                  onClick={() => setSide('after')}
                >
                  Na-afbeelding
                </button>
                <button
                  type="button"
                  onClick={() =>
                    write({
                      [`${root}.${side}Alignment.x`]: 0,
                      [`${root}.${side}Alignment.y`]: 0,
                      [`${root}.${side}Alignment.zoom`]: 1,
                    })
                  }
                >
                  Herstel uitlijning
                </button>
              </div>
              <div className="sales-field-ranges">
                <NumericInput
                  label="Horizontaal verschuiven"
                  min={-50}
                  max={50}
                  value={active.x}
                  change={(x) => update('x', x)}
                />
                <NumericInput
                  label="Verticaal verschuiven"
                  min={-50}
                  max={50}
                  value={active.y}
                  change={(y) => update('y', y)}
                />
                <NumericInput
                  label="Inzoomen"
                  min={1}
                  max={3}
                  step={0.05}
                  value={active.zoom}
                  change={(zoom) => update('zoom', zoom)}
                />
              </div>
            </>
          )}
        </>
      )}
    </details>
  )
}

type HotspotPoint = NonNullable<SalesHotspotImage['items']>[number]

function HotspotPreview({
  image,
  points,
}: {
  image: Media
  points: (HotspotPoint & { media: unknown })[]
}) {
  const { config } = useConfig()
  const ids = [
    ...new Set(points.map((point) => mediaID(point.media)).filter((id) => id !== undefined)),
  ].join(',')
  const [detailImages, setDetailImages] = useState<Record<number, Media>>({})

  useEffect(() => {
    if (!ids) return
    const controller = new AbortController()
    void Promise.all(
      ids.split(',').map(async (id) => {
        const response = await fetch(`${config.routes.api}/media/${id}?depth=0`, {
          signal: controller.signal,
        })
        return response.ok ? ([id, (await response.json()) as Media] as const) : null
      }),
    )
      .then((entries) =>
        setDetailImages(Object.fromEntries(entries.filter((entry) => entry !== null))),
      )
      .catch(() => undefined)
    return () => controller.abort()
  }, [config.routes.api, ids])

  return (
    <section aria-label="Hotspotvoorbeeld" className="sales-block">
      <Hotspots
        block={{
          blockType: 'hotspotImage',
          image,
          items: points.map(({ media, ...point }) => ({
            ...point,
            image: detailImages[mediaID(media) ?? 0],
          })),
        }}
      />
    </section>
  )
}

export function HotspotField(props: ArrayFieldClientProps) {
  const { path, readOnly, schemaPath } = props
  const root = parent(path)
  const { value, rows, write } = useCanvasFields()
  const { addFieldRow, dispatchFields } = useForm()
  const image = useMedia(value(`${root}.image`))
  const source = getMediaImageSource(image)
  const [selected, setSelected] = useState<string | null>(null)
  const [placing, setPlacing] = useState(false)
  const [testing, setTesting] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const moving = useRef(false)
  const points = rows(path).map((row, index) => ({
    id: row.id,
    title: value<string>(`${path}.${index}.title`),
    displayTitle: value<string>(`${path}.${index}.displayTitle`),
    description: value<string>(`${path}.${index}.description`),
    media: value(`${path}.${index}.image`),
    accentColor: value<string>(`${path}.${index}.accentColor`),
    accentColorPreset: value<string>(
      `${path}.${index}.accentColorPreset`,
    ) as HotspotPoint['accentColorPreset'],
    icon: value<HotspotPoint['icon']>(`${path}.${index}.icon`),
    linkURL: value<string>(`${path}.${index}.linkURL`),
    visible: value<boolean>(`${path}.${index}.visible`),
    x: value<number>(`${path}.${index}.x`) ?? 50,
    y: value<number>(`${path}.${index}.y`) ?? 50,
  }))
  const selectedIndex = points.findIndex((point) => point.id === selected)
  function select(index: number) {
    setSelected(points[index].id ?? null)
    dispatchFields({
      type: 'SET_ROW_COLLAPSED',
      path,
      updatedRows: rows(path).map((row, rowIndex) =>
        rowIndex === index ? { ...row, collapsed: false } : row,
      ),
    })
  }
  function change(index: number, x: number, y: number) {
    write({ [`${path}.${index}.x`]: x, [`${path}.${index}.y`]: y })
  }

  return (
    <>
      <div className="sales-field">
        <div className="sales-field-actions">
          <button
            type="button"
            disabled={readOnly || !source || testing}
            aria-pressed={placing}
            onClick={() => setPlacing(!placing)}
          >
            Hotspot toevoegen
          </button>
          <button
            type="button"
            aria-pressed={testing}
            disabled={!source}
            onClick={() => {
              setTesting(!testing)
              setPlacing(false)
            }}
          >
            {testing ? 'Verder bewerken' : 'Test hotspots'}
          </button>
        </div>
        {placing && <p role="status">Klik op de afbeelding om een hotspot te plaatsen.</p>}
        {!source && <p>Kies eerst de hoofdafbeelding.</p>}
        {testing && image ? (
          <HotspotPreview image={image} points={points} />
        ) : (
          source && (
            <div
              className={`sales-field-hotspots ${placing ? 'sales-field-placing' : ''}`}
              ref={stage}
              onPointerDown={(event) => {
                if (!placing || !event.isPrimary || event.button !== 0 || readOnly) return
                const { x, y } = coordinates(event)
                const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) =>
                  byte.toString(16).padStart(2, '0'),
                ).join('')
                const fields = { id, x, y, visible: true }
                addFieldRow({
                  path,
                  schemaPath: schemaPath ?? 'items',
                  rowIndex: points.length,
                  subFieldState: Object.fromEntries(
                    Object.entries(fields).map(([key, data]) => [
                      key,
                      { initialValue: data, value: data, valid: true },
                    ]),
                  ),
                })
                setSelected(id)
                setPlacing(false)
              }}
              onPointerMove={(event) => {
                if (!moving.current || selectedIndex < 0 || readOnly) return
                const { x, y } = coordinates(event)
                change(selectedIndex, x, y)
              }}
              onPointerCancel={() => {
                moving.current = false
              }}
              onPointerUp={() => {
                moving.current = false
              }}
            >
              <img src={source} alt={image?.alt ?? ''} />
              {points.map((point, index) => (
                <button
                  type="button"
                  key={point.id ?? index}
                  aria-label={point.title || `Hotspot ${index + 1}`}
                  aria-pressed={index === selectedIndex}
                  style={{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                    opacity: point.visible === false ? 0.45 : 1,
                  }}
                  className="sales-field-marker"
                  onClick={() => {
                    if (!placing) select(index)
                  }}
                  onPointerDown={(event) => {
                    if (placing || readOnly || !event.isPrimary || event.button !== 0) return
                    event.stopPropagation()
                    select(index)
                    moving.current = true
                    event.currentTarget.setPointerCapture(event.pointerId)
                  }}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          )
        )}
        {!testing && selectedIndex >= 0 && !readOnly && (
          <div className="sales-field-ranges">
            <NumericInput
              label="Hotspot horizontaal"
              min={0}
              max={100}
              value={points[selectedIndex].x}
              change={(x) => change(selectedIndex, x, points[selectedIndex].y)}
            />
            <NumericInput
              label="Hotspot verticaal"
              min={0}
              max={100}
              value={points[selectedIndex].y}
              change={(y) => change(selectedIndex, points[selectedIndex].x, y)}
            />
          </div>
        )}
        {points.length > 0 && !testing && (
          <div className="sales-field-actions" aria-label="Kies een hotspot">
            {points.map((point, index) => (
              <button
                key={point.id ?? index}
                type="button"
                aria-pressed={index === selectedIndex}
                onClick={() => select(index)}
              >
                {point.title || `Hotspot ${index + 1}`}
                {point.visible === false ? ' · Verborgen' : ''}
              </button>
            ))}
          </div>
        )}
      </div>
      <ArrayField {...props} />
    </>
  )
}

export function GalleryImagesField(props: ArrayFieldClientProps) {
  const { path, readOnly, schemaPath } = props
  const collectionPath = `${parent(path)}.images`
  const { value, rows, write } = useCanvasFields()
  const { addFieldRow } = useForm()
  const selected = (value<unknown[]>(collectionPath) ?? [])
    .map(mediaID)
    .filter((id) => id !== undefined)
  const length = rows(path).length
  return (
    <>
      {selected.length > 0 && !readOnly && (
        <div className="sales-field-actions">
          <button
            type="button"
            onClick={() => {
              const present = new Set(
                rows(path).map((_, index) => mediaID(value(`${path}.${index}.image`))),
              )
              selected
                .filter((id) => !present.has(id))
                .forEach((id, index) => {
                  addFieldRow({
                    path,
                    schemaPath: schemaPath ?? 'items',
                    rowIndex: length + index,
                    subFieldState: { image: { initialValue: id, value: id, valid: true } },
                  })
                })
              write({ [collectionPath]: [] })
            }}
          >
            Voeg selectie toe aan bewerkbare beelden
          </button>
        </div>
      )}
      <ArrayField {...props} />
    </>
  )
}
