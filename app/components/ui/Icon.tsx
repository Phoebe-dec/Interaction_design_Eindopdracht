import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

type IconProps = {
  icon: LucideIcon
  size?: IconSize
  className?: string
  /** Geef een label als het icoon alleen staat en betekenis heeft. */
  label?: string
}

/**
 * Wrapper rond een Lucide-icoon. De grootte komt uit de CSS-variabelen
 * (--icon-xs … --icon-xl), de kleur volgt `currentColor`.
 */
export function Icon({ icon: LucideComponent, size = 'lg', className, label }: IconProps) {
  return (
    <LucideComponent
      className={cx('icon', `icon--${size}`, className)}
      strokeWidth={2}
      /* Naam van het icoon (bv. "ArrowRight"): gebruikt in icon-motion.css */
      data-icon={LucideComponent.displayName}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
    />
  )
}
