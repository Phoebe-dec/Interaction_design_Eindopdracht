import type { Route } from './+types/home'
import { Dashboard } from '~/features/dashboard/Dashboard'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Dashboard · Planning' },
    { name: 'description', content: 'Weekoverzicht met lessen, deadlines en studietijd.' },
  ]
}

/** Dashboard (Figma-schermen 01 t.e.m. 17). */
export default function Home() {
  return <Dashboard />
}
