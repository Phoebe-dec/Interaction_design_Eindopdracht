import { ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import type { Route } from './+types/placeholder'
import { AppShell } from '~/components/layout/AppShell'
import { SideNav } from '~/components/layout/SideNav'
import { Panel } from '~/components/ui/Panel'
import { Icon } from '~/components/ui/Icon'
import { user } from '~/data/seed'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'In opbouw · Planning' }]
}

/** Tijdelijke pagina voor alles buiten het dashboard (Courses, Inbox, …). */
export default function Placeholder() {
  const { pathname } = useLocation()
  return (
    <AppShell nav={<SideNav unreadCount={user.unreadCount} />}>
      <Panel padding="lg" className="placeholder-page">
        <p className="placeholder-page__eyebrow">{pathname}</p>
        <h1 className="placeholder-page__title">Deze pagina is nog in opbouw</h1>
        <p className="placeholder-page__text">Het dashboard werkt al volledig. Deze pagina volgt later.</p>
        <Link to="/" className="button button--primary">
          <Icon icon={ArrowLeft} size="lg" />
          Terug naar het dashboard
        </Link>
      </Panel>
    </AppShell>
  )
}
