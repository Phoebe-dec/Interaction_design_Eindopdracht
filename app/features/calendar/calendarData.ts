/**
 * Zet lessen, studieblokken en deadlines om naar wat de kalender toont
 * (GridItem, GridDeadline, MonthItem), rekening houdend met de filters.
 */
import { isWeekend, relativeDayLabel, type ISODate } from '~/lib/date'
import { toMinutes } from '~/lib/time'
import type { CalendarFilters, Deadline, Lesson, Now, StudyBlock } from '~/data/types'
import { minutesUntil } from '~/features/planner/selectors'
import type { EventVariant, GridDay, GridDeadline, GridItem, MonthItem } from './types'

function lessonVariant(lesson: Lesson, now: Now): EventVariant {
  if (lesson.status === 'vervalt') return 'vervalt'
  const isNow =
    lesson.date === now.date &&
    toMinutes(lesson.start) <= toMinutes(now.time) &&
    toMinutes(now.time) < toMinutes(lesson.end)
  if (isNow) return 'nu'
  if (lesson.status === 'online') return 'online'
  if (lesson.status === 'gewijzigd') return 'gewijzigd'
  return 'les'
}

export function toGridItems(
  dates: ISODate[],
  lessons: Lesson[],
  blocks: StudyBlock[],
  filters: CalendarFilters,
  now: Now,
): GridItem[] {
  const inRange = (date: ISODate) => dates.includes(date)
  const lessonItems: GridItem[] = filters.lessen
    ? lessons.filter((l) => inRange(l.date)).map((l) => ({
        id: l.id,
        kind: 'lesson',
        date: l.date,
        start: l.start,
        end: l.end,
        title: l.course,
        location: l.room,
        variant: lessonVariant(l, now),
      }))
    : []
  const blockItems: GridItem[] = filters.planning
    ? blocks.filter((b) => inRange(b.date)).map((b) => ({
        id: b.id,
        kind: 'block',
        date: b.date,
        start: b.start,
        end: b.end,
        title: b.title,
        location: b.location,
        // "Gedaan" toon je alleen bij blokken die nog niet voorbij zijn;
        // voorbije blokken zijn gewoon geschiedenis (zoals in Figma 01)
        variant: b.done && minutesUntil(b.date, b.end, now) > 0 ? 'gedaan' : 'studieblok',
      }))
    : []
  return [...lessonItems, ...blockItems]
}

/** Weekend-kolommen zijn smal, tenzij er iets in staat. */
export function toGridDays(dates: ISODate[], items: GridItem[], today: ISODate): GridDay[] {
  return dates.map((date) => ({
    date,
    isToday: date === today,
    wide: dates.length === 1 || !isWeekend(date) || items.some((i) => i.date === date),
  }))
}

export function toGridDeadlines(
  dates: ISODate[],
  deadlines: Deadline[],
  filters: CalendarFilters,
  now: Now,
  withDayLabel = false,
): GridDeadline[] {
  if (!filters.deadlines) return []
  return deadlines
    .filter((d) => dates.includes(d.date))
    .map((d) => ({
      id: d.id,
      date: d.date,
      label: `${withDayLabel ? `${relativeDayLabel(d.date, now.date)} ` : ''}${d.time} · ${d.title}`,
    }))
}

/** Items per dag voor de maandweergave: deadlines eerst, dan volgens uur. */
export function toMonthItems(
  dates: ISODate[],
  lessons: Lesson[],
  blocks: StudyBlock[],
  deadlines: Deadline[],
  filters: CalendarFilters,
) {
  const map = new Map<ISODate, MonthItem[]>()
  for (const date of dates) {
    const dayDeadlines = filters.deadlines
      ? deadlines
          .filter((d) => d.date === date)
          .map((d) => ({ id: d.id, kind: 'deadline' as const, label: `${d.time} ${d.title}`, sort: -1 }))
      : []
    const dayLessons = filters.lessen
      ? lessons
          .filter((l) => l.date === date)
          .map((l) => ({
            id: l.id,
            kind: 'lesson' as const,
            label: `${l.start} ${l.course}`,
            cancelled: l.status === 'vervalt',
            sort: toMinutes(l.start),
          }))
      : []
    const dayBlocks = filters.planning
      ? blocks
          .filter((b) => b.date === date)
          .map((b) => ({ id: b.id, kind: 'block' as const, label: `${b.start} ${b.title}`, sort: toMinutes(b.start) }))
      : []
    const items = [...dayDeadlines, ...[...dayLessons, ...dayBlocks].sort((a, b) => a.sort - b.sort)]
    map.set(date, items.map(({ sort: _sort, ...item }) => item))
  }
  return map
}
