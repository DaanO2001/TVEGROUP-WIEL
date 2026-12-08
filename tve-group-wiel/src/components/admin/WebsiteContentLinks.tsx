'use client'

import { Link, usePathname } from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'
import type { ReactNode } from 'react'

function NavigationLink({
  children,
  className,
  href,
  includeSubroutes = false,
}: {
  children: ReactNode
  className?: string
  href: string
  includeSubroutes?: boolean
}) {
  const pathname = usePathname()
  const isCurrent = pathname === href
  const isActive = isCurrent || (includeSubroutes && pathname.startsWith(`${href}/`))
  const classes = ['nav__link', isActive && 'nav__link--selected', className]
    .filter(Boolean)
    .join(' ')

  return (
    <Link
      aria-current={isCurrent ? 'page' : isActive ? 'location' : undefined}
      className={classes}
      href={href}
      prefetch={false}
    >
      {children}
    </Link>
  )
}

export function WebsiteContentLinks({
  adminRoute,
  canReadPages,
  canReadRad,
  pages,
}: {
  adminRoute: string
  canReadPages: boolean
  canReadRad: boolean
  pages: { id: number; title?: string | null }[]
}) {
  const radHref = formatAdminURL({ adminRoute, path: '/globals/rad' })
  const pagesHref = formatAdminURL({ adminRoute, path: '/collections/pages' })

  return (
    <section aria-labelledby="website-content-heading" className="website-content-nav">
      <h2 id="website-content-heading">Website-inhoud</h2>
      {canReadRad && (
        <NavigationLink className="website-content-nav__rad" href={radHref} includeSubroutes>
          Rad
        </NavigationLink>
      )}
      {canReadPages && (
        <div className="website-content-nav__pages">
          <NavigationLink className="website-content-nav__overview" href={pagesHref}>
            Pagina’s
          </NavigationLink>
          {pages.length > 0 && (
            <ul aria-label="Aangemaakte pagina’s">
              {pages.map(({ id, title }) => (
                <li key={id}>
                  <NavigationLink href={`${pagesHref}/${id}`} includeSubroutes>
                    {title?.trim() || `Naamloze pagina (${id})`}
                  </NavigationLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
