export const LEGACY_HOMEPAGE_KEY = 'homepage'

export const wheelRotationSpeed = { default: 100, min: 50, max: 200 }

export const defaultWheelItems = [
  'Printproducties',
  'Bedrijfskleding',
  'Winkelinrichting',
  'Beeldcreatie',
  'Fleetmarking',
  'Conceptontwikkeling',
  'Drukwerk',
  'Lichtreclame',
  'Online',
].map((label) => ({ label }))

export function getWheelLink(value?: string | null) {
  const href = value?.trim()
  if (!href || /[\s\\]/.test(href)) return undefined
  if (href.startsWith('/') && !href.startsWith('//')) return href
  try {
    const url = new URL(href)
    if (url.protocol === 'https:' || url.protocol === 'http:') return url.href
  } catch {
    return undefined
  }
}
