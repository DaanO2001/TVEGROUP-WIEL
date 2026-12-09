'use client'

import { useEffect, useState } from 'react'

const controlName = 'tve-presentation-control'
const activePack = '/offline/active-pack'
const packPrefix = 'tve-presentation-pack-'

function resourceURL(value: string, base: string) {
  const url = new URL(value, base)
  return ['http:', 'https:'].includes(url.protocol) ? url : null
}

async function downloadPresentation(signal: AbortSignal, progress: (status: string) => void) {
  await navigator.serviceWorker.register('/presentation-sw.js')
  await navigator.serviceWorker.ready

  const result = await fetch('/offline/presentatie', { credentials: 'omit', signal })
  if (!result.ok) throw new Error('De presentatielijst kon niet worden geladen.')
  const { documents, media, legacyPage } = (await result.json()) as {
    documents: string[]
    media: string[]
    legacyPage: string | null
  }
  const control = await caches.open(controlName)
  const previous = await (await control.match(activePack))?.text()
  const name = `${packPrefix}${crypto.randomUUID()}`
  const pack = await caches.open(name)
  const resources = new Map<string, { css: boolean; optional: boolean }>()
  const origin = window.location.origin

  function track(url: string, base = origin, css = false, optional = false) {
    const target = resourceURL(url, base)
    if (!target || target.pathname === '/presentation-sw.js') return
    const saved = resources.get(target.href)
    resources.set(target.href, {
      css: css || Boolean(saved?.css),
      optional: optional && (saved?.optional ?? true),
    })
  }

  try {
    let pagesSaved = 0
    async function downloadPage(path: string) {
      const response = await fetch(path, { credentials: 'omit', signal, cache: 'reload' })
      if (!response.ok) throw new Error(`Pagina ${path} kon niet worden opgeslagen.`)
      const html = await response.clone().text()
      const doc = new DOMParser().parseFromString(html, 'text/html')
      await pack.put(path, response)
      doc.querySelectorAll<HTMLScriptElement>('script[src]').forEach((script) => {
        if (script.getAttribute('src')?.startsWith('/_next/')) track(script.getAttribute('src')!)
      })
      doc
        .querySelectorAll(
          'link[rel="stylesheet"], link[rel="preload"][as="font"], link[rel="preload"][as="script"]',
        )
        .forEach((link) => {
          const href = link.getAttribute('href')
          if (href)
            track(href, origin, link.getAttribute('rel') === 'stylesheet', !href.startsWith('/'))
        })
      doc
        .querySelectorAll('img[src], video[src], video[poster], source[src]')
        .forEach((element) => {
          for (const prop of ['src', 'poster']) {
            const raw = element.getAttribute(prop)
            if (!raw) continue
            const url = resourceURL(raw, origin)
            if (!url) continue
            const source = url.pathname === '/_next/image' ? url.searchParams.get('url') : raw
            if (source) track(source)
          }
        })
      progress(`Pagina’s opslaan · ${++pagesSaved} van ${documents.length}`)
    }
    for (let offset = 0; offset < documents.length; offset += 3) {
      await Promise.all(documents.slice(offset, offset + 3).map(downloadPage))
    }
    if (legacyPage) {
      await pack.put('/rad/startpagina', Response.redirect(new URL(legacyPage, origin)))
    }

    media.forEach((url) => track(url))
    for (const [url, flags] of resources) {
      if (!flags.css) continue
      try {
        const response = await fetch(url, { credentials: 'omit', signal })
        if (!response.ok) throw new Error()
        for (const match of (await response.clone().text()).matchAll(
          /url\(\s*['"]?([^'")]+)['"]?\s*\)/g,
        )) {
          track(match[1], url, false, new URL(url).origin !== origin || /^https?:/.test(match[1]))
        }
        await pack.put(url, response)
      } catch {
        if (!flags.optional) throw new Error('De vormgeving kon niet worden opgeslagen.')
      }
    }

    const remaining = [...resources].filter(([, flags]) => !flags.css)
    let completed = 0
    // Limit simultaneous asset downloads so that large video files do not crowd out the page assets.
    for (let offset = 0; offset < remaining.length; offset += 4) {
      await Promise.all(
        remaining.slice(offset, offset + 4).map(async ([url, { optional }]) => {
          try {
            const response = await fetch(url, {
              credentials: 'omit',
              mode: optional ? 'no-cors' : 'cors',
              signal,
            })
            if (!response.ok && response.type !== 'opaque') throw new Error()
            await pack.put(url, response)
          } catch {
            if (!optional)
              throw new Error('Een foto, video of ander bestand kon niet worden opgeslagen.')
          }
          progress(`Bestanden opslaan · ${++completed} van ${remaining.length}`)
        }),
      )
    }

    if (signal.aborted) throw new Error('Opslaan geannuleerd.')
    await control.put(activePack, new Response(name))
    if (previous && previous.startsWith(packPrefix))
      void caches.delete(previous).catch(() => undefined)
  } catch (error) {
    await caches.delete(name)
    throw error
  }
}

export function OfflinePresentation() {
  const [available, setAvailable] = useState(false)
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!('serviceWorker' in navigator) || !('caches' in window)) return
    setAvailable(true)
    void caches
      .open(controlName)
      .then((cache) => cache.match(activePack))
      .then((entry) => setSaved(Boolean(entry)))
      .catch(() => undefined)
  }, [])
  if (!available) return null

  async function save() {
    setBusy(true)
    setStatus('Presentatie voorbereiden…')
    try {
      await downloadPresentation(AbortSignal.timeout(10 * 60 * 1000), setStatus)
      setSaved(true)
      setStatus('Presentatie beschikbaar zonder internet.')
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : 'De presentatie kon niet worden opgeslagen.',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="presentation-offline">
      <button disabled={busy} type="button" onClick={save}>
        {saved ? 'Offline versie vernieuwen' : 'Presentatie offline opslaan'}
      </button>
      <p role="status">{status}</p>
    </div>
  )
}
