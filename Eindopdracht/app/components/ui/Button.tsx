import type { ButtonHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** primary = de enige groene knop per scherm, danger = verwijderen */
  variant?: 'primary' | 'secondary' | 'danger'
  icon?: LucideIcon
  /** Knop neemt de volle breedte in */
  block?: boolean
}

/** Pill-knop. Figma: "Button" (Primary / Secondary). */
export function Button({
  variant = 'primary',
  icon,
  block = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx('button', `button--${variant}`, block && 'button--block', className)}
      {...rest}
    >
      {icon && <Icon icon={icon} size="lg" />}
      {children}
    </button>
  )
}
