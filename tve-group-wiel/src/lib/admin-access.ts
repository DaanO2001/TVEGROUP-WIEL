import type { User } from 'payload'

export function isSiteAdmin(user?: User | null) {
  return user?.collection === 'admins' && user.role === 'admin'
}

export function canManageWheel(user?: User | null) {
  return user?.collection === 'admins' && (user.role === 'admin' || user.manageWheel === true)
}
