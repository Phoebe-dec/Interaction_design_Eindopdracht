import type { Route } from './+types/studietijd'
import { StudyTimePage } from '~/features/study-time/StudyTimePage'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Studietijd · Planning' }]
}

/** Studietijd per week (Figma 18) */
export default function StudietijdRoute() {
  return <StudyTimePage />
}
