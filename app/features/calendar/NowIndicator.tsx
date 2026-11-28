import type { CSSProperties } from 'react'
import { toMinutes } from '~/lib/time'

type NowIndicatorProps = {
  /** "HH:MM" */
  time: string
  startHour: number
}

/** Rode lijn met bolletje op het huidige tijdstip. Figma: "Nu-lijn" + "Nu-punt". */
export function NowIndicator({ time, startHour }: NowIndicatorProps) {
  const style = { '--now-offset': toMinutes(time) - startHour * 60 } as CSSProperties
  return (
    <div className="now-indicator" style={style}>
      <span className="visually-hidden">Nu: {time}</span>
    </div>
  )
}
