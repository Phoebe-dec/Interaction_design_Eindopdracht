import { addDays, diffDays, weekdayIndex, type ISODate } from '~/lib/date'
import type { Deadline, InboxMessage, Lesson, Now, RosterChange, Settings, StudyBlock } from './types'

/** Startdata voor de demo (zoals in het Figma-design, week 47 van 2026). */

export const user = {
  firstName: 'Phoebe',
  studentNumber: 'LMAO123',
  email: 'phoebe.deceuninck@student.howest.be',
  campus: 'Kortrijk Weide',
  programme: 'Multimedia & Creative Technology',
  /** Regel onder de naam op de profielpagina */
  tagline: 'Bachelor Multimedia & Creative Technology · 2e jaar · Campus Kortrijk',
  academicYear: '2026-27',
  credits: { programme: 180, earnedBefore: 60, enrolled: 60 },
}

export const initialSettings: Settings = {
  weeklyGoal: 9,
  darkMode: null, // volgt prefers-color-scheme tot je de schakelaar gebruikt
  rosterAlerts: true,
  deadlineReminders: true,
  suggestBlocks: false,
  avatar: '/images/avatar.jpg',
}

/** Studiepunten per vak */
export const COURSE_CREDITS = 6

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
  {
    id: 'd1', title: 'Data Analysis – opdracht 2', course: 'Data Analysis', date: '2026-11-17', time: '12:00', platform: 'Leho',
    workType: 'individueel', deliverable: 'Jupyter notebook (.ipynb)', fileTypes: ['ipynb'],
    description: 'Analyseer de dataset over fietsgebruik in Kortrijk en beantwoord de vijf onderzoeksvragen met grafieken.',
  },
  {
    id: 'd2', title: 'Eindopdracht v1', course: 'UX Design', date: '2026-11-20', time: '23:59', platform: 'Leho',
    workType: 'groepswerk', deliverable: 'PDF + Figma-link', fileTypes: ['pdf'], linkLabel: 'Figma-link',
    description: 'Werk een klikbaar prototype uit voor je studiedashboard en lever een korte toelichting in (max. 2 pagina’s).',
  },
  {
    id: 'd3', title: 'Reflectieverslag UX', course: 'UX Design', date: '2026-11-25', time: '23:59', platform: 'Leho',
    workType: 'individueel', deliverable: 'PDF', fileTypes: ['pdf'],
    description: 'Reflecteer in maximaal 1000 woorden op je ontwerpproces en wat je zou veranderen na de usability test.',
  },
  {
    id: 'd4', title: 'Data Analysis – opdracht 3', course: 'Data Analysis', date: '2026-11-23', time: '12:00', platform: 'Leho', submittedOn: '2026-11-18',
    workType: 'individueel', deliverable: 'Jupyter notebook (.ipynb)', fileTypes: ['ipynb'], submittedFile: 'opdracht3_regressie.ipynb',
    description: 'Bouw een regressiemodel en bespreek de resultaten in een korte paragraaf.',
  },
  {
    id: 'd5', title: "Persona's en klantreis", course: 'UX Design', date: '2026-11-06', time: '23:59', platform: 'Leho', submittedOn: '2026-11-05', score: '16/20',
    workType: 'groepswerk', deliverable: 'PDF', fileTypes: ['pdf'], submittedFile: 'personas_klantreis.pdf',
    description: 'Maak twee persona’s en een klantreis op basis van je interviews.',
  },
  {
    id: 'd6', title: 'Usability test – rapport', course: 'UX Design', date: '2026-12-11', time: '17:00', platform: 'Leho',
    workType: 'groepswerk', deliverable: 'PDF', fileTypes: ['pdf'],
    description: 'Test je prototype met vijf gebruikers en verwerk de resultaten in een rapport met verbeterpunten.',
  },
  {
    id: 'd7', title: 'Portfolio-website', course: 'Frontend Development', date: '2026-12-04', time: '23:59', platform: 'GitHub',
    workType: 'individueel', deliverable: 'ZIP-bestand + live link', fileTypes: ['zip'], linkLabel: 'Live link',
    description: 'Bouw een responsive portfolio-website met minstens drie pagina’s en zet ze online.',
  },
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

/**
 * Meldingen in de inbox (Figma 19). De melding "Lokaal gewijzigd" komt er
 * tijdens de demo bij zodra de roosterwijziging binnenkomt.
 */
export const initialMessages: InboxMessage[] = [
  {
    id: 'm-vervalt',
    kind: 'vervalt',
    title: 'Les vervalt · Data Analysis',
    preview: 'De les van vrijdag 20 november (09:00) vervalt.',
    body: 'De les Data Analysis van vrijdag 20 november gaat niet door. Je hoeft die ochtend niet naar de campus te komen. De leerstof wordt in de volgende les ingehaald.',
    sender: 'Sarah Peeters',
    date: '2026-11-18',
    time: '17:40',
    read: false,
    lessonId: '2026-11-20-data-analysis-0900',
  },
  {
    id: 'm-opdracht',
    kind: 'opdracht',
    title: 'Nieuwe opdracht · UX Design',
    preview: '"Usability test – rapport" staat online. Deadline vr 11 december.',
    body: 'De opdracht "Usability test – rapport" staat online op Leho. Je dient ze in voor vrijdag 11 december om 23:59. Je vindt de opgave en het beoordelingsformulier bij de vakpagina.',
    sender: 'Jonas Maes',
    date: '2026-11-18',
    time: '10:05',
    read: false,
  },
  {
    id: 'm-feedback',
    kind: 'feedback',
    title: "Feedback · Persona's en klantreis",
    preview: 'Je opdracht is beoordeeld: 16/20.',
    body: "Je opdracht \"Persona's en klantreis\" is beoordeeld: 16/20. De feedback van je docent staat bij de opdracht op Leho.",
    sender: 'Jonas Maes',
    date: '2026-11-16',
    time: '14:20',
    read: true,
  },
  {
    id: 'm-herinnering',
    kind: 'herinnering',
    title: 'Herinnering · Eindopdracht v1',
    preview: 'Nog 2 dagen tot de deadline van vrijdag 23:59.',
    body: 'Je hebt nog 2 dagen om Eindopdracht v1 in te dienen. De deadline is vrijdag 20 november om 23:59 op Leho.',
    sender: 'Planning',
    date: '2026-11-18',
    time: '08:00',
    read: true,
  },
]
