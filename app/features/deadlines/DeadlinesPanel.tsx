import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import type { Deadline, Now } from '~/data/types'
import {
  canDismissDeadline,
  deadlineCountdown,
  deadlineStatus,
  panelDeadlines,
} from '~/features/planner/selectors'
import { DeadlineItem } from './DeadlineItem'

type DeadlinesPanelProps = {
  deadlines: Deadline[]
  /** Weggeklikte deadlines (worden niet getoond) */
  dismissedIds?: string[]
  now: Now
  onOpen: (deadline: Deadline, element: HTMLElement) => void
  onPlan: (deadline: Deadline) => void
  /** Wegklikken van een te late of ingediende deadline */
  onDismiss?: (deadline: Deadline) => void
}

/** Paneel "Indienen" in de rechterkolom. Ingediende deadlines komen achteraan. */
export function DeadlinesPanel({ deadlines, dismissedIds, now, onOpen, onPlan, onDismiss }: DeadlinesPanelProps) {
  const visible = panelDeadlines(deadlines, now, dismissedIds)

  return (
    <Panel className="deadlines-panel">
      <PanelHeader title="Indienen" />
      {visible.length === 0 ? (
        <p className="deadlines-panel__empty">Niets meer in te dienen.</p>
      ) : (
        <ul className="deadlines-panel__list">
          {visible.map((deadline) => {
            const status = deadlineStatus(deadline, now)
            return (
              <DeadlineItem
                key={deadline.id}
                deadline={deadline}
                status={status}
                countdown={deadlineCountdown(deadline, now)}
                onOpen={(el) => onOpen(deadline, el)}
                onPlan={() => onPlan(deadline)}
                onDismiss={onDismiss && canDismissDeadline(status) ? () => onDismiss(deadline) : undefined}
              />
            )
          })}
        </ul>
      )}
    </Panel>
  )
}
