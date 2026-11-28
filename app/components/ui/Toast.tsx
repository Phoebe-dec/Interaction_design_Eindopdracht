import type { ReactNode } from 'react'
import { X, type LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

type ToastProps = {
  icon: LucideIcon
  /** active = groene rand (nu bezig), neutral = grijze rand (volgende les, weekend…) */
  tone?: 'active' | 'neutral'
  /** Klein label in hoofdletters, bv. "NU BEZIG" */
  eyebrow?: string
  title: string
  description?: string
  /** Link of knop rechts */
  action?: ReactNode
  onClose?: () => void
  className?: string
}

/** Melding met icoon, tekst, actie en sluitknop. Figma: "Toast – …". */
export function Toast({
  icon,
  tone = 'active',
  eyebrow,
  title,
  description,
  action,
  onClose,
  className,
}: ToastProps) {
  return (
    <div role="status" className={cx('toast', `toast--${tone}`, className)}>
      <span className="toast__icon">
        <Icon icon={icon} size="lg" />
      </span>
      <div className="toast__text">
        {eyebrow && <p className="toast__eyebrow">{eyebrow}</p>}
        <p className="toast__title">{title}</p>
        {description && <p className="toast__description">{description}</p>}
      </div>
      {action}
      {onClose && <IconButton icon={X} label="Sluiten" onClick={onClose} />}
    </div>
  )
}
