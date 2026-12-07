import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type InfoRowProps = {
  icon: LucideIcon
  /** Klein label boven de waarde, bv. "Lokaal". Laat weg voor een compacte rij. */
  label?: string
  value: string
  /** Kleine extra regel, bv. "was A.112" */
  note?: string
  /** Waarde in het oranje (bv. gewijzigd lokaal) */
  highlight?: boolean
}

/**
 * Icoon + gegeven. Met label: "Wanneer / do 19 nov · 12:30 – 13:45" (les-detail).
 * Zonder label: compacte rij (deadline-popover).
 */
export function InfoRow({ icon, label, value, note, highlight = false }: InfoRowProps) {
  const compact = !label
  return (
    <div className={cx('info-row', compact && 'info-row--compact')}>
      <Icon icon={icon} size={compact ? 'md' : 'lg'} className="info-row__icon" />
      <div className="info-row__text">
        {label && <p className="info-row__label">{label}</p>}
        <p className={cx('info-row__value', highlight && 'info-row__value--highlight')}>{value}</p>
        {note && <p className="info-row__note">{note}</p>}
      </div>
    </div>
  )
}
