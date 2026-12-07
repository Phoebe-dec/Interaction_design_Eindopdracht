import type { Route } from './+types/scores'
import { ScoresPage } from '~/features/profile/ScoresPage'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Mijn contract & voorlopige scores · Planning' }]
}

/** Mijn contract & voorlopige scores (Figma 20b) */
export default function ScoresRoute() {
  return <ScoresPage />
}
