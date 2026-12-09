'use client'

import {
  Account,
  Button,
  ChevronIcon,
  LogOutIcon,
  Popup,
  PopupList,
  useAuth,
  useConfig,
} from '@payloadcms/ui'
import { formatAdminURL } from 'payload/shared'

export function AdminAccountMenu({ accountsHref }: { accountsHref?: string }) {
  const { user } = useAuth()
  const { config } = useConfig()
  if (!user?.email) return null

  const adminRoute = config.routes.admin
  const accountHref = formatAdminURL({ adminRoute, path: config.admin.routes.account })
  const logoutHref = formatAdminURL({ adminRoute, path: config.admin.routes.logout })

  return (
    <Popup
      caret={false}
      className="user-menu"
      horizontalAlign="right"
      popupType="menu"
      renderButton={({ active, ...buttonProps }) => (
        <Button
          {...buttonProps}
          aria-label={`Accountmenu voor ${user.email}`}
          buttonStyle="ghost"
          className="user-menu__trigger"
          icon={<ChevronIcon direction="down" size={16} />}
          margin={false}
          selected={active}
          type="button"
        >
          {user.email}
        </Button>
      )}
      size="large"
    >
      <PopupList.GroupLabel label={accountsHref ? 'Admin' : 'Redacteur'} />
      {accountsHref && (
        <>
          <PopupList.MenuItem>
            <PopupList.Button href={accountsHref}>Beheerders</PopupList.Button>
          </PopupList.MenuItem>
          <PopupList.Divider />
        </>
      )}
      <PopupList.MenuItem>
        <PopupList.Button href={accountHref} icon={<Account />}>
          Mijn account
        </PopupList.Button>
      </PopupList.MenuItem>
      <PopupList.MenuItem>
        <PopupList.Button href={logoutHref} icon={<LogOutIcon />}>
          Uitloggen
        </PopupList.Button>
      </PopupList.MenuItem>
    </Popup>
  )
}
