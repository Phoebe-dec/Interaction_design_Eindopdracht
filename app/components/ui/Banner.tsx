import { CircleAlert, TriangleAlert, X } from 'lucide-react'
import { useRef } from 'react'
import { cx } from '~/lib/cx'
import { playExit } from '~/lib/exitAnimation'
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

/**
 * Gekleurd blok met icoon, titel en uitleg. Figma: "Banner".
 * Sluiten: de banner schuift omhoog weg en klapt dicht, zodat wat eronder
 * staat (bv. de kalender) vloeiend opschuift. Daarna pas onClose.
 */
export function Banner({ title, text, tone = 'warning', onClose, className }: BannerProps) {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <div ref={ref} role={tone === 'warning' ? 'alert' : 'note'} className={cx('banner', `banner--${tone}`, className)}>
      <Icon icon={tone === 'warning' ? TriangleAlert : CircleAlert} size="lg" className="banner__icon" />
      <div className="banner__text">
        <p className="banner__title">{title}</p>
        {text && <p className="banner__body">{text}</p>}
      </div>
      {onClose && <IconButton icon={X} label="Melding sluiten" size="sm" onClick={() => playExit(ref.current, 'exit-up-collapse', onClose)} className="banner__close" />}
    </div>
  )
}
