import type { Route } from './+types/home'
import { Dashboard } from '~/features/dashboard/Dashboard'
import { isPhoneUserAgent } from '~/lib/breakpoints'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Dashboard · Planning' },
    { name: 'description', content: 'Weekoverzicht met lessen, deadlines en studietijd.' },
  ]
}

/**
 * Op de server: is dit een gsm? Dan rendert de kalender meteen in de
 * dagweergave (anders zou je eerst de week zien en pas na het laden van de
 * JavaScript de dag). Tablets en desktops krijgen de weekweergave.
 */
export function loader({ request }: Route.LoaderArgs) {
  return { isPhone: isPhoneUserAgent(request.headers.get('user-agent')) }
}

/** Dashboard (Figma-schermen 01 t.e.m. 17). */
export default function Home({ loaderData }: Route.ComponentProps) {
  return <Dashboard initialView={loaderData.isPhone ? 'Dag' : 'Week'} />
}
