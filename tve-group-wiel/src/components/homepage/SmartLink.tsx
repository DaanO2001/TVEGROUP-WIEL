import Link from 'next/link'
import type { ReactNode } from 'react'

export function SmartLink({
  'aria-label': ariaLabel,
  children,
  className,
  href,
  newTab,
}: {
  'aria-label'?: string
  children: ReactNode
  className?: string
  href?: string | null
  newTab?: boolean | null
}) {
  if (!href) return <>{children}</>

  const external = /^(https?:)?\/\//.test(href)
  const props = {
    'aria-label': ariaLabel,
    ...(newTab ? { rel: 'noreferrer', target: '_blank' } : {}),
  }

  if (external || /^\/(?:rad(?:\/startpagina)?|pagina\/\d+)(?:[?#]|$)/.test(href)) {
    return (
      <a className={className} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <Link className={className} href={href} {...props}>
      {children}
    </Link>
  )
}
