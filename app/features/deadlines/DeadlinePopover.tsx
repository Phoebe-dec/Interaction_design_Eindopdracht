import { Building2, Clock, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { Popover, type AnchorRect } from '~/components/ui/Popover'
import { StatusBadge } from '~/components/ui/StatusBadge'
import { InfoRow } from '~/components/ui/InfoRow'
import { Button } from '~/components/ui/Button'
import { courseSlug } from '~/data/courseDetails'
import { formatShortDate } from '~/lib/date'
import type { Deadline, Now } from '~/data/types'
import { deadlineRemaining, deadlineStatus } from '~/features/planner/selectors'

type DeadlinePopoverProps = {
  deadline: Deadline
  now: Now
  anchor: AnchorRect
  onClose: () => void
  onPlan: () => void
}

const badge = {
  late: { label: 'Te laat', tone: 'warning' },
  urgent: { label: 'Nog in te dienen', tone: 'warning' },
  todo: { label: 'Nog in te dienen', tone: 'neutral' },
  submitted: { label: 'Ingediend', tone: 'success' },
} as const

/** Details van een deadline. Figma: "Popover/Deadline" (scherm 15). */
export function DeadlinePopover({ deadline, now, anchor, onClose, onPlan }: DeadlinePopoverProps) {
  const status = deadlineStatus(deadline, now)
  const when =
    status === 'submitted'
      ? `${formatShortDate(deadline.date)} · ${deadline.time} · ingediend op ${formatShortDate(deadline.submittedOn!)}`
      : `${formatShortDate(deadline.date)} · ${deadline.time} · ${deadlineRemaining(deadline, now)}`

  return (
    <Popover anchor={anchor} placement="bottom" label={deadline.title} onClose={onClose}>
      <StatusBadge label={badge[status].label} tone={badge[status].tone} />
      <p className="popover-head__title popover-head__title--large">{deadline.title}</p>
      <InfoRow icon={Building2} value={deadline.course} />
      <InfoRow icon={Clock} value={when} />
      <div className="form__actions">
        <Link viewTransition className="button button--primary button--block" to={`/courses/${courseSlug(deadline.course)}?tab=opdrachten&opdracht=${encodeURIComponent(deadline.id)}`}>
          Open opdracht
        </Link>
        {status !== 'submitted' && (
          <Button variant="secondary" icon={Plus} block onClick={onPlan}>
            Plan hier tijd voor
          </Button>
        )}
      </div>
    </Popover>
  )
}
