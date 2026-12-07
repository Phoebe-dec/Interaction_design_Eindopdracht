import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'
import { cx } from '~/lib/cx'
import { Icon } from '../ui/Icon'
import { Badge } from '../ui/Badge'

type NavItemProps = {
  to: string
  icon: LucideIcon
  label: string
  /** Optioneel tellertje (bv. aantal ongelezen meldingen) */
  count?: number
}

/** Icoon-link in de zijbalk. Figma: "Nav – …". */
export function NavItem({ to, icon, label, count }: NavItemProps) {
  return (
    <NavLink
      to={to}
      aria-label={label}
      title={label}
      viewTransition
      data-nav-target="item"
      className={({ isActive }) => cx('nav-item', isActive && 'nav-item--active')}
    >
      <Icon icon={icon} size="xl" />
      {count ? (
        <Badge variant="counter" className="nav-item__count">
          {count}
        </Badge>
      ) : null}
    </NavLink>
  )
}
