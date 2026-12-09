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

export function getWheelPageTarget(href: string) {
  const localhost = 'http://localhost:3000'
  const url = new URL(href, localhost)
  const siteOrigins = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
    process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`,
    localhost,
  ]
  if (
    !href.startsWith('/') &&
    !siteOrigins.some((site) => site && URL.parse(site)?.origin === url.origin)
  ) {
    return undefined
  }

  if (/^\/rad\/startpagina\/?$/.test(url.pathname)) return LEGACY_HOMEPAGE_KEY
  const [, id] = url.pathname.match(/^\/pagina\/([1-9]\d*)\/?$/) ?? []
  if (id && Number(id) <= 2_147_483_647) return Number(id)
}
