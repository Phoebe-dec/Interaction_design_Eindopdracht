import type { CSSProperties } from 'react'
import { formatHours } from '~/lib/time'

type StudyBarProps = {
  short: string
  plannedHours: number
  studiedHours: number
}

/** Eén dag in de grafiek: staaf "gepland" + staaf "gestudeerd". Figma: "Grafiek/Dag". */
export function StudyBar({ short, plannedHours, studiedHours }: StudyBarProps) {
  const style = { '--planned': plannedHours, '--studied': studiedHours } as CSSProperties

  return (
    <li
      className="study-bar"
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
