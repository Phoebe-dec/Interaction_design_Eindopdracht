import { addDays, diffDays, weekdayIndex, type ISODate } from '~/lib/date'
import type { Deadline, Lesson, Now, RosterChange, StudyBlock } from './types'

/** Startdata voor de demo (zoals in het Figma-design, week 47 van 2026). */

export const user = {
  firstName: 'Phoebe',
  unreadCount: 3,
}

/** Standaard "nu" van de demo: donderdag 19 november, 10:15. */
export const DEFAULT_NOW: Now = { date: '2026-11-19', time: '10:15' }

const CAMPUS = 'Campus Kortrijk Weide'

type LessonTemplate = Omit<Lesson, 'id' | 'date' | 'status' | 'campus'>

/** Lessenrooster per weekdag (0 = maandag). */
const weeklySchedule: Record<number, LessonTemplate[]> = {
  0: [
    { course: 'Interaction Design', start: '08:30', end: '11:30', room: 'B.204', teacher: 'Tom De Smet' },
    { course: 'Data Analysis', start: '13:00', end: '15:30', room: 'A.112', teacher: 'Sarah Peeters' },
  ],
  1: [{ course: 'Frontend Development', start: '09:00', end: '12:00', room: 'C.003', teacher: 'Lies Vandenberghe' }],
  2: [{ course: 'Project Management', start: '10:00', end: '12:00', room: 'B.204', teacher: 'Eva Claes' }],
  3: [
    { course: 'UX Design', start: '09:00', end: '11:30', room: 'B.204', teacher: 'Jonas Maes' },
    { course: 'Frontend Development', start: '12:30', end: '13:45', room: 'A.112', teacher: 'Lies Vandenberghe' },
  ],
  4: [{ course: 'Data Analysis', start: '09:00', end: '11:00', room: 'A.112', teacher: 'Sarah Peeters' }],
}

export const courses = Object.values(weeklySchedule)
  .flat()
  .map((lesson) => lesson.course)
  .filter((course, i, all) => all.indexOf(course) === i)

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** Maakt alle lessen tussen twee datums aan op basis van het weekrooster. */
function generateLessons(from: ISODate, to: ISODate): Lesson[] {
  const lessons: Lesson[] = []
  for (let i = 0; i <= diffDays(from, to); i++) {
    const date = addDays(from, i)
    for (const template of weeklySchedule[weekdayIndex(date)] ?? []) {
      lessons.push({
        ...template,
        id: `${date}-${slug(template.course)}-${template.start.replace(':', '')}`,
        date,
        campus: CAMPUS,
        status: 'normaal',
      })
    }
  }
  return lessons
}

export const initialLessons = generateLessons('2026-10-26', '2026-12-20')

/** Roosterwijzigingen die tijdens de demo als melding binnenkomen (scherm 01e → 05). */
export const incomingRosterChanges: RosterChange[] = [
  { lessonId: '2026-11-19-frontend-development-1230', status: 'gewijzigd', room: 'C.105' },
  { lessonId: '2026-11-20-data-analysis-0900', status: 'vervalt' },
  { lessonId: '2026-11-18-project-management-1000', status: 'online', room: 'Online · Teams' },
]

export const initialDeadlines: Deadline[] = [
  { id: 'd1', title: 'Data Analysis – opdracht 2', course: 'Data Analysis', date: '2026-11-17', time: '12:00', platform: 'Leho' },
  { id: 'd2', title: 'Eindopdracht v1', course: 'UX Design', date: '2026-11-20', time: '23:59', platform: 'Leho' },
  { id: 'd3', title: 'Reflectieverslag UX', course: 'UX Design', date: '2026-11-25', time: '23:59', platform: 'Leho' },
  { id: 'd4', title: 'Data Analysis – opdracht 3', course: 'Data Analysis', date: '2026-11-23', time: '12:00', platform: 'Leho', submittedOn: '2026-11-18' },
  { id: 'd5', title: "Persona's", course: 'UX Design', date: '2026-11-06', time: '23:59', platform: 'Leho', submittedOn: '2026-11-05' },
]

export const initialStudyBlocks: StudyBlock[] = [
  { id: 'b1', title: 'Studeren: Frontend', linkedTo: 'Frontend Development', date: '2026-11-16', start: '16:00', end: '18:00', location: 'Thuis', done: true },
  { id: 'b2', title: 'Flashcards Data Analysis', linkedTo: 'Data Analysis', date: '2026-11-17', start: '20:00', end: '20:30', location: 'Thuis', done: true },
  { id: 'b3', title: 'Werken aan Eindopdracht', linkedTo: 'UX Design – Eindopdracht v1', date: '2026-11-18', start: '13:30', end: '16:30', location: 'Thuis', done: true },
  { id: 'b4', title: 'Studeren: Data Analysis', linkedTo: 'Data Analysis – opdracht 3', date: '2026-11-19', start: '14:00', end: '16:00', location: 'Bibliotheek', done: false },
  { id: 'b5', title: 'Reflectieverslag schrijven', linkedTo: 'UX Design – Reflectieverslag UX', date: '2026-11-20', start: '19:00', end: '20:30', location: 'Thuis', done: false },
  { id: 'b6', title: 'Studeren: Frontend', linkedTo: 'Frontend Development', date: '2026-11-10', start: '19:00', end: '21:00', location: 'Thuis', done: true },
  { id: 'b7', title: 'Data Analysis oefenen', linkedTo: 'Data Analysis', date: '2026-11-12', start: '14:00', end: '16:00', location: 'Bibliotheek', done: true },
  { id: 'b8', title: 'Reflectieverslag UX', linkedTo: 'UX Design – Reflectieverslag UX', date: '2026-11-26', start: '15:00', end: '17:00', location: 'Thuis', done: false },
]

/** Label van een deadline in de keuzelijst "Vak of opdracht". */
export const deadlineLabel = (deadline: Deadline) =>
  deadline.title.startsWith(deadline.course) ? deadline.title : `${deadline.course} – ${deadline.title}`
