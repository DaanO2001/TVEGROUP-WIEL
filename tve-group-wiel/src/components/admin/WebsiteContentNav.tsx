import { getTranslation } from '@payloadcms/translations'
import { NavSidebarToggle, NavWrapper } from '@payloadcms/ui'
import type { NavProps } from '@payloadcms/ui/rsc'
import type { CollectionSlug } from 'payload'
import { formatAdminURL } from 'payload/shared'

import { isSiteAdmin } from '@/lib/admin-access'
import { AdminAccountMenu } from './AdminAccountMenu'
import { WebsiteContentLinks } from './WebsiteContentLinks'

const mediaCollections: CollectionSlug[] = ['media', 'folders', 'tags']

export async function WebsiteContentNav({
  i18n,
  payload,
  permissions,
  req,
  user,
  visibleEntities,
}: NavProps) {
  if (!visibleEntities) return null

  const { config } = payload
  const adminRoute = config.routes.admin
  const collectionLink = (slug: CollectionSlug) => {
    const collection = config.collections.find((collection) => collection.slug === slug)
    if (
      !collection ||
      !visibleEntities.collections.includes(slug) ||
      !permissions?.collections?.[slug]?.read
    ) {
      return undefined
    }

    return {
      href: formatAdminURL({ adminRoute, path: `/collections/${slug}` }),
      label: getTranslation(collection.labels.plural, i18n),
    }
  }
  const wheel =
    visibleEntities.globals.includes('rad') && permissions?.globals?.rad?.read
      ? { href: formatAdminURL({ adminRoute, path: '/globals/rad' }), label: 'Rad' }
      : undefined
  const mediaLibrary = mediaCollections.map(collectionLink).filter((link) => link !== undefined)
  const pages = collectionLink('pages')
  const pageLinks =
    pages && user
      ? (
          await payload.find({
            collection: 'pages',
            depth: 0,
            draft: true,
            overrideAccess: false,
            pagination: false,
            req,
            select: { title: true },
            sort: 'title',
            user,
          })
        ).docs.map(({ id, title }) => ({
          href: `${pages.href}/${id}`,
          label: title?.trim() || 'Naamloze pagina',
        }))
      : []

  return (
    <NavWrapper
      baseClass="nav"
      header={
        <div className="nav__header">
          <AdminAccountMenu
            accountsHref={isSiteAdmin(user) ? collectionLink('admins')?.href : undefined}
          />
          <NavSidebarToggle baseClass="nav" />
        </div>
      }
    >
      <WebsiteContentLinks
        pages={pages}
        pageLinks={pageLinks}
        createPageHref={
          pages && permissions?.collections?.pages?.create ? `${pages.href}/create` : undefined
        }
        wheel={wheel}
        mediaLibrary={mediaLibrary}
      />
    </NavWrapper>
  )
}
