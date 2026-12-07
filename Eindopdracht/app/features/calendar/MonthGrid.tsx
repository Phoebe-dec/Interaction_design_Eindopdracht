import { FileClock, NotebookText, PencilLine, type LucideIcon } from 'lucide-react'
import { Icon } from '~/components/ui/Icon'
import { cx } from '~/lib/cx'
import { dayOfMonth, formatLongDate, isSameMonth, isWeekend, type ISODate } from '~/lib/date'
import type { MonthItem } from './types'

type MonthGridProps = {
  /** Alle dagen in het raster (volledige weken) */
  days: ISODate[]
  /** Een dag in de getoonde maand */
  month: ISODate
  today: ISODate
  itemsByDate: Map<ISODate, MonthItem[]>
  onDayClick: (date: ISODate) => void
}

const WEEKDAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo']
/** Figma "Maand/Dag": 3 vaste plaatsen, de rest wordt "+n meer" */
const MAX_ITEMS = 3

const itemIcon: Record<MonthItem['kind'], LucideIcon> = {
  deadline: FileClock,
  lesson: NotebookText,
  block: PencilLine,
}

/** Maandweergave. Klik op een dag = naar de dagweergave. */
export function MonthGrid({ days, month, today, itemsByDate, onDayClick }: MonthGridProps) {
  return (
    <div className="month-grid">
      <div className="month-grid__weekdays" aria-hidden="true">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="month-grid__days">
        {days.map((date) => {
          const items = itemsByDate.get(date) ?? []
          const hidden = items.length - MAX_ITEMS
          return (
            <button
              key={date}
              type="button"
              aria-label={`${formatLongDate(date)}, ${items.length} items`}
              className={cx(
                'month-day',
                (!isSameMonth(date, month) || isWeekend(date)) && 'month-day--muted',
                date === today && 'month-day--today',
              )}
              onClick={() => onDayClick(date)}
            >
              <span className="month-day__number">{dayOfMonth(date)}</span>
              <span className="month-day__items">
                {items.slice(0, hidden > 0 ? MAX_ITEMS - 1 : MAX_ITEMS).map((item) => (
                  <span
                    key={item.id}
                    className={cx(
                      'month-item',
                      `month-item--${item.kind}`,
                      item.cancelled && 'month-item--cancelled',
                    )}
                  >
                    <Icon icon={itemIcon[item.kind]} size="xs" />
                    <span className="month-item__label">{item.label}</span>
                  </span>
                ))}
                {hidden > 0 && <span className="month-day__more">+{hidden + 1} meer</span>}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
