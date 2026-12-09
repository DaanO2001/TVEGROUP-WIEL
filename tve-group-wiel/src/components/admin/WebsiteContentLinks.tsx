'use client'

import { Link, usePathname } from '@payloadcms/ui'

type AdminLink = { href: string; label: string }

function NavigationLink({ href, label }: AdminLink) {
  const pathname = usePathname()
  const isCurrent = pathname === href
  const isActive = isCurrent || pathname.startsWith(`${href}/`)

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
  wheel,
  mediaLibrary,
}: {
  pages?: AdminLink
  wheel?: AdminLink
  mediaLibrary: AdminLink[]
}) {
  const pathname = usePathname()
  const isManaging = [wheel, ...mediaLibrary].some(
    (link) => link && (pathname === link.href || pathname.startsWith(`${link.href}/`)),
  )

  return (
    <nav aria-label="Hoofdnavigatie" className="nav__wrap website-content-nav">
      {pages && <NavigationLink {...pages} />}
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
