import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { Route } from './+types/module'
import { Icon } from '~/components/ui/Icon'
import { Panel } from '~/components/ui/Panel'
import { findCourseDetail } from '~/data/courseDetails'
import { ModulePage } from '~/features/courses/ModulePage'
import { PageShell } from '~/features/shell/PageShell'

const findModule = (slug: string, week: string) => {
  const detail = findCourseDetail(slug)
  const module = detail?.modules.find((m) => String(m.week) === week)
  return detail && module ? { detail, module } : undefined
}

export function meta({ params }: Route.MetaArgs) {
  const found = findModule(params.slug, params.week)
  return [{ title: found ? `${found.module.title} · ${found.detail.course}` : 'Module · Planning' }]
}

/** Modulepagina: /courses/ux-design/modules/3 */
export default function ModuleRoute({ params }: Route.ComponentProps) {
  const found = findModule(params.slug, params.week)

  if (!found) {
    return (
      <PageShell>
        <Panel padding="lg" className="placeholder-page">
          <h1 className="placeholder-page__title">Deze module bestaat niet</h1>
          <Link viewTransition to={`/courses/${params.slug}?tab=modules`} className="button button--primary">
            <Icon icon={ArrowLeft} size="lg" />
            Terug naar de modules
          </Link>
        </Panel>
      </PageShell>
    )
  }

  return <ModulePage key={`${params.slug}/${params.week}`} detail={found.detail} module={found.module} />
}
