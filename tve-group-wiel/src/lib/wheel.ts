export const WHEEL_HOMEPAGE_PATH = '/rad/startpagina'

export const defaultWheelItems = [
  { label: 'Printproducties', slug: 'printproducties' },
  { label: 'Bedrijfskleding', slug: 'bedrijfskleding' },
  { label: 'Winkelinrichting', slug: 'winkelinrichting' },
  { label: 'Beeldcreatie', slug: 'beeldcreatie' },
  { label: 'Fleetmarking', slug: 'fleetmarking' },
  { label: 'Conceptontwikkeling', slug: 'conceptontwikkeling' },
  { label: 'Drukwerk', slug: 'drukwerk' },
  { label: 'Lichtreclame', slug: 'lichtreclame' },
  { label: 'Online', slug: 'online' },
].map(({ label, slug }) => ({
  label,
  destination: slug === 'online' ? ('homepage' as const) : ('link' as const),
  url: slug === 'online' ? undefined : `https://presentatie.guyiday.com/#/d/${slug}/0`,
}))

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
