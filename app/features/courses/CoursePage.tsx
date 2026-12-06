import { useEffect, useRef, useState } from 'react'
import { ClipboardList, FileText, FolderOpen, Layers, LayoutGrid, Link2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router'
import { Badge } from '~/components/ui/Badge'
import { IconCircle } from '~/components/ui/IconCircle'
import { ListRow } from '~/components/ui/ListRow'
import { PageHeader } from '~/components/ui/PageHeader'
import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import { StatusBadge } from '~/components/ui/StatusBadge'
import { Tabs } from '~/components/ui/Tabs'
import { COURSE_CREDITS } from '~/data/seed'
import type { CourseDetail } from '~/data/courseDetails'
import type { Deadline } from '~/data/types'
import { DeadlineItem } from '~/features/deadlines/DeadlineItem'
import { usePlanner } from '~/features/planner/PlannerContext'
import {
  courseDeadlines,
  currentLesson,
  deadlineCountdown,
  deadlineRemaining,
  deadlineStatus,
  moduleKey,
  upcomingLessons,
} from '~/features/planner/selectors'
import { PageShell } from '~/features/shell/PageShell'
import { sendPaperPlane } from '~/lib/paperPlane'
import { scopedViewTransition } from '~/lib/viewTransition'
import { AssignmentDetail } from './AssignmentDetail'
import { LessonRow } from './LessonRow'
import { SubmitAssignmentPanel } from './SubmitAssignmentPanel'
import { TeacherCard } from './TeacherCard'

type Tab = 'overzicht' | 'modules' | 'opdrachten' | 'bestanden'

const tabs: Array<{ value: Tab; label: string; icon: LucideIcon }> = [
  { value: 'overzicht', label: 'Overzicht', icon: LayoutGrid },
  { value: 'modules', label: 'Modules', icon: Layers },
  { value: 'opdrachten', label: 'Opdrachten', icon: ClipboardList },
  { value: 'bestanden', label: 'Bestanden', icon: FolderOpen },
]

const indexOfTab = (value: Tab) => tabs.findIndex((t) => t.value === value)

/** Vakpagina (Figma 16 Overzicht, 16b Opdrachten). Het tabblad staat in de URL (?tab=…). */
export function CoursePage({ detail }: { detail: CourseDetail }) {
  const { state, dispatch, now } = usePlanner()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const urlTab = (tabs.find((t) => t.value === params.get('tab'))?.value ?? 'overzicht') as Tab
  // Eigen state naast de URL: een navigatie van React Router loopt async, maar
  // de View Transition moet de wissel meteen (synchroon) zien gebeuren.
  const [tab, setTabState] = useState<Tab>(urlTab)
  useEffect(() => setTabState(urlTab), [urlTab])
  // ?opdracht=… (vanuit een deadline op het dashboard) opent meteen die opdracht
  const [selectedId, setSelectedId] = useState<string | null>(() => params.get('opdracht'))
  /** Opdracht waarvoor het indien-paneel open staat */
  const [submitting, setSubmitting] = useState<Deadline | null>(null)
  /** Opdracht die nu als papieren vliegtuigje wegvliegt */
  const [sendingId, setSendingId] = useState<string | null>(null)

  const courseLessons = state.lessons.filter((l) => l.course === detail.course)
  const current = currentLesson(courseLessons, now)
  const lessons = upcomingLessons(state.lessons, detail.course, now)
  const teacher = courseLessons[0]?.teacher
  const { open, submitted } = courseDeadlines(state.deadlines, detail.course, now)
  const selected = [...open, ...submitted].find((d) => d.id === selectedId) ?? open[0] ?? submitted[0]
  const dueTomorrow = open.filter((d) => deadlineStatus(d, now) === 'urgent').length

  /** De kaarten van de opdrachten per id (om te scrollen en voor het vliegtuigje) */
  const cardRefs = useRef(new Map<string, HTMLLIElement>())

  // Vanuit een deadline geopend: de gekozen opdracht in beeld scrollen
  const linkedId = params.get('opdracht')
  useEffect(() => {
    if (!linkedId) return
    cardRefs.current.get(linkedId)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [linkedId])

  /** Ander tabblad: de inhoud schuift zacht opzij (styles/layout/page-transition.css) */
  const setTab = (value: Tab) => {
    if (value === tab) return
    const direction = indexOfTab(value) > indexOfTab(tab) ? 'next' : 'previous'
    scopedViewTransition('tabTransition', direction, () => setTabState(value))
    // preventScrollReset: de pagina scrolt met de body mee, niet terug naar boven springen
    setParams(value === 'overzicht' ? {} : { tab: value }, { replace: true, preventScrollReset: true })
  }
  const openAssignment = (deadline: Deadline) => {
    setSelectedId(deadline.id)
    setTab('opdrachten')
  }
  // Het studieblok-formulier staat op het dashboard
  const planFor = (deadline: Deadline) => navigate('/', { viewTransition: true, state: { planDeadlineId: deadline.id } })

  const deadlineItem = (deadline: Deadline, withSelection: boolean) => (
    <DeadlineItem
      key={deadline.id}
      ref={(card) => {
        if (card) cardRefs.current.set(deadline.id, card)
        return () => {
          cardRefs.current.delete(deadline.id)
        }
      }}
      deadline={deadline}
      status={deadlineStatus(deadline, now)}
      countdown={deadlineCountdown(deadline, now)}
      detailed={withSelection}
      selected={withSelection && deadline.id === selected?.id}
      sending={deadline.id === sendingId}
      onOpen={() => openAssignment(deadline)}
      onPlan={() => planFor(deadline)}
    />
  )

  return (
    <PageShell>
      <div className="page page--body-scroll">
        <PageHeader
          back={{ to: '/courses', label: 'Terug naar mijn vakken', breadcrumb: ['Dashboard', 'Vakken', detail.course] }}
          subtitle={`Bachelor Multimedia · ${detail.semester} · ${COURSE_CREDITS} studiepunten`}
          title={detail.course}
          badge={current ? <Badge>Nu bezig</Badge> : undefined}
        >
          <Tabs label="Onderdelen van het vak" tabs={tabs} value={tab} onChange={setTab} />
        </PageHeader>

        {/* Inhoud van het tabblad: schuift opzij bij een wissel (.tab-content) */}
        <div className="tab-content">
          {tab === 'overzicht' && (
            <div className="page__row">
              <div className="course-page__main">
                <Panel padding="lg" className="page-card">
                  <PanelHeader title="Over dit vak" />
                  <p className="course-page__text">{detail.description}</p>
                  <ul className="course-page__goals">
                    {detail.goals.map((goal) => (
                      <li key={goal}>{goal}</li>
                    ))}
                  </ul>
                </Panel>

                <Panel padding="lg" className="page-card">
                  <PanelHeader title="Volgende lessen" />
                  {lessons.length === 0 ? (
                    <p className="course-page__empty">Geen lessen meer gepland.</p>
                  ) : (
                    <ul className="list">
                      {lessons.map((lesson) => (
                        <LessonRow
                          key={lesson.id}
                          lesson={lesson}
                          title={detail.lessonType}
                          isNow={lesson.id === current?.id}
                        />
                      ))}
                    </ul>
                  )}
                </Panel>
              </div>

              <div className="course-page__side">
                <Panel padding="lg" className="page-card">
                  <PanelHeader title="Opdrachten" />
                  {open.length === 0 ? (
                    <p className="course-page__empty">Geen open opdrachten.</p>
                  ) : (
                    <ul className="course-page__deadlines">{open.map((d) => deadlineItem(d, false))}</ul>
                  )}
                </Panel>
                {teacher && <TeacherCard name={teacher} officeHours={detail.officeHours} />}
              </div>
            </div>
          )}

          {tab === 'opdrachten' && (
            <div className="page__row">
              <Panel padding="lg" className="page-card">
                <PanelHeader
                  title="Opdrachten"
                  action={
                    dueTomorrow > 0 ? (
                      <StatusBadge label={`${dueTomorrow} deadline${dueTomorrow > 1 ? 's' : ''} binnenkort`} />
                    ) : undefined
                  }
                />
                {open.length > 0 && (
                  <>
                    <p className="course-page__section">Nog te doen</p>
                    <ul className="course-page__deadlines">{open.map((d) => deadlineItem(d, true))}</ul>
                  </>
                )}
                {submitted.length > 0 && (
                  <>
                    <p className="course-page__section">Ingediend</p>
                    <ul className="course-page__deadlines">{submitted.map((d) => deadlineItem(d, true))}</ul>
                  </>
                )}
                {open.length + submitted.length === 0 && (
                  <p className="course-page__empty">Nog geen opdrachten voor dit vak.</p>
                )}
              </Panel>

              {selected && (
                <div className="course-page__side">
                  <AssignmentDetail
                    deadline={selected}
                    status={deadlineStatus(selected, now)}
                    remaining={deadlineRemaining(selected, now)}
                    onSubmit={() => setSubmitting(selected)}
                    onPlan={() => planFor(selected)}
                  />
                </div>
              )}
            </div>
          )}

          {tab === 'modules' && (
            <Panel padding="lg" className="page-card">
              <PanelHeader title="Modules" />
              <ul className="list">
                {detail.modules.map((module) => {
                  const done = state.doneModules.includes(moduleKey(detail.slug, module.week))
                  return (
                    <ListRow
                      key={module.week}
                      to={`/courses/${detail.slug}/modules/${module.week}`}
                      leading={<span className="list-row__label">Week {module.week}</span>}
                      title={module.title}
                      meta="Theorie + labo"
                      trailing={
                        <StatusBadge label={done ? 'Gedaan' : 'Nog te doen'} tone={done ? 'success' : 'neutral'} />
                      }
                    />
                  )
                })}
              </ul>
            </Panel>
          )}

          {tab === 'bestanden' && (
            <Panel padding="lg" className="page-card">
              <PanelHeader title="Bestanden" />
              <ul className="list">
                {detail.files.map((file) => (
                  <ListRow
                    key={file.name}
                    leading={<IconCircle icon={file.type === 'Link' ? Link2 : FileText} />}
                    title={file.name}
                    meta={file.type === 'Link' ? 'Externe link' : `${file.type} · ${file.size}`}
                  />
                ))}
              </ul>
            </Panel>
          )}
        </div>
      </div>

      {submitting && (
        <SubmitAssignmentPanel
          deadline={submitting}
          onClose={() => setSubmitting(null)}
          onSubmit={(file, link) => {
            const { id } = submitting
            const card = cardRefs.current.get(id) ?? null
            setSubmitting(null)
            setSendingId(id)
            // De kaart vouwt zich op tot een vliegtuigje; daarna wordt ze echt ingediend
            sendPaperPlane(card, {
              onFolded: () => {
                dispatch({ type: 'deadline/submit', id, date: now.date, file, link })
                setSendingId(null)
              },
            })
          }}
        />
      )}
    </PageShell>
  )
}
