import { useRef, type ReactNode } from 'react'
import { X, type LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { playExit } from '~/lib/exitAnimation'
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

/**
 * Melding met icoon, tekst, actie en sluitknop. Figma: "Toast – …".
 * Sluiten: de melding zakt eerst naar beneden weg, daarna pas onClose.
 */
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
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} role="status" className={cx('toast', `toast--${tone}`, className)}>
      <span className="toast__icon">
        <Icon icon={icon} size="lg" />
      </span>
      <div className="toast__text">
        {eyebrow && <p className="toast__eyebrow">{eyebrow}</p>}
        <p className="toast__title">{title}</p>
        {description && <p className="toast__description">{description}</p>}
      </div>
      {action}
      {onClose && <IconButton icon={X} label="Sluiten" onClick={() => playExit(ref.current, 'exit-down', onClose)} />}
    </div>
  )
}
