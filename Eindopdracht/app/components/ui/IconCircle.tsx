import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type IconCircleProps = {
  icon: LucideIcon
  /** round = cirkel 40px (inbox), square = afgerond vierkant 44px (vakkaart) */
  shape?: 'round' | 'square'
  /** neutral = grijs, primary = lichtgroen (bv. vak dat nu bezig is) */
  tone?: 'neutral' | 'primary'
  className?: string
}

/** Icoon in een gekleurd vlak. Figma: "Icoonvak" (inbox) en "Icoon" (vakkaart). */
export function IconCircle({ icon, shape = 'round', tone = 'neutral', className }: IconCircleProps) {
  return (
    <span className={cx('icon-circle', `icon-circle--${shape}`, `icon-circle--${tone}`, className)}>
      <Icon icon={icon} size="lg" />
    </span>
  )
}
