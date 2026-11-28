/**
 * Afgeleide gegevens: alles wat je uit de state kan berekenen
 * (status van deadlines, volgende les, studietijd, overlap, …).
 */
import { addDays, diffDays, isWeekend, startOfWeek, dayShort, type ISODate } from '~/lib/date'
import { durationHours, fromMinutes, overlaps, toMinutes } from '~/lib/time'
import type { Deadline, DeadlineStatus, Lesson, Now, StudyBlock } from '~/data/types'

/* ---------- Tijd ---------- */

/** Minuten van "nu" tot een datum + tijd (negatief = voorbij) */
export function minutesUntil(date: ISODate, time: string, now: Now) {
  return diffDays(now.date, date) * 24 * 60 + toMinutes(time) - toMinutes(now.time)
}

/* ---------- Deadlines ---------- */

export function deadlineStatus(deadline: Deadline, now: Now): DeadlineStatus {
  if (deadline.submittedOn) return 'submitted'
  const minutes = minutesUntil(deadline.date, deadline.time, now)
  if (minutes < 0) return 'late'
  if (minutes < 48 * 60) return 'urgent'
  return 'todo'
}

/** "Te laat", "vandaag", "morgen", "6 dagen", "Ingediend" */
export function deadlineCountdown(deadline: Deadline, now: Now) {
  const status = deadlineStatus(deadline, now)
  if (status === 'submitted') return 'Ingediend'
  if (status === 'late') return 'Te laat'
  const days = diffDays(now.date, deadline.date)
  if (days === 0) return 'vandaag'
  if (days === 1) return 'morgen'
  return `${days} dagen`
}

/** "nog 1 d 13 u" */
export function deadlineRemaining(deadline: Deadline, now: Now) {
  const minutes = minutesUntil(deadline.date, deadline.time, now)
  if (minutes < 0) return 'te laat'
  const days = Math.floor(minutes / (24 * 60))
  const hours = Math.floor((minutes % (24 * 60)) / 60)
  if (days === 0) return hours === 0 ? `nog ${minutes} min` : `nog ${hours} u`
  return `nog ${days} d ${hours} u`
}

/** Deadlines voor het paneel "Indienen": open eerst (vroegste bovenaan), ingediend achteraan. */
export function panelDeadlines(deadlines: Deadline[], now: Now) {
  const open = deadlines
    .filter((d) => !d.submittedOn)
    .sort((a, b) => minutesUntil(a.date, a.time, now) - minutesUntil(b.date, b.time, now))
  const submitted = deadlines.filter((d) => d.submittedOn && diffDays(now.date, d.date) >= 0)
  return [...open, ...submitted]
}

/* ---------- Lessen ---------- */

const byStart = <T extends { date: ISODate; start: string }>(a: T, b: T) =>
  a.date.localeCompare(b.date) || toMinutes(a.start) - toMinutes(b.start)

const takesPlace = (lesson: Lesson) => lesson.status !== 'vervalt'

/** Les die op dit moment bezig is */
export function currentLesson(lessons: Lesson[], now: Now) {
  return lessons.find(
    (l) =>
      takesPlace(l) &&
      l.date === now.date &&
      toMinutes(l.start) <= toMinutes(now.time) &&
      toMinutes(now.time) < toMinutes(l.end),
  )
}

/** Eerstvolgende les na nu */
export function nextLesson(lessons: Lesson[], now: Now) {
  return lessons
    .filter((l) => takesPlace(l) && minutesUntil(l.date, l.start, now) > 0)
    .sort(byStart)[0]
}

/** Wijzigingen in het rooster tussen twee datums */
export function rosterChangesBetween(lessons: Lesson[], from: ISODate, to: ISODate) {
  return lessons
    .filter((l) => l.status !== 'normaal' && l.date >= from && l.date <= to)
    .sort(byStart)
}

/** Zin voor de banner: "Frontend Development (do) gaat door in C.105" */
export function describeChange(lesson: Lesson) {
  const day = dayShort(lesson.date)
  if (lesson.status === 'vervalt') return `${lesson.course} (${day}) vervalt`
  if (lesson.status === 'online') return `${lesson.course} (${day}) is online`
  return `${lesson.course} (${day}) gaat door in ${lesson.room}`
}

/* ---------- Studietijd ---------- */

export function studyWeek(blocks: StudyBlock[], now: Now) {
  const monday = startOfWeek(now.date)
  const days = Array.from({ length: 5 }, (_, i) => addDays(monday, i)).map((date) => {
    const dayBlocks = blocks.filter((b) => b.date === date)
    return {
      date,
      short: dayShort(date),
      plannedHours: dayBlocks.reduce((sum, b) => sum + durationHours(b.start, b.end), 0),
      studiedHours: dayBlocks
        .filter((b) => b.done)
        .reduce((sum, b) => sum + durationHours(b.start, b.end), 0),
    }
  })
  const weekBlocks = blocks.filter((b) => b.date >= monday && b.date <= addDays(monday, 6))
  return {
    days,
    planned: weekBlocks.reduce((sum, b) => sum + durationHours(b.start, b.end), 0),
    studied: weekBlocks.filter((b) => b.done).reduce((sum, b) => sum + durationHours(b.start, b.end), 0),
  }
}

/* ---------- Overlap ---------- */

export type Overlap =
  | { kind: 'lesson'; title: string; start: string; end: string; place: string }
  | { kind: 'block'; title: string; start: string; end: string; place: string }

/** Zoekt een les of studieblok dat overlapt met het gekozen tijdvak. */
export function findOverlap(
  slot: { date: ISODate; start: string; end: string },
  lessons: Lesson[],
  blocks: StudyBlock[],
  ignoreBlockId?: string,
): Overlap | undefined {
  if (toMinutes(slot.end) <= toMinutes(slot.start)) return undefined
  const lesson = lessons.find(
    (l) => takesPlace(l) && l.date === slot.date && overlaps(slot.start, slot.end, l.start, l.end),
  )
  if (lesson) {
    return { kind: 'lesson', title: lesson.course, start: lesson.start, end: lesson.end, place: lesson.room }
  }
  const block = blocks.find(
    (b) => b.id !== ignoreBlockId && b.date === slot.date && overlaps(slot.start, slot.end, b.start, b.end),
  )
  if (block) {
    return { kind: 'block', title: block.title, start: block.start, end: block.end, place: block.location }
  }
  return undefined
}

/** Eerste vrije uur vanaf nu (voor de knop "Plan studieblok"). */
export function suggestSlot(lessons: Lesson[], blocks: StudyBlock[], now: Now, length = 120) {
  for (let day = 0; day < 14; day++) {
    const date = addDays(now.date, day)
    if (isWeekend(date)) continue
    const from = day === 0 ? Math.ceil((toMinutes(now.time) + 15) / 60) * 60 : 9 * 60
    for (let start = from; start + length <= 21 * 60; start += 30) {
      const slot = { date, start: fromMinutes(start), end: fromMinutes(start + length) }
      if (!findOverlap(slot, lessons, blocks)) return slot
    }
  }
  return { date: now.date, start: '13:00', end: '15:00' }
}
