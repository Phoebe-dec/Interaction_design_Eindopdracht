import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import { TextLink } from '~/components/ui/TextLink'
import type { Deadline, Now } from '~/data/types'
import { deadlineCountdown, deadlineStatus, panelDeadlines } from '~/features/planner/selectors'
import { DeadlineItem } from './DeadlineItem'

type DeadlinesPanelProps = {
  deadlines: Deadline[]
  now: Now
  onOpen: (deadline: Deadline, element: HTMLElement) => void
  onPlan: (deadline: Deadline) => void
}

/** Paneel "Indienen" in de rechterkolom. Ingediende deadlines komen achteraan. */
export function DeadlinesPanel({ deadlines, now, onOpen, onPlan }: DeadlinesPanelProps) {
  return (
    <Panel className="deadlines-panel">
      <PanelHeader title="Indienen" action={<TextLink to="/deadlines">Alle deadlines</TextLink>} />
      <ul className="deadlines-panel__list">
        {panelDeadlines(deadlines, now).map((deadline) => (
          <DeadlineItem
            key={deadline.id}
            deadline={deadline}
            status={deadlineStatus(deadline, now)}
            countdown={deadlineCountdown(deadline, now)}
            onOpen={(el) => onOpen(deadline, el)}
            onPlan={() => onPlan(deadline)}
          />
        ))}
      </ul>
    </Panel>
  )
}
