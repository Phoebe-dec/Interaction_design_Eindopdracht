import type { Route } from './+types/profiel'
import { ProfilePage } from '~/features/profile/ProfilePage'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Profiel · Planning' }]
}

/** Profiel en instellingen (Figma 20) */
export default function ProfielRoute() {
  return <ProfilePage />
}
