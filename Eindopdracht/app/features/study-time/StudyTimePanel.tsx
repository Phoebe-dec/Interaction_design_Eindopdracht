import { ArrowRight } from 'lucide-react'
import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import { LegendItem } from '~/components/ui/LegendItem'
import { TextLink } from '~/components/ui/TextLink'
import { formatHours } from '~/lib/time'
import type { Now, StudyBlock } from '~/data/types'
import { studyWeek } from '~/features/planner/selectors'
import { StudyBar } from './StudyBar'

type StudyTimePanelProps = {
  blocks: StudyBlock[]
  now: Now
}

/** Paneel "Studietijd deze week". Alles wordt uit de studieblokken berekend. */
export function StudyTimePanel({ blocks, now }: StudyTimePanelProps) {
  const { days, studied, planned } = studyWeek(blocks, now)

  return (
    <Panel className="study-time-panel clickable-card">
      <PanelHeader title="Studietijd deze week" />

      <p className="study-time-panel__total" aria-live="polite">
        <span className="study-time-panel__hours">{formatHours(studied)} u</span>
        <span className="study-time-panel__planned">van {formatHours(planned)} u gepland</span>
      </p>

      <ul className="study-time-panel__chart" aria-label="Studietijd per dag">
        {days.map((day) => (
          <StudyBar key={day.date} {...day} />
        ))}
      </ul>

      <div className="study-time-panel__legend">
        <LegendItem label="Gepland" color="primary-subtle" />
        <LegendItem label="Gestudeerd" color="primary" />
      </div>

      <TextLink to="/studietijd" iconEnd={ArrowRight} className="stretched-link">
        Bekijk studietijd
      </TextLink>
    </Panel>
  )
}
