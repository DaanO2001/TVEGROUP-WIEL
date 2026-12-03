export const WHEEL_HOMEPAGE_PATH = '/rad/startpagina'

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
].map((label) => ({ label, destination: label === 'Online' ? ('homepage' as const) : undefined }))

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
