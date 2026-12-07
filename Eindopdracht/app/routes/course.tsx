import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { Route } from './+types/course'
import { Icon } from '~/components/ui/Icon'
import { Panel } from '~/components/ui/Panel'
import { findCourseDetail } from '~/data/courseDetails'
import { CoursePage } from '~/features/courses/CoursePage'
import { PageShell } from '~/features/shell/PageShell'

export function meta({ params }: Route.MetaArgs) {
  const detail = findCourseDetail(params.slug)
  return [{ title: `${detail?.course ?? 'Vak'} · Planning` }]
}

/** Vakpagina (Figma 16, 16b): /courses/ux-design */
export default function CourseRoute({ params }: Route.ComponentProps) {
  const detail = findCourseDetail(params.slug)

  if (!detail) {
    return (
      <PageShell>
        <Panel padding="lg" className="placeholder-page">
          <h1 className="placeholder-page__title">Dit vak bestaat niet</h1>
          <Link viewTransition to="/courses" className="button button--primary">
            <Icon icon={ArrowLeft} size="lg" />
            Terug naar mijn vakken
          </Link>
        </Panel>
      </PageShell>
    )
  }

  // key: andere vakpagina = verse state (geselecteerde opdracht)
  return <CoursePage key={detail.slug} detail={detail} />
}
