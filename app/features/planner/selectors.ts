import { addDays, diffDays, isWeekend, startOfWeek, dayShort, formatShortDate, formatTitleDate, relativeDayLabel, type ISODate } from '~/lib/date'
import { durationHours, formatTimeRange, fromMinutes, overlaps, toMinutes } from '~/lib/time'
import type { Deadline, DeadlineStatus, InboxMessage, Lesson, Now, StudyBlock } from '~/data/types'

export function minutesUntil(date: ISODate, time: string, now: Now) {
  return diffDays(now.date, date) * 24 * 60 + toMinutes(time) - toMinutes(now.time)
}

export function deadlineStatus(deadline: Deadline, now: Now): DeadlineStatus {
  if (deadline.submittedOn) return 'submitted'
  const minutes = minutesUntil(deadline.date, deadline.time, now)
  if (minutes < 0) return 'late'
  if (minutes < 48 * 60) return 'urgent'
  return 'todo'
}

export function deadlineCountdown(deadline: Deadline, now: Now) {
  const status = deadlineStatus(deadline, now)
  if (status === 'submitted') return 'Ingediend'
  if (status === 'late') return 'Te laat'
  const days = diffDays(now.date, deadline.date)
  if (days === 0) return 'vandaag'
  if (days === 1) return 'morgen'
  return `${days} dagen`
}

export function deadlineRemaining(deadline: Deadline, now: Now) {
  const minutes = minutesUntil(deadline.date, deadline.time, now)
  if (minutes < 0) return 'te laat'
  const days = Math.floor(minutes / (24 * 60))
  const hours = Math.floor((minutes % (24 * 60)) / 60)
  if (days === 0) return hours === 0 ? `nog ${minutes} min` : `nog ${hours} u`
  return `nog ${days} d ${hours} u`
}

export const canDismissDeadline = (status: DeadlineStatus) => status === 'late' || status === 'submitted'

export function panelDeadlines(deadlines: Deadline[], now: Now, dismissedIds: string[] = []) {
  deadlines = deadlines.filter((d) => !dismissedIds.includes(d.id))
  const open = deadlines
    .filter((d) => !d.submittedOn)
    .sort((a, b) => minutesUntil(a.date, a.time, now) - minutesUntil(b.date, b.time, now))
  const submitted = deadlines.filter((d) => d.submittedOn && diffDays(now.date, d.date) >= 0)
  return [...open, ...submitted]
}

const byStart = <T extends { date: ISODate; start: string }>(a: T, b: T) =>
  a.date.localeCompare(b.date) || toMinutes(a.start) - toMinutes(b.start)

const takesPlace = (lesson: Lesson) => lesson.status !== 'vervalt'

export function currentLesson(lessons: Lesson[], now: Now) {
  return lessons.find(
    (l) =>
      takesPlace(l) &&
      l.date === now.date &&
      toMinutes(l.start) <= toMinutes(now.time) &&
      toMinutes(now.time) < toMinutes(l.end),
  )
}

export function nextLesson(lessons: Lesson[], now: Now) {
  return lessons
    .filter((l) => takesPlace(l) && minutesUntil(l.date, l.start, now) > 0)
    .sort(byStart)[0]
}

export function rosterChangesBetween(lessons: Lesson[], from: ISODate, to: ISODate) {
  return lessons
    .filter((l) => l.status !== 'normaal' && l.date >= from && l.date <= to)
    .sort(byStart)
}

export function describeChange(lesson: Lesson) {
  const day = dayShort(lesson.date)
  if (lesson.status === 'vervalt') return `${lesson.course} (${day}) vervalt`
  if (lesson.status === 'online') return `${lesson.course} (${day}) is online`
  return `${lesson.course} (${day}) gaat door in ${lesson.room}`
}

export function studyWeek(blocks: StudyBlock[], now: Now) {
  const monday = startOfWeek(now.date)
  const days = Array.from({ length: 5 }, (_, i) => addDays(monday, i)).map((date) => {
    const dayBlocks = blocks.filter((b) => b.date === date)
    return {
      date,
      short: dayShort(date),
      plannedHours: dayBlocks.reduce((sum, b) => sum + durationHours(b.start, b.end), 0),
      // STAP 2 — uren optellen van alle blokken die `done` zijn, per dag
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

export type Overlap =
  | { kind: 'lesson'; title: string; start: string; end: string; place: string }
  | { kind: 'block'; title: string; start: string; end: string; place: string }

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

const hoursOf = (blocks: StudyBlock[]) => blocks.reduce((sum, b) => sum + durationHours(b.start, b.end), 0)

export const blockCourse = (block: StudyBlock, courseNames: string[]) =>
  courseNames.find((course) => block.linkedTo.startsWith(course)) ?? block.linkedTo

export type BlockStatus = 'done' | 'missed' | 'planned'

export function blockStatus(block: StudyBlock, now: Now): BlockStatus {
  if (block.done) return 'done'
  return minutesUntil(block.date, block.end, now) < 0 ? 'missed' : 'planned'
}

export function studyWeekDetail(blocks: StudyBlock[], anyDayOfWeek: ISODate, courseNames: string[]) {
  const monday = startOfWeek(anyDayOfWeek)
  const sunday = addDays(monday, 6)
  const weekBlocks = blocks
    .filter((b) => b.date >= monday && b.date <= sunday)
    .sort((a, b) => a.date.localeCompare(b.date) || toMinutes(a.start) - toMinutes(b.start))
  const doneBlocks = weekBlocks.filter((b) => b.done)

  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i)).map((date) => {
    const dayBlocks = weekBlocks.filter((b) => b.date === date)
    return {
      date,
      short: dayShort(date),
      plannedHours: hoursOf(dayBlocks),
      studiedHours: hoursOf(dayBlocks.filter((b) => b.done)),
    }
  })

  const perCourse = new Map<string, { planned: number; studied: number }>()
  for (const block of weekBlocks) {
    const course = blockCourse(block, courseNames)
    const entry = perCourse.get(course) ?? { planned: 0, studied: 0 }
    entry.planned += durationHours(block.start, block.end)
    if (block.done) entry.studied += durationHours(block.start, block.end)
    perCourse.set(course, entry)
  }

  const studied = hoursOf(doneBlocks)
  return {
    monday,
    sunday,
    days,
    blocks: weekBlocks,
    planned: hoursOf(weekBlocks),
    studied,
    doneCount: doneBlocks.length,
    averagePerDay: studied / 5,
    courses: [...perCourse].map(([course, hours]) => ({ course, ...hours })),
  }
}

export function courseSummary(course: string, lessons: Lesson[], deadlines: Deadline[], now: Now) {
  const courseLessons = lessons.filter((l) => l.course === course)
  const current = currentLesson(courseLessons, now)
  const next = nextLesson(courseLessons, now)

  const open = deadlines.filter((d) => d.course === course && !d.submittedOn)
  const late = open.filter((d) => deadlineStatus(d, now) === 'late').length

  let lessonLine = 'Geen lessen meer gepland'
  if (current) {
    lessonLine = `Nu bezig · ${formatTimeRange(current.start, current.end)} · ${current.room}`
  } else if (next) {
    const day = diffDays(now.date, next.date) === 0 ? 'vandaag' : `${formatShortDate(next.date)} ·`
    const place = next.status === 'online' ? 'online' : next.room
    lessonLine = `Volgende les: ${day} ${next.start} · ${place}`
  }

  let deadlineLine = 'Geen open opdrachten'
  if (late > 0) deadlineLine = `${late} opdracht${late > 1 ? 'en' : ''} te laat`
  else if (open.length > 0) deadlineLine = `${open.length} opdracht${open.length > 1 ? 'en' : ''} open`

  return {
    course,
    teacher: courseLessons[0]?.teacher,
    isNow: Boolean(current),
    lessonLine,
    deadlineLine,
  }
}

export const unreadCount = (messages: InboxMessage[]) => messages.filter((m) => !m.read).length

export const sortedMessages = (messages: InboxMessage[]) =>
  [...messages].sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time))

export function messageTime(message: InboxMessage, now: Now) {
  const diff = diffDays(now.date, message.date)
  if (diff === 0 || diff === -1) return `${relativeDayLabel(message.date, now.date)} ${message.time}`
  const short = formatShortDate(message.date)
  return short.charAt(0).toUpperCase() + short.slice(1)
}

export const lessonWhen = (lesson: Lesson) =>
  `${formatTitleDate(lesson.date)} · ${formatTimeRange(lesson.start, lesson.end)}`

export function upcomingLessons(lessons: Lesson[], course: string, now: Now, count = 3) {
  return lessons
    .filter((l) => l.course === course && takesPlace(l) && minutesUntil(l.date, l.end, now) > 0)
    .sort(byStart)
    .slice(0, count)
}

export function courseDeadlines(deadlines: Deadline[], course: string, now: Now) {
  const own = deadlines.filter((d) => d.course === course)
  return {
    open: own
      .filter((d) => !d.submittedOn)
      .sort((a, b) => minutesUntil(a.date, a.time, now) - minutesUntil(b.date, b.time, now)),
    submitted: own.filter((d) => d.submittedOn).sort((a, b) => b.date.localeCompare(a.date)),
  }
}

export const moduleKey = (slug: string, week: number) => `${slug}/${week}`
