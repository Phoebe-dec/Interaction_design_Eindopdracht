import { cx } from '~/lib/cx'

type LegendItemProps = {
  label: string
  /** Kleur van het blokje */
  color: 'primary' | 'primary-subtle'
  className?: string
}

/** Gekleurd vierkantje met uitleg (bv. "Gepland", "Gestudeerd"). */
export function LegendItem({ label, color, className }: LegendItemProps) {
  return (
    <span className={cx('legend-item', `legend-item--${color}`, className)}>
      <span className="legend-item__swatch" aria-hidden="true" />
      {label}
    </span>
  )
}
