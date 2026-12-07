import { Clock, FileCheck, Link2, Plus } from 'lucide-react'
import { Button } from '~/components/ui/Button'
import { InfoRow } from '~/components/ui/InfoRow'
import { Panel } from '~/components/ui/Panel'
import { StatusBadge } from '~/components/ui/StatusBadge'
import { formatDayMonth, formatShortDate } from '~/lib/date'
import type { Deadline, DeadlineStatus } from '~/data/types'

type AssignmentDetailProps = {
  deadline: Deadline
  status: DeadlineStatus
  /** "nog 1 d 13 u" */
  remaining: string
  onSubmit: () => void
  onPlan: () => void
}

const badges: Record<DeadlineStatus, { label: string; tone: 'warning' | 'neutral' | 'success' }> = {
  late: { label: 'Te laat', tone: 'warning' },
  urgent: { label: 'Nog in te dienen', tone: 'warning' },
  todo: { label: 'Nog in te dienen', tone: 'neutral' },
  submitted: { label: 'Ingediend', tone: 'success' },
}

/** Detail van een opdracht rechts op de vakpagina. Figma: kaart "Eindopdracht v1" (16b). */
export function AssignmentDetail({ deadline, status, remaining, onSubmit, onPlan }: AssignmentDetailProps) {
  const badge = badges[status]
  const isSubmitted = status === 'submitted'

  return (
    <Panel padding="lg" className="page-card assignment-detail" aria-labelledby="assignment-title">
      <StatusBadge label={badge.label} tone={badge.tone} />
      <h2 id="assignment-title" className="assignment-detail__title">
        {deadline.title}
      </h2>
      {deadline.description && <p className="assignment-detail__text">{deadline.description}</p>}
      <InfoRow
        icon={Clock}
        value={
          isSubmitted
            ? `Ingediend op ${formatDayMonth(deadline.submittedOn!)}${deadline.score ? ` · ${deadline.score}` : ''}`
            : `${formatShortDate(deadline.date)} · ${deadline.time} · ${remaining}`
        }
      />
      {isSubmitted && deadline.submittedFile ? (
        <InfoRow icon={FileCheck} value={deadline.submittedFile} />
      ) : (
        <InfoRow icon={FileCheck} value={`Indienen · ${deadline.deliverable ?? deadline.platform}`} />
      )}
      {isSubmitted && deadline.submittedLink && <InfoRow icon={Link2} value={deadline.submittedLink} />}
      {!isSubmitted && (
        <div className="assignment-detail__actions">
          <Button block onClick={onSubmit}>
            Indienen
          </Button>
          <Button block variant="secondary" icon={Plus} onClick={onPlan}>
            Plan hier tijd voor
          </Button>
        </div>
      )}
    </Panel>
  )
}
