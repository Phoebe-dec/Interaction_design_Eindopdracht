import { scopedViewTransition } from './viewTransition'

/**
 * Soort overgang in de kalender:
 *  - view: Dag / Week / Maand wisselen (zacht in elkaar overvloeien)
 *  - next / previous: volgende / vorige periode (raster schuift opzij)
 *  - today: terug naar vandaag (overvloeien)
 */
export type CalendarTransition = 'view' | 'next' | 'previous' | 'today'

/**
 * Voert `update` uit binnen een View Transition, zodat enkel het
 * kalenderraster animeert (zie styles/features/calendar-transition.css).
 * Zonder ondersteuning of bij prefers-reduced-motion: gewoon meteen.
 */
export function calendarTransition(kind: CalendarTransition, update: () => void) {
  scopedViewTransition('calendarTransition', kind, update)
}
