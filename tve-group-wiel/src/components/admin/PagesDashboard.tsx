import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'
import { formatAdminURL } from 'payload/shared'

export function PagesDashboard({ payload }: Pick<AdminViewServerProps, 'payload'>) {
  redirect(formatAdminURL({ adminRoute: payload.config.routes.admin, path: '/collections/pages' }))
}
