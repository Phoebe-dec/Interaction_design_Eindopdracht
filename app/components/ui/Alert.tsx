import { useRef, type ReactNode } from 'react'
import { X, type LucideIcon } from 'lucide-react'
import { playExit } from '~/lib/exitAnimation'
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

/**
 * Melding rechtsboven als er iets nieuws binnenkomt. Figma: "Alert/Melding".
 * Sluiten: de melding gaat eerst terug omhoog weg (het omgekeerde van hoe
 * ze binnenkomt), daarna pas onClose.
 */
export function Alert({ icon, eyebrow, time, title, text, action, onClose }: AlertProps) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} className="alert" role="alert">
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
      <IconButton icon={X} label="Melding sluiten" onClick={() => playExit(ref.current, 'exit-up', onClose)} />
    </div>
  )
}
