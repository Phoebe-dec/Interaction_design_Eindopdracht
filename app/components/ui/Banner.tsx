import { CircleAlert, TriangleAlert, X } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

type BannerProps = {
  title: string
  text?: string
  /** warning = oranje (wijziging, overlap), info = blauw (uitleg) */
  tone?: 'warning' | 'info'
  /** Toont een sluitknop rechts */
  onClose?: () => void
  className?: string
}

/** Gekleurd blok met icoon, titel en uitleg. Figma: "Banner". */
export function Banner({ title, text, tone = 'warning', onClose, className }: BannerProps) {
  return (
    <div role={tone === 'warning' ? 'alert' : 'note'} className={cx('banner', `banner--${tone}`, className)}>
      <Icon icon={tone === 'warning' ? TriangleAlert : CircleAlert} size="lg" className="banner__icon" />
      <div className="banner__text">
        <p className="banner__title">{title}</p>
        {text && <p className="banner__body">{text}</p>}
      </div>
      {onClose && <IconButton icon={X} label="Melding sluiten" size="sm" onClick={onClose} className="banner__close" />}
    </div>
  )
}
