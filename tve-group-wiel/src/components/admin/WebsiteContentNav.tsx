import { getTranslation } from '@payloadcms/translations'
import { NavSidebarToggle, NavWrapper, UserMenu } from '@payloadcms/ui'
import type { NavProps } from '@payloadcms/ui/rsc'
import type { CollectionSlug } from 'payload'
import { formatAdminURL } from 'payload/shared'

import { WebsiteContentLinks } from './WebsiteContentLinks'

const managementCollections: CollectionSlug[] = ['media', 'folders', 'tags', 'admins']

export function WebsiteContentNav({
  CustomAvatar,
  CustomLogoutButton,
  i18n,
  payload,
  permissions,
  settingsItemGroups,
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
  const globalLinks = config.globals
    .filter(
      ({ slug }) => visibleEntities.globals.includes(slug) && permissions?.globals?.[slug]?.read,
    )
    .map(({ slug, label }) => ({
      href: formatAdminURL({ adminRoute, path: `/globals/${slug}` }),
      label: getTranslation(label, i18n),
    }))
  const managementLinks = managementCollections
    .map(collectionLink)
    .filter((link) => link !== undefined)

  return (
    <NavWrapper
      baseClass="nav"
      header={
        <div className="nav__header">
          <UserMenu
            CustomAvatar={CustomAvatar}
            CustomLogoutButton={CustomLogoutButton}
            settingsItemGroups={settingsItemGroups}
            showTitle
          />
          <NavSidebarToggle baseClass="nav" />
        </div>
      }
    >
      <WebsiteContentLinks
        pages={collectionLink('pages')}
        management={[...globalLinks, ...managementLinks]}
      />
    </NavWrapper>
  )
}
