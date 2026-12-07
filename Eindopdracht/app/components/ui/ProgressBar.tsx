import type { CSSProperties } from 'react'
import { cx } from '~/lib/cx'

type ProgressBarProps = {
  /** Hoeveel al gedaan is */
  value: number
  /** Het maximum (bv. aantal uren gepland) */
  max: number
  /** Voor schermlezers, bv. "5,5 van 9 uur gestudeerd" */
  label: string
  className?: string
}

/** Groene voortgangsbalk op lichtgroene achtergrond. Figma: "Balk". */
export function ProgressBar({ value, max, label, className }: ProgressBarProps) {
  const ratio = max > 0 ? Math.min(value / max, 1) : 0
  return (
    <div
      className={cx('progress-bar', className)}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(value, max)}
      style={{ '--progress': ratio } as CSSProperties}
    >
      <span className="progress-bar__fill" />
    </div>
  )
}
