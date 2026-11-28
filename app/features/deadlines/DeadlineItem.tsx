import { Check, Plus } from 'lucide-react'
import { DateBlock } from '~/components/ui/DateBlock'
import { Icon } from '~/components/ui/Icon'
import { TextLink } from '~/components/ui/TextLink'
import { cx } from '~/lib/cx'
import { dayOfMonth, dayShort, formatDayMonth } from '~/lib/date'
import type { Deadline, DeadlineStatus } from '~/data/types'

type DeadlineItemProps = {
  deadline: Deadline
  status: DeadlineStatus
  /** "morgen", "6 dagen", "Te laat", "Ingediend" */
  countdown: string
  /** Klik op de titel → details */
  onOpen: (element: HTMLElement) => void
  /** "Plan hier tijd voor" → formulier met de opdracht ingevuld */
  onPlan: () => void
}

/**
 * Eén deadline in de lijst. Figma: "Deadline/Item".
 * Statussen: late (rode rand), urgent (< 48 u, oranje), todo, submitted (grijs).
 */
export function DeadlineItem({ deadline, status, countdown, onOpen, onPlan }: DeadlineItemProps) {
  const isSubmitted = status === 'submitted'
  const meta = isSubmitted ? `Op ${formatDayMonth(deadline.submittedOn!)}` : `${deadline.time} · ${deadline.platform}`

  return (
    <li className={cx('deadline-item', `deadline-item--${status}`)}>
      <DateBlock
        day={dayShort(deadline.date)}
        date={dayOfMonth(deadline.date)}
        surface={status === 'urgent' || isSubmitted ? 'lowest' : 'low'}
        tone={status === 'todo' ? 'subtle' : 'deadline'}
        muted={isSubmitted}
      />
      <div className="deadline-item__info">
        <button
          type="button"
          className="deadline-item__title"
          onClick={(event) => onOpen(event.currentTarget.closest('li') ?? event.currentTarget)}
        >
          {deadline.title}
        </button>
        <p className="deadline-item__meta">
          <span>{meta}</span>
          <span className="deadline-item__countdown">
            {isSubmitted && <Icon icon={Check} size="sm" />}
            {countdown}
          </span>
        </p>
        {!isSubmitted && (
          <TextLink size="sm" iconStart={Plus} onClick={onPlan}>
            Plan hier tijd voor
          </TextLink>
        )}
      </div>
    </li>
  )
}
