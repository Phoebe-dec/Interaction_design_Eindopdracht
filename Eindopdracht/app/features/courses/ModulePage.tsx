import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { BookOpenPage, FlaskBubbles } from '~/components/ui/animatedIcons'
import { Link } from 'react-router'
import { Button } from '~/components/ui/Button'
import { Icon } from '~/components/ui/Icon'
import { PageHeader } from '~/components/ui/PageHeader'
import { StatusBadge } from '~/components/ui/StatusBadge'
import type { CourseDetail, CourseModule } from '~/data/courseDetails'
import { moduleContent, type ModuleContent } from '~/data/moduleContent'
import { downloadText, fileSlug } from '~/lib/download'
import { usePlanner } from '~/features/planner/PlannerContext'
import { moduleKey } from '~/features/planner/selectors'
import { PageShell } from '~/features/shell/PageShell'
import { ModuleSection } from './ModuleSection'

type ModulePageProps = {
  detail: CourseDetail
  module: CourseModule
}

/** Tekst van het theorie-document */
function theoryDocument(detail: CourseDetail, module: CourseModule, content: ModuleContent) {
  return [
    `${detail.course} – Week ${module.week}: ${module.title}`,
    'THEORIE',
    '',
    content.theory.text,
    '',
    'Onderwerpen:',
    ...content.theory.topics.map((topic) => `- ${topic}`),
    '',
    `${detail.semester} · ${detail.officeHours}`,
  ].join('\n')
}

/** Tekst van het labo-document (de opdracht) */
function labDocument(detail: CourseDetail, module: CourseModule, content: ModuleContent) {
  return [
    `${detail.course} – Week ${module.week}: ${module.title}`,
    'LABO-OPDRACHT',
    '',
    content.lab.text,
    '',
    'Opdracht:',
    ...content.lab.steps.map((step, i) => `${i + 1}. ${step}`),
    '',
    `Resultaat: ${content.lab.result}`,
    '',
    'Dien je resultaat in via Leho voor het begin van de volgende les.',
  ].join('\n')
}

/** Modulepagina: theorie + labo van één week, met documenten en "gedaan"-knop. */
export function ModulePage({ detail, module }: ModulePageProps) {
  const { state, dispatch } = usePlanner()
  const key = moduleKey(detail.slug, module.week)
  const done = state.doneModules.includes(key)
  const content = moduleContent(detail.slug, module.week, module.title)

  const index = detail.modules.findIndex((m) => m.week === module.week)
  const previous = detail.modules[index - 1]
  const next = detail.modules[index + 1]
  const moduleUrl = (m: CourseModule) => `/courses/${detail.slug}/modules/${m.week}`

  const theoryName = `Theorie week ${module.week} – ${module.title}`
  const labName = `Labo week ${module.week} – ${module.title}`
  const download = (name: string, text: string) => downloadText(`${fileSlug(`${detail.course} ${name}`)}.txt`, text)

  return (
    <PageShell>
      <div className="page page--body-scroll">
        <PageHeader
          back={{
            to: `/courses/${detail.slug}?tab=modules`,
            label: `Terug naar de modules van ${detail.course}`,
            breadcrumb: ['Vakken', detail.course, 'Modules', `Week ${module.week}`],
          }}
          subtitle={`${detail.course} · Week ${module.week}`}
          title={module.title}
          badge={<StatusBadge label={done ? 'Gedaan' : 'Nog te doen'} tone={done ? 'success' : 'neutral'} />}
          actions={
            <Button
              variant={done ? 'secondary' : 'primary'}
              icon={Check}
              aria-pressed={done}
              onClick={() => dispatch({ type: 'module/toggle', key })}
            >
              {done ? 'Markeer als niet gedaan' : 'Markeer als gedaan'}
            </Button>
          }
        />

        <div className="page__row">
          <ModuleSection
            icon={BookOpenPage}
            title="Theorie"
            text={content.theory.text}
            listTitle="Onderwerpen"
            items={content.theory.topics}
            documentName={theoryName}
            onDownload={() => download(theoryName, theoryDocument(detail, module, content))}
          />
          <ModuleSection
            icon={FlaskBubbles}
            title="Labo"
            text={content.lab.text}
            listTitle="Opdracht"
            items={content.lab.steps}
            numbered
            result={content.lab.result}
            documentName={labName}
            onDownload={() => download(labName, labDocument(detail, module, content))}
          />
        </div>

        <nav className="module-page__pager" aria-label="Andere modules">
          {previous ? (
            <Link viewTransition to={moduleUrl(previous)} className="button button--secondary">
              <Icon icon={ChevronLeft} size="lg" />
              Week {previous.week}: {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link viewTransition to={moduleUrl(next)} className="button button--secondary">
              Week {next.week}: {next.title}
              <Icon icon={ChevronRight} size="lg" />
            </Link>
          )}
        </nav>
      </div>
    </PageShell>
  )
}
