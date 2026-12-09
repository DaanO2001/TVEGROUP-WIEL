const packPrefix = 'tve-presentation-pack-'
const controlCache = 'tve-presentation-control'
const currentKey = '/offline/active-pack'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

async function readPack() {
  const control = await caches.open(controlCache)
  const current = await control.match(currentKey)
  const name = await current?.text()
  return name?.startsWith(packPrefix) ? caches.open(name) : undefined
}

function presentationPath(path) {
  return (
    path === '/' || path === '/rad' || path === '/rad/startpagina' || /^\/pagina\/\d+$/.test(path)
  )
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const referrer = request.referrer && new URL(request.referrer)
  if (
    referrer &&
    referrer.origin === self.location.origin &&
    /^\/admin(?:\/|$)/.test(referrer.pathname)
  )
    return
  const url = new URL(request.url)
  const local = url.origin === self.location.origin
  const navigation = local && request.mode === 'navigate' && presentationPath(url.pathname)
  const asset = ['image', 'script', 'style', 'font', 'video', 'audio'].includes(request.destination)
  const media = local && url.pathname.startsWith('/api/media/file/')
  if (!navigation && !asset && !media) return

  event.respondWith(
    (async () => {
      try {
        return await fetch(request)
      } catch (error) {
        const pack = await readPack()
        if (!pack) throw error
        const options = { ignoreVary: true }
        if (navigation) {
          const path = url.pathname === '/' ? '/rad' : url.pathname
          return (await pack.match(path, options)) || Response.error()
        }

        let response = await pack.match(url.href, options)
        if (!response && local && url.pathname === '/_next/image') {
          const source = url.searchParams.get('url')
          if (source) response = await pack.match(source, options)
        }
        if (!response) throw error
        const range = request.headers.get('range')
        return range && response.type !== 'opaque' ? partial(response, range) : response
      }
    })(),
  )
})

async function partial(response, range) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(range)
  if (!match) return new Response(null, { status: 416 })
  const data = await response.blob()
  const size = data.size
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
  }
  return new Response(data.slice(start, end + 1, data.type), {
    status: 206,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Content-Type':
        response.headers.get('Content-Type') || data.type || 'application/octet-stream',
    },
  })
}
