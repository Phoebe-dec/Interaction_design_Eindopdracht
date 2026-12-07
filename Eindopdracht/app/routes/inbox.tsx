import type { Route } from './+types/inbox'
import { InboxPage } from '~/features/inbox/InboxPage'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Inbox · Planning' }]
}

/** Meldingen (Figma 19) */
export default function InboxRoute() {
  return <InboxPage />
}
