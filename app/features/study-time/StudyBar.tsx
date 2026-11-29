import type { CSSProperties } from 'react'
import { cx } from '~/lib/cx'
import { formatHours } from '~/lib/time'

/** Afmetingen van de grafiek (px). sm = dashboard, lg = studietijd-pagina. */
const SIZES = {
  sm: { hourHeight: 30, height: 96, barWidth: 12, gap: 4, minBar: 0 },
  lg: { hourHeight: 48, height: 160, barWidth: 18, gap: 4, minBar: 2 },
} as const

type StudyBarProps = {
  short: string
  plannedHours: number
  studiedHours: number
  /** Vandaag: label in het vet */
  isToday?: boolean
  size?: keyof typeof SIZES
}

/**
 * Eén dag in de grafiek: staaf "gepland" + staaf "gestudeerd", als eigen SVG.
 * Figma: "Grafiek/Dag".
 * De hoogte staat zowel als SVG-attribuut (werkt overal) als in `style`
 * (y/height als CSS-eigenschap), zodat de staaf vloeiend groeit of krimpt
 * wanneer de waarde verandert (zie study-time.css).
 */
export function StudyBar({ short, plannedHours, studiedHours, isToday = false, size = 'sm' }: StudyBarProps) {
  const { hourHeight, height, barWidth, gap, minBar } = SIZES[size]
  const width = barWidth * 2 + gap
  // Een staaf wordt nooit hoger dan de grafiek
  const barHeight = (hours: number) => Math.max(minBar, Math.min(height, hours * hourHeight))

  const bars = [
    { kind: 'planned', x: 0, h: barHeight(plannedHours) },
    { kind: 'studied', x: barWidth + gap, h: barHeight(studiedHours) },
  ]

  return (
    <li className={cx('study-bar', `study-bar--${size}`, isToday && 'study-bar--today')}>
      {/* Tekstalternatief voor schermlezers */}
      <span className="visually-hidden">
        {short}: {formatHours(studiedHours)} van {formatHours(plannedHours)} uur gestudeerd
      </span>
      <svg
        className="study-bar__chart"
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        focusable="false"
        style={{ '--chart-h': `${height}px` } as CSSProperties}
      >
        {bars.map((bar) => (
          <rect
            key={bar.kind}
            className={`study-bar__bar study-bar__bar--${bar.kind}`}
            x={bar.x}
            y={height - bar.h}
            width={barWidth}
            height={bar.h}
            rx={4}
            style={{ '--bar-y': `${height - bar.h}px`, '--bar-h': `${bar.h}px` } as CSSProperties}
          />
        ))}
      </svg>
      <span className="study-bar__label" aria-hidden="true">
        {short}
      </span>
    </li>
  )
}
