import type { CSSProperties } from 'react'
import { cx } from '~/lib/cx'
import { formatHours } from '~/lib/time'

type StudyBarProps = {
  short: string
  plannedHours: number
  studiedHours: number
  /** Vandaag: label in het vet */
  isToday?: boolean
}

/** Eén dag in de grafiek: staaf "gepland" + staaf "gestudeerd". Figma: "Grafiek/Dag". */
export function StudyBar({ short, plannedHours, studiedHours, isToday = false }: StudyBarProps) {
  const style = { '--planned': plannedHours, '--studied': studiedHours } as CSSProperties

  return (
    <li
      className={cx('study-bar', isToday && 'study-bar--today')}
      style={style}
      aria-label={`${short}: ${formatHours(studiedHours)} van ${formatHours(plannedHours)} uur gestudeerd`}
    >
      <div className="study-bar__bars" aria-hidden="true">
        <span className="study-bar__bar study-bar__bar--planned" />
        <span className="study-bar__bar study-bar__bar--studied" />
      </div>
      <span className="study-bar__label">{short}</span>
    </li>
  )
}
