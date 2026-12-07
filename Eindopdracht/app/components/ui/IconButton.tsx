import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: LucideIcon
  /** Verplicht: een knop zonder tekst heeft een toegankelijk label nodig. */
  label: string
  /** md = ronde knop met rand (standaard), sm = kleine knop zonder rand (bv. in een banner) */
  size?: 'md' | 'sm'
}

/** Ronde icoonknop (vorige/volgende week, sluiten). Figma: "Button/Icoon". */
export function IconButton({ icon, label, size = 'md', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button type={type} className={cx('icon-button', `icon-button--${size}`, className)} aria-label={label} {...rest}>
      <Icon icon={icon} size={size === 'sm' ? 'md' : 'lg'} />
    </button>
  )
}
