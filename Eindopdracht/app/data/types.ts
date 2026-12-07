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
  /** Uitleg van de opdracht (vakpagina) */
  description?: string
  /** Wat je indient, bv. "PDF + Figma-link" */
  deliverable?: string
  /** "groepswerk" of "individueel" */
  workType?: string
  /** Voorlopige score na indienen, bv. "16/20" */
  score?: string
  /** Toegelaten bestandstypes bij indienen, bv. ["pdf"] (uit "deliverable") */
  fileTypes?: string[]
  /** Naast het bestand ook een link, bv. "Figma-link" */
  linkLabel?: string
  /** Wat je ingediend hebt */
  submittedFile?: string
  submittedLink?: string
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

/** Soort melding in de inbox (bepaalt icoon en label). Figma: "Inbox/Melding". */
export type InboxKind = 'lokaal' | 'vervalt' | 'opdracht' | 'feedback' | 'herinnering'

export type InboxMessage = {
  id: string
  kind: InboxKind
  title: string
  /** Korte zin in de lijst */
  preview: string
  /** Volledige tekst in het detail */
  body: string
  sender: string
  date: ISODate
  time: string
  read: boolean
  /** Les waarover de melding gaat (toont tijd + lokaal en "Bekijk in de kalender") */
  lessonId?: string
}

/** Instellingen op de profielpagina. Figma: "20 Profiel" → "Instellingen". */
export type Settings = {
  /** Studietijd-doel per week in uren */
  weeklyGoal: number
  /** null = volg het besturingssysteem */
  darkMode: boolean | null
  rosterAlerts: boolean
  deadlineReminders: boolean
  suggestBlocks: boolean
  /** Profielfoto (pad of object-URL na "Foto wijzigen") */
  avatar: string
}
