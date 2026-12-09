export const retiredLayeredCase = 'layeredCase'

export const editorialLayouts = [
  { value: 'feature', label: 'Hoofdbeeld en twee details', slots: 3 },
  { value: 'story', label: 'Twee beelden en een groot tekstvlak', slots: 2 },
  { value: 'panorama', label: 'Panorama met drie details', slots: 4 },
  { value: 'magazine', label: 'Asymmetrisch magazine', slots: 3 },
] as const

export type LayerTransform = {
  x: number
  y: number
  width: number
  rotation: number
  order: number
}
export type ImageAlignment = { x?: number | null; y?: number | null; zoom?: number | null }

export const compositionNames = [
  {
    value: 'devices',
    label: 'Laptop en tablet',
    slots: ['Laptopbeeld', 'Tabletbeeld', 'Detailbeeld'],
  },
  {
    value: 'floating',
    label: 'Drie zwevende beelden',
    slots: ['Hoofdbeeld', 'Linker beeld', 'Rechter beeld'],
  },
  {
    value: 'details',
    label: 'Hoofdbeeld en twee details',
    slots: ['Hoofdbeeld', 'Detailbeeld 1', 'Detailbeeld 2'],
  },
  {
    value: 'product',
    label: 'Product in het midden',
    slots: ['Productbeeld', 'Linker detailbeeld', 'Rechter detailbeeld'],
  },
] as const

const compositionPositions = {
  devices: [
    [39, 43, 61, 0, 1],
    [75, 63, 23, 0, 3],
    [84, 23, 24, 5, 2],
  ],
  floating: [
    [50, 37, 48, 0, 3],
    [23, 62, 33, -8, 1],
    [77, 65, 33, 7, 2],
  ],
  details: [
    [44, 49, 74, 0, 1],
    [78, 26, 30, 0, 2],
    [79, 74, 32, 0, 3],
  ],
  product: [
    [50, 50, 39, 0, 3],
    [22, 38, 31, -8, 1],
    [77, 64, 34, 7, 2],
  ],
} as const

export const layerKeys = ['main', 'second', 'third'] as const
export const editorialKeys = ['main', 'second', 'third', 'fourth'] as const
export const imageRatios = ['16:9', '4:3', '3:2', '1:1'] as const

export function layerTransform(
  composition: string | null | undefined,
  index: number,
  saved?: Partial<{ [Key in keyof LayerTransform]: number | null }> | null,
): LayerTransform {
  const positions =
    compositionPositions[composition as keyof typeof compositionPositions] ??
    compositionPositions.devices
  const [x, y, width, rotation, order] = positions[index] ?? positions[0]
  return {
    x: saved?.x ?? x,
    y: saved?.y ?? y,
    width: saved?.width ?? width,
    rotation: saved?.rotation ?? rotation,
    order: saved?.order ?? order,
  }
}

export function layerStyle(transform: LayerTransform) {
  return {
    left: `${transform.x}%`,
    top: `${transform.y}%`,
    width: `${transform.width}%`,
    zIndex: transform.order,
    transform: `translate(-50%, -50%) rotate(${transform.rotation}deg)`,
  }
}

export function alignmentStyle(alignment?: ImageAlignment | null) {
  return {
    transform: `translate(${alignment?.x ?? 0}%, ${alignment?.y ?? 0}%) scale(${alignment?.zoom ?? 1})`,
  }
}

export function focusPosition(value?: string | null) {
  return value && /^\d{1,3}(\.\d+)?% \d{1,3}(\.\d+)?%$/.test(value) ? value : '50% 50%'
}

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}
