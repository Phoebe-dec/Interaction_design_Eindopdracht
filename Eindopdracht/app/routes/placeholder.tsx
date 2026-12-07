import { ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import type { Route } from './+types/placeholder'
import { Panel } from '~/components/ui/Panel'
import { Icon } from '~/components/ui/Icon'
import { PageShell } from '~/features/shell/PageShell'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'In opbouw · Planning' }]
}

/** Tijdelijke pagina voor alles wat nog niet af is (Deadlines, vakpagina, …). */
export default function Placeholder() {
  const { pathname } = useLocation()
  return (
    <PageShell>
      <Panel padding="lg" className="placeholder-page">
        <p className="placeholder-page__eyebrow">{pathname}</p>
        <h1 className="placeholder-page__title">Deze pagina is nog in opbouw</h1>
        <p className="placeholder-page__text">Het dashboard werkt al volledig. Deze pagina volgt later.</p>
        <Link viewTransition to="/" className="button button--primary">
          <Icon icon={ArrowLeft} size="lg" />
          Terug naar het dashboard
        </Link>
      </Panel>
    </PageShell>
  )
}
