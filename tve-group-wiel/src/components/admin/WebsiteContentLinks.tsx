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
  management,
}: {
  pages?: AdminLink
  management: AdminLink[]
}) {
  const pathname = usePathname()
  const isManaging = management.some(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  )

  return (
    <nav aria-label="Hoofdnavigatie" className="nav__wrap website-content-nav">
      {pages && <NavigationLink {...pages} />}
      {management.length > 0 && (
        <details className="website-content-nav__management" open={isManaging || undefined}>
          <summary className="nav__link">Beheer</summary>
          <ul>
            {management.map((item) => (
              <li key={item.href}>
                <NavigationLink {...item} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </nav>
  )
}
