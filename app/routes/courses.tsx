import type { Route } from './+types/courses'
import { CoursesPage } from '~/features/courses/CoursesPage'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Courses · Planning' }]
}

/** Mijn vakken (Figma 15) */
export default function CoursesRoute() {
  return <CoursesPage />
}
