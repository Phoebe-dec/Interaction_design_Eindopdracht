import type { ISODate } from '~/lib/date'

/** Status van een les na roosterwijzigingen. */
export type LessonStatus = 'normaal' | 'gewijzigd' | 'online' | 'vervalt'

export type Lesson = {
  id: string
  course: string
  date: ISODate
  start: string
  end: string
  room: string
  campus: string
  teacher: string
  status: LessonStatus
  /** Oud lokaal bij een lokaalwijziging */
  previousRoom?: string
}

export type StudyBlock = {
  id: string
  title: string
  /** Vak of opdracht waaraan je werkt (label uit de keuzelijst) */
  linkedTo: string
  date: ISODate
  start: string
  end: string
  location: string
  done: boolean
}

export type Deadline = {
  id: string
  title: string
  course: string
  date: ISODate
  time: string
  platform: string
  /** Datum van indienen (leeg = nog niet ingediend) */
  submittedOn?: ISODate
}

/** Figma "Deadline/Item": Te laat, Dringend (< 48 u), Te doen, Ingediend. */
export type DeadlineStatus = 'late' | 'urgent' | 'todo' | 'submitted'

/** Een roosterwijziging die als melding binnenkomt. */
export type RosterChange = {
  lessonId: string
  status: Exclude<LessonStatus, 'normaal'>
  room?: string
}

/** Filters onderaan de kalender. */
export type CalendarFilters = {
  lessen: boolean
  deadlines: boolean
  planning: boolean
}

export type CalendarView = 'Dag' | 'Week' | 'Maand'

/** Huidig moment (in de demo instelbaar via ?nu=2026-11-19T11:45) */
export type Now = {
  date: ISODate
  time: string
}
