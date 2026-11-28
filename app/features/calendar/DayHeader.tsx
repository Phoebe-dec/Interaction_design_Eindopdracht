import { cx } from '~/lib/cx'
import { dayLong, dayOfMonth, dayShort, formatLongDate } from '~/lib/date'
import type { GridDay } from './types'

type DayHeaderProps = {
  day: GridDay
  /** short = "do 19" (week), long = "donderdag 19" (dag) */
  format?: 'short' | 'long'
  onSelect?: () => void
}

/** Dagnaam + datum boven een kolom. Klik = naar de dagweergave. Figma: "Kalender/Dagkop". */
export function DayHeader({ day, format = 'short', onSelect }: DayHeaderProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={day.isToday ? 'date' : undefined}
      aria-label={`Bekijk ${formatLongDate(day.date)}`}
      className={cx(
        'day-header',
        day.isToday && 'day-header--today',
        !day.wide && 'day-header--compact',
      )}
    >
      <span className="day-header__day">{format === 'long' ? dayLong(day.date) : dayShort(day.date)}</span>
      <span className="day-header__date">{dayOfMonth(day.date)}</span>
    </button>
  )
}
