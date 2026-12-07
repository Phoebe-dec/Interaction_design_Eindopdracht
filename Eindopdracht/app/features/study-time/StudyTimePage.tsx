import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { IconButton } from '~/components/ui/IconButton'
import { LegendItem } from '~/components/ui/LegendItem'
import { PageHeader } from '~/components/ui/PageHeader'
import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import { ProgressBar } from '~/components/ui/ProgressBar'
import { StatCard } from '~/components/ui/StatCard'
import { courses } from '~/data/seed'
import { addDays, dayOfMonth, monthLong, weekNumber } from '~/lib/date'
import { formatHours } from '~/lib/time'
import { usePlanner } from '~/features/planner/PlannerContext'
import { blockStatus, studyWeekDetail } from '~/features/planner/selectors'
import { PageShell } from '~/features/shell/PageShell'
import { CourseProgress } from './CourseProgress'
import { StudyBar } from './StudyBar'
import { StudyBlockRow } from './StudyBlockRow'

/** "16 – 22 november" of "30 november – 6 december" */
function weekRange(from: string, to: string) {
  return monthLong(from) === monthLong(to)
    ? `${dayOfMonth(from)} – ${dayOfMonth(to)} ${monthLong(to)}`
    : `${dayOfMonth(from)} ${monthLong(from)} – ${dayOfMonth(to)} ${monthLong(to)}`
}

/** Studietijd per week (Figma 18): kerncijfers, per dag, per vak en alle studieblokken. */
export function StudyTimePage() {
  const { state, now } = usePlanner()
  const [cursor, setCursor] = useState(now.date)
  const week = studyWeekDetail(state.blocks, cursor, courses)
  const isThisWeek = now.date >= week.monday && now.date <= week.sunday

  return (
    <PageShell>
      <div className="page page--body-scroll">
        <PageHeader
          subtitle="Hoeveel heb je gestudeerd ten opzichte van je planning?"
          title="Studietijd"
          actions={
            <>
              <IconButton icon={ChevronLeft} label="Vorige week" onClick={() => setCursor(addDays(cursor, -7))} />
              <IconButton icon={ChevronRight} label="Volgende week" onClick={() => setCursor(addDays(cursor, 7))} />
              <span className="study-time-page__range" aria-live="polite">
                Week {weekNumber(week.monday)} · {weekRange(week.monday, week.sunday)}
              </span>
            </>
          }
        />

        <div className="page__row page__row--stretch">
          <StatCard
            label={isThisWeek ? 'Gestudeerd deze week' : 'Gestudeerd die week'}
            value={`${formatHours(week.studied)} u`}
            suffix={`van ${formatHours(week.planned)} u gepland`}
          >
            <ProgressBar value={week.studied} max={week.planned} label="Gestudeerd ten opzichte van gepland" />
          </StatCard>
          <StatCard
            label="Afgevinkte studieblokken"
            value={String(week.doneCount)}
            suffix={`van ${week.blocks.length} ${week.blocks.length === 1 ? 'blok' : 'blokken'}`}
          >
            <ProgressBar value={week.doneCount} max={week.blocks.length} label="Afgevinkte studieblokken" />
          </StatCard>
          <StatCard label="Gemiddeld per studiedag" value={`${formatHours(week.averagePerDay)} u`} suffix="ma – vr" />
        </div>

        <div className="page__row">
          <Panel padding="lg" className="page-card">
            <PanelHeader
              title="Per dag"
              action={
                <div className="study-time-page__legend">
                  <LegendItem label="Gepland" color="primary-subtle" />
                  <LegendItem label="Gestudeerd" color="primary" />
                </div>
              }
            />
            <ul className="study-chart" aria-label="Studietijd per dag">
              {week.days.map((day) => (
                <StudyBar key={day.date} {...day} isToday={day.date === now.date} size="lg" />
              ))}
            </ul>
          </Panel>

          <Panel padding="lg" className="page-card">
            <PanelHeader title="Per vak" />
            {week.courses.length === 0 ? (
              <p className="study-time-page__empty">Geen studieblokken gepland.</p>
            ) : (
              <ul className="study-time-page__courses">
                {week.courses.map((entry) => (
                  <CourseProgress key={entry.course} {...entry} />
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <Panel padding="lg" className="page-card">
          <PanelHeader title={isThisWeek ? 'Studieblokken deze week' : 'Studieblokken die week'} />
          {week.blocks.length === 0 ? (
            <p className="study-time-page__empty">Geen studieblokken gepland.</p>
          ) : (
            <ul className="list">
              {week.blocks.map((block) => (
                <StudyBlockRow key={block.id} block={block} status={blockStatus(block, now)} />
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </PageShell>
  )
}
