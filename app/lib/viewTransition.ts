import { flushSync } from 'react-dom'

const tokens: Record<string, number> = {}

/**
 * Voert `update` uit binnen een View Transition die maar één stuk van de
 * pagina laat bewegen (kalenderraster, inhoud onder de tabbladen …).
 *
 * Tijdens de overgang staat `<html data-{scope}="{kind}">`, bv.
 * data-calendar-transition="next". De CSS kiest daarmee wat er beweegt en
 * hoe (zie styles/layout/page-transition.css).
 *
 * Zonder ondersteuning of bij prefers-reduced-motion: gewoon meteen.
 *
 * @param scope dataset-naam in camelCase, bv. 'calendarTransition'
 * @param kind  soort overgang, bv. 'next' of 'previous'
 */
export function scopedViewTransition(scope: string, kind: string, update: () => void) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || reduceMotion) {
    update()
    return
  }

  const root = document.documentElement
  const token = (tokens[scope] = (tokens[scope] ?? 0) + 1)
  root.dataset[scope] = kind

  const transition = document.startViewTransition(() => flushSync(update))
  transition.finished.finally(() => {
    // Enkel opruimen als er intussen geen nieuwe overgang gestart is
    if (tokens[scope] === token) delete root.dataset[scope]
  })
}
