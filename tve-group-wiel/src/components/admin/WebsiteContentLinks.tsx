'use client'

import { Link, PlusIcon, useConfig, useDocumentEvents, usePathname } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import { useEffect, useState } from 'react'

import type { Page } from '@/payload-types'

type AdminLink = { href: string; label: string }

function NavigationLink({ href, label, exact = false }: AdminLink & { exact?: boolean }) {
  const pathname = usePathname()
  const isCurrent = pathname === href
  const isActive = isCurrent || (!exact && pathname.startsWith(`${href}/`))

  return (
    <Link
      aria-current={isCurrent ? 'page' : isActive ? 'location' : undefined}
      className={isActive ? 'nav__link nav__link--selected' : 'nav__link'}
      href={href}
      prefetch={false}
    >
      {label}
    </Link>
  )
}

export function WebsiteContentLinks({
  pages,
  pageLinks,
  createPageHref,
  wheel,
  mediaLibrary,
}: {
  pages?: AdminLink
  pageLinks: AdminLink[]
  createPageHref?: string
  wheel?: AdminLink
  mediaLibrary: AdminLink[]
}) {
  const pathname = usePathname()
  const { config } = useConfig()
  const { mostRecentUpdate } = useDocumentEvents()
  const pagesHref = pages?.href
  const apiRoute = config.routes.api
  const [refreshedPages, setRefreshedPages] = useState<{
    initial: AdminLink[]
    links: AdminLink[]
  }>()

  useEffect(() => {
    if (!pagesHref || mostRecentUpdate?.entitySlug !== 'pages') return

    const request = new AbortController()
    const url = formatAdminURL({ apiRoute, path: '/pages' })
    const params = new URLSearchParams({
      draft: 'true',
      pagination: 'false',
      depth: '0',
      sort: 'title',
      'select[title]': 'true',
    })

    async function refreshPages() {
      try {
        const response = await fetch(`${url}?${params}`, { signal: request.signal })
        if (!response.ok) return
        const { docs }: { docs: Pick<Page, 'id' | 'title'>[] } = await response.json()
        if (request.signal.aborted) return

        setRefreshedPages({
          initial: pageLinks,
          links: docs.map(({ id, title }) => ({
            href: `${pagesHref}/${id}`,
            label: title?.trim() || 'Naamloze pagina',
          })),
        })
      } catch {
        // Keep the server-rendered links when the refresh is interrupted.
      }
    }

    void refreshPages()
    return () => request.abort()
  }, [apiRoute, mostRecentUpdate, pageLinks, pagesHref])

  const visiblePageLinks = refreshedPages?.initial === pageLinks ? refreshedPages.links : pageLinks
  const isManaging = [wheel, ...mediaLibrary].some(
    (link) => link && (pathname === link.href || pathname.startsWith(`${link.href}/`)),
  )

  return (
    <nav aria-label="Hoofdnavigatie" className="nav__wrap website-content-nav">
      {pages && (
        <div className="website-content-nav__pages">
          <NavigationLink {...pages} exact />
          <ul aria-label="Aangemaakte pagina’s">
            {visiblePageLinks.map((page) => (
              <li key={page.href}>
                <NavigationLink {...page} />
              </li>
            ))}
            {createPageHref && (
              <li>
                <Link
                  aria-current={pathname === createPageHref ? 'page' : undefined}
                  aria-label="Nieuwe pagina"
                  className={
                    pathname === createPageHref ? 'nav__link nav__link--selected' : 'nav__link'
                  }
                  href={createPageHref}
                  prefetch={false}
                >
                  <PlusIcon size={16} /> Nieuwe pagina
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
      {(wheel || mediaLibrary.length > 0) && (
        <details className="website-content-nav__management" open={isManaging || undefined}>
          <summary className="nav__link">Beheer</summary>
          {wheel && <NavigationLink {...wheel} />}
          {mediaLibrary.length > 0 && (
            <section aria-labelledby="admin-media-library">
              <h2 id="admin-media-library">Mediabibliotheek</h2>
              <ul>
                {mediaLibrary.map((item) => (
                  <li key={item.href}>
                    <NavigationLink {...item} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </details>
      )}
    </nav>
  )
}
