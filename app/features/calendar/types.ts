import type { ISODate } from '~/lib/date'

/**
 * Hoe een blok in de kalender eruitziet (Figma: "Kalender/Blok").
 * les / online / gewijzigd / vervalt / nu = lessen
 * studieblok / gedaan = eigen planning
 * concept = nieuw studieblok dat je aan het plannen bent
 */
export type EventVariant =
  | 'les'
  | 'online'
  | 'gewijzigd'
  | 'vervalt'
  | 'nu'
  | 'studieblok'
  | 'gedaan'
  | 'concept'

/** Eén blok in het urenraster (les, studieblok of concept). */
export type GridItem = {
  id: string
  kind: 'lesson' | 'block' | 'draft'
  date: ISODate
  start: string
  end: string
  title: string
  location?: string
  variant: EventVariant
}

/** Kolom in het urenraster */
export type GridDay = {
  date: ISODate
  isToday: boolean
  /** Brede kolom (weekdag of weekenddag met items); anders smal */
  wide: boolean
}

/** Deadline-chip boven een dagkolom */
export type GridDeadline = {
  id: string
  date: ISODate
  label: string
}

/** Item in een dag van de maandweergave (Figma: "Maand/Item") */
export type MonthItem = {
  id: string
  kind: 'deadline' | 'lesson' | 'block'
  label: string
  cancelled?: boolean
}
