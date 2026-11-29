import { flushSync } from 'react-dom'

/**
 * Soort overgang in de kalender:
 *  - view: Dag / Week / Maand wisselen (zacht in elkaar overvloeien)
 *  - next / previous: volgende / vorige periode (raster schuift opzij)
 *  - today: terug naar vandaag (overvloeien)
 */
export type CalendarTransition = 'view' | 'next' | 'previous' | 'today'

let current = 0

/**
 * Voert `update` uit binnen een View Transition, zodat enkel het
 * kalenderraster animeert (zie styles/features/calendar-transition.css).
 * Zonder ondersteuning of bij prefers-reduced-motion: gewoon meteen.
 */
export function calendarTransition(kind: CalendarTransition, update: () => void) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) {
    update()
    return
  }

  const root = document.documentElement
  const token = ++current
  root.dataset.calendarTransition = kind

  const transition = document.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => {
    // Enkel opruimen als er intussen geen nieuwe overgang gestart is
    if (token === current) delete root.dataset.calendarTransition
  })
}
