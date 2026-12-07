import { useState } from 'react'
import { Outlet, useSearchParams } from 'react-router'
import { DEFAULT_NOW } from '~/data/seed'
import type { Now } from '~/data/types'
import { PlannerProvider } from '~/features/planner/PlannerContext'

/**
 * Leest het demo-tijdstip uit de URL, bv. /?nu=2026-11-19T11:45
 * (anders: donderdag 19 november 10:15, zoals in Figma).
 */
function parseNow(value: string | null): Now {
  const match = value?.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/)
  return match ? { date: match[1], time: match[2] } : DEFAULT_NOW
}

/**
 * Rond alle pagina's: één PlannerProvider, zodat studieblokken, deadlines,
 * inbox en instellingen bewaard blijven tussen pagina's.
 * ?nu=… en ?melding=uit worden enkel bij het laden gelezen.
 */
export default function AppLayout() {
  const [params] = useSearchParams()
  const [now] = useState(() => parseNow(params.get('nu')))
  const [simulate] = useState(() => params.get('melding') !== 'uit')

  return (
    <PlannerProvider now={now} simulateRosterChange={simulate}>
      <Outlet />
    </PlannerProvider>
  )
}
