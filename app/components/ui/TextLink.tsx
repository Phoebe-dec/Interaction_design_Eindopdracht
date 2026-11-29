import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type TextLinkProps = {
  /** Link naar een pagina … */
  to?: string
  /** … of een actie (dan wordt het een knop) */
  onClick?: () => void
  children: ReactNode
  /** Icoon vóór de tekst (bv. Plus). */
  iconStart?: LucideIcon
  /** Icoon na de tekst (bv. ArrowRight). */
  iconEnd?: LucideIcon
  size?: 'sm' | 'md'
  className?: string
}

/**
 * Groene tekstlink, optioneel met icoon.
 * sm = "Plan hier tijd voor", "Naar het vak" — md = "Alle deadlines", "Bekijk studietijd".
 */
export function TextLink({ to, onClick, children, iconStart, iconEnd, size = 'md', className }: TextLinkProps) {
  const iconSize = size === 'sm' ? 'sm' : 'md'
  const classes = cx('text-link', `text-link--${size}`, className)
  const content = (
    <>
      {iconStart && <Icon icon={iconStart} size={iconSize} />}
      <span>{children}</span>
      {iconEnd && <Icon icon={iconEnd} size={iconSize} />}
    </>
  )

  if (to) {
    return (
      <Link viewTransition to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    )
  }
  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  )
}
