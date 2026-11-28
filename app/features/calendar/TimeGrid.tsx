import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { cx } from '~/lib/cx'
import type { ISODate } from '~/lib/date'
import { fromMinutes, snapMinutes, toMinutes } from '~/lib/time'
import type { Now } from '~/data/types'
import { DayHeader } from './DayHeader'
import { DeadlineChip } from './DeadlineChip'
import { EventCard } from './EventCard'
import { NowIndicator } from './NowIndicator'
import { layoutLanes } from './layout'
import type { GridDay, GridDeadline, GridItem } from './types'

type TimeGridProps = {
  days: GridDay[]
  items: GridItem[]
  deadlines: GridDeadline[]
  now: Now
  /** short = weekweergave, long = dagweergave */
  headerFormat?: 'short' | 'long'
  /** Eerste en laatste uur in het raster */
  startHour?: number
  endHour?: number
  selectedId?: string
  onDayClick?: (date: ISODate) => void
  onItemClick?: (item: GridItem, element: HTMLElement) => void
  onDeadlineClick?: (id: string, element: HTMLElement) => void
  /** Klik op een leeg vak → nieuw studieblok op dat uur */
  onSlotClick?: (date: ISODate, time: string) => void
  /** Studieblok versleept naar een nieuwe plek */
  onBlockMove?: (id: string, date: ISODate, start: string, end: string) => void
}

type DragPreview = { id: string; date: ISODate; start: string; end: string }

const pad = (hour: number) => `${String(hour).padStart(2, '0')}:00`
const DRAG_THRESHOLD = 5

/**
 * Urenraster voor de dag- en weekweergave: dagkoppen, deadline-rij,
 * uren met lessen/studieblokken, de "nu"-lijn en verslepen van studieblokken.
 */
export function TimeGrid({
  days,
  items,
  deadlines,
  now,
  headerFormat = 'short',
  startHour = 7,
  endHour = 21,
  selectedId,
  onDayClick,
  onItemClick,
  onDeadlineClick,
  onSlotClick,
  onBlockMove,
}: TimeGridProps) {
  const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i)
  const totalMinutes = hours.length * 60
  const columnRefs = useRef(new Map<ISODate, HTMLDivElement>())
  const suppressClick = useRef(false)
  const [drag, setDrag] = useState<DragPreview | null>(null)

  // Kolombreedtes: brede dagen delen de ruimte, smalle (weekend) zijn vast
  const columns = [
    'var(--calendar-time-col)',
    ...days.map((d) => (d.wide ? 'minmax(0, 1fr)' : 'var(--calendar-weekend-col)')),
  ].join(' ')
  const gridStyle = { '--calendar-columns': columns, '--calendar-hours': hours.length } as CSSProperties

  /* ---------- Verslepen ---------- */
  const startDrag = (item: GridItem) => (event: ReactPointerEvent<HTMLElement>) => {
    if (event.button !== 0 || !onBlockMove) return
    const x0 = event.clientX
    const y0 = event.clientY
    const originStart = toMinutes(item.start)
    const duration = toMinutes(item.end) - originStart
    let moved = false
    let preview: DragPreview = { id: item.id, date: item.date, start: item.start, end: item.end }

    const onMove = (ev: PointerEvent) => {
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < DRAG_THRESHOLD) return
      moved = true
      document.body.classList.add('is-dragging')
      const column = columnRefs.current.get(item.date)
      if (!column) return
      const pxPerMinute = column.clientHeight / totalMinutes
      const delta = snapMinutes((ev.clientY - y0) / pxPerMinute)
      const start = Math.min(
        Math.max(originStart + delta, startHour * 60),
        (endHour + 1) * 60 - duration,
      )
      // Welke dagkolom zit onder de muis?
      let date = preview.date
      for (const [columnDate, el] of columnRefs.current) {
        const rect = el.getBoundingClientRect()
        if (ev.clientX >= rect.left && ev.clientX < rect.right) date = columnDate
      }
      preview = { id: item.id, date, start: fromMinutes(start), end: fromMinutes(start + duration) }
      setDrag(preview)
    }

    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      document.body.classList.remove('is-dragging')
      if (!moved) return
      suppressClick.current = true
      setTimeout(() => (suppressClick.current = false), 0)
      setDrag(null)
      if (preview.date !== item.date || preview.start !== item.start) {
        onBlockMove(item.id, preview.date, preview.start, preview.end)
      }
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const handleItemClick = (item: GridItem) => (element: HTMLElement) => {
    if (suppressClick.current) return
    onItemClick?.(item, element)
  }

  /* ---------- Klik op een leeg vak ---------- */
  const handleSlotClick = (date: ISODate) => (event: React.MouseEvent<HTMLDivElement>) => {
    if (!onSlotClick || event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    const minutes = snapMinutes(((event.clientY - rect.top) / rect.height) * totalMinutes, 30)
    onSlotClick(date, fromMinutes(Math.min(startHour * 60 + minutes, endHour * 60)))
  }

  const draggedItem = drag ? items.find((i) => i.id === drag.id) : undefined
  const showNow = toMinutes(now.time) >= startHour * 60 && toMinutes(now.time) <= (endHour + 1) * 60

  return (
    <div className="time-grid" style={gridStyle}>
      {/* Rij 1 — dagkoppen */}
      <div className="time-grid__row">
        <span aria-hidden="true" />
        {days.map((day) => (
          <DayHeader
            key={day.date}
            day={day}
            format={headerFormat}
            onSelect={onDayClick ? () => onDayClick(day.date) : undefined}
          />
        ))}
      </div>

      {/* Rij 2 — deadlines */}
      <div className="time-grid__row time-grid__row--deadlines">
        <span aria-hidden="true" />
        {days.map((day) => (
          <div key={day.date} className="time-grid__deadline-cell">
            {deadlines
              .filter((deadline) => deadline.date === day.date)
              .map((deadline) => (
                <DeadlineChip
                  key={deadline.id}
                  label={deadline.label}
                  onClick={(el) => onDeadlineClick?.(deadline.id, el)}
                />
              ))}
          </div>
        ))}
      </div>

      {/* Rij 3 — scrollbaar urenraster */}
      <div className="time-grid__scroll">
        <div className="time-grid__body">
          <ol className="time-grid__hours" aria-hidden="true">
            {hours.map((hour) => (
              <li key={hour} className="time-grid__hour">
                {pad(hour)}
              </li>
            ))}
          </ol>

          {days.map((day) => {
            const dayItems = items.filter((i) => i.date === day.date && i.id !== drag?.id)
            const lanes = layoutLanes(dayItems)
            return (
              <div
                key={day.date}
                ref={(el) => {
                  if (el) columnRefs.current.set(day.date, el)
                  else columnRefs.current.delete(day.date)
                }}
                className={cx(
                  'time-grid__day',
                  (day.isToday || !day.wide) && 'time-grid__day--shaded',
                  onSlotClick && 'time-grid__day--clickable',
                )}
                onClick={handleSlotClick(day.date)}
              >
                {dayItems.map((item) => (
                  <EventCard
                    key={item.id}
                    item={item}
                    startHour={startHour}
                    {...lanes.get(item.id)}
                    selected={item.id === selectedId}
                    onClick={item.kind === 'draft' ? undefined : handleItemClick(item)}
                    onPointerDown={item.kind === 'block' ? startDrag(item) : undefined}
                  />
                ))}

                {/* Tijdens het verslepen: gestippelde oude plek + blok op de nieuwe plek */}
                {draggedItem && draggedItem.date === day.date && (
                  <EventCard item={draggedItem} startHour={startHour} ghost />
                )}
                {draggedItem && drag && drag.date === day.date && (
                  <>
                    <span
                      className="time-grid__drag-time"
                      style={{ '--event-start': toMinutes(drag.start) - startHour * 60 } as CSSProperties}
                    >
                      {drag.start} – {drag.end}
                    </span>
                    <EventCard
                      item={{ ...draggedItem, date: drag.date, start: drag.start, end: drag.end }}
                      startHour={startHour}
                      dragging
                    />
                  </>
                )}

                {day.isToday && showNow && <NowIndicator time={now.time} startHour={startHour} />}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
