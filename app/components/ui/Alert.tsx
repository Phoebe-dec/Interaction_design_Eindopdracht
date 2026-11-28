import type { ReactNode } from 'react'
import { X, type LucideIcon } from 'lucide-react'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

type AlertProps = {
  icon: LucideIcon
  eyebrow: string
  /** Tijdstip rechtsboven, bv. "Nu" */
  time?: string
  title: string
  text?: string
  action?: ReactNode
  onClose: () => void
}

/** Melding rechtsboven als er iets nieuws binnenkomt. Figma: "Alert/Melding". */
export function Alert({ icon, eyebrow, time, title, text, action, onClose }: AlertProps) {
  return (
    <div className="alert" role="alert">
      <span className="alert__icon">
        <Icon icon={icon} size="lg" />
      </span>
      <div className="alert__text">
        <div className="alert__head">
          <p className="alert__eyebrow">{eyebrow}</p>
          {time && <p className="alert__time">{time}</p>}
        </div>
        <p className="alert__title">{title}</p>
        {text && <p className="alert__body">{text}</p>}
        {action}
      </div>
      <IconButton icon={X} label="Melding sluiten" onClick={onClose} />
    </div>
  )
}
