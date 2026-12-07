import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import {
  incomingRosterChanges,
  initialDeadlines,
  initialLessons,
  initialMessages,
  initialSettings,
  initialStudyBlocks,
} from '~/data/seed'
import { courseDetails } from '~/data/courseDetails'
import type { Now } from '~/data/types'
import { moduleKey } from './selectors'
import { plannerReducer, type PlannerAction, type PlannerState } from './plannerReducer'

/** Na hoeveel ms de roostermelding binnenkomt (scherm 01e) */
const ROSTER_DELAY = 5000
/** Meldingen verdwijnen na 8 seconden (zie Figma: Toast + Alert/Melding) */
const AUTO_HIDE = 8000

type PlannerContextValue = {
  state: PlannerState
  dispatch: (action: PlannerAction) => void
  now: Now
}

const PlannerContext = createContext<PlannerContextValue | null>(null)

type PlannerProviderProps = {
  now: Now
  /** Zet op false om de roostermelding niet te simuleren */
  simulateRosterChange?: boolean
  children: ReactNode
}

/**
 * Houdt de gedeelde state bij: lessen, studieblokken, deadlines, inbox,
 * instellingen en meldingen. Staat rond alle pagina's (routes/app-layout.tsx),
 * zodat alles bewaard blijft als je van pagina wisselt.
 */
export function PlannerProvider({ now, simulateRosterChange = true, children }: PlannerProviderProps) {
  const [state, dispatch] = useReducer(plannerReducer, {
    lessons: initialLessons,
    blocks: initialStudyBlocks,
    deadlines: initialDeadlines,
    dismissedDeadlineIds: [],
    doneModules: courseDetails.flatMap((detail) =>
      detail.modules.filter((m) => m.done).map((m) => moduleKey(detail.slug, m.week)),
    ),
    messages: initialMessages,
    settings: initialSettings,
    rosterApplied: false,
    snackbar: null,
    alert: null,
  })

  // Simuleer een nieuwe melding met roosterwijzigingen
  useEffect(() => {
    if (!simulateRosterChange) return
    const timer = setTimeout(
      () => dispatch({ type: 'roster/apply', changes: incomingRosterChanges, now }),
      ROSTER_DELAY,
    )
    return () => clearTimeout(timer)
  }, [simulateRosterChange, now])

  // Snackbar en alert verdwijnen vanzelf
  useEffect(() => {
    if (!state.snackbar) return
    const timer = setTimeout(() => dispatch({ type: 'snackbar/dismiss' }), AUTO_HIDE)
    return () => clearTimeout(timer)
  }, [state.snackbar])

  useEffect(() => {
    if (!state.alert) return
    const timer = setTimeout(() => dispatch({ type: 'alert/dismiss' }), AUTO_HIDE)
    return () => clearTimeout(timer)
  }, [state.alert])

  // Darkmode: standaard (null) volgt de app het besturingssysteem via
  // @media (prefers-color-scheme) + light-dark() in tokens.css. Zet je de schakelaar in
  // Profiel, dan wint die keuze via <html data-theme="…">.
  useEffect(() => {
    const root = document.documentElement
    if (state.settings.darkMode === null) delete root.dataset.theme
    else root.dataset.theme = state.settings.darkMode ? 'dark' : 'light'
  }, [state.settings.darkMode])

  // Verandert je systeem van thema, dan vervalt je eigen keuze: de app en de
  // schakelaar in Profiel volgen het systeem opnieuw.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystem = () => dispatch({ type: 'settings/update', settings: { darkMode: null } })
    media.addEventListener('change', followSystem)
    return () => media.removeEventListener('change', followSystem)
  }, [])

  const value = useMemo(() => ({ state, dispatch, now }), [state, now])
  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
}

export function usePlanner() {
  const context = useContext(PlannerContext)
  if (!context) throw new Error('usePlanner moet binnen <PlannerProvider> gebruikt worden')
  return context
}
