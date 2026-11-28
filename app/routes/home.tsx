import { useSearchParams } from 'react-router'
import type { Route } from './+types/home'
import { DEFAULT_NOW } from '~/data/seed'
import type { Now } from '~/data/types'
import { PlannerProvider } from '~/features/planner/PlannerContext'
import { Dashboard } from '~/features/dashboard/Dashboard'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Dashboard · Planning' },
    { name: 'description', content: 'Weekoverzicht met lessen, deadlines en studietijd.' },
  ]
}

/**
 * Leest het demo-tijdstip uit de URL, bv. /?nu=2026-11-19T11:45
 * (anders: donderdag 19 november 10:15, zoals in Figma).
 */
function parseNow(value: string | null): Now {
  const match = value?.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/)
  return match ? { date: match[1], time: match[2] } : DEFAULT_NOW
}

/** Dashboard (Figma-schermen 01 t.e.m. 17). */
export default function Home() {
  const [params] = useSearchParams()
  const now = parseNow(params.get('nu'))

  return (
    <PlannerProvider
      key={`${now.date}T${now.time}`}
      now={now}
      simulateRosterChange={params.get('melding') !== 'uit'}
    >
      <Dashboard />
    </PlannerProvider>
  )
}
