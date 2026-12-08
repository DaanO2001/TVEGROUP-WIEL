import type { Payload, SanitizedPermissions, User } from 'payload'

import { WebsiteContentLinks } from './WebsiteContentLinks'

export async function WebsiteContentNav({
  payload,
  permissions,
  user,
}: {
  payload: Payload
  permissions?: SanitizedPermissions
  user?: User | null
}) {
  if (!user || !permissions?.canAccessAdmin) return null

  const canReadPages = Boolean(permissions.collections?.pages?.read)
  const canReadRad = Boolean(permissions.globals?.rad?.read)
  if (!canReadPages && !canReadRad) return null

  const pages = canReadPages
    ? await payload
        .find({
          collection: 'pages',
          depth: 0,
          draft: true,
          overrideAccess: false,
          pagination: false,
          select: { title: true },
          sort: 'title',
          user,
        })
        .then(({ docs }) => docs)
        .catch((error: unknown) => {
          payload.logger.warn({ err: error, msg: 'Could not load pages for the admin navigation' })
          return null
        })
    : []

  if (!pages) return null

  return (
    <WebsiteContentLinks
      adminRoute={payload.config.routes.admin}
      canReadPages={canReadPages}
      canReadRad={canReadRad}
      pages={pages}
    />
  )
}
