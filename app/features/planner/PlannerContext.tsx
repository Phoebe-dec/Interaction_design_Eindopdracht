import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react'
import {
  incomingRosterChanges,
  initialDeadlines,
  initialLessons,
  initialStudyBlocks,
  user,
} from '~/data/seed'
import type { Now } from '~/data/types'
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

/** Houdt de gedeelde state bij: lessen, studieblokken, deadlines en meldingen. */
export function PlannerProvider({ now, simulateRosterChange = true, children }: PlannerProviderProps) {
  const [state, dispatch] = useReducer(plannerReducer, {
    lessons: initialLessons,
    blocks: initialStudyBlocks,
    deadlines: initialDeadlines,
    unreadCount: user.unreadCount,
    rosterApplied: false,
    snackbar: null,
    alert: null,
  })

  // Simuleer een nieuwe melding met roosterwijzigingen
  useEffect(() => {
    if (!simulateRosterChange) return
    const timer = setTimeout(
      () => dispatch({ type: 'roster/apply', changes: incomingRosterChanges }),
      ROSTER_DELAY,
    )
    return () => clearTimeout(timer)
  }, [simulateRosterChange])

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

  const value = useMemo(() => ({ state, dispatch, now }), [state, now])
  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>
}

export function usePlanner() {
  const context = useContext(PlannerContext)
  if (!context) throw new Error('usePlanner moet binnen <PlannerProvider> gebruikt worden')
  return context
}
