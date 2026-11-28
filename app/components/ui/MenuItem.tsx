import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type MenuItemProps = {
  icon: LucideIcon
  label: string
  onClick: () => void
  /** danger = rood (bv. Verwijderen) */
  tone?: 'default' | 'danger'
}

/** Actie in een popover-menu (Markeer als gedaan, Bewerken, Verwijderen). */
export function MenuItem({ icon, label, onClick, tone = 'default' }: MenuItemProps) {
  return (
    <button type="button" className={cx('menu-item', `menu-item--${tone}`)} onClick={onClick}>
      <Icon icon={icon} size="md" />
      {label}
    </button>
  )
}
