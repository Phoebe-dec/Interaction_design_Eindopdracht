import { Check, Plus, X } from 'lucide-react'
import { DateBlock } from '~/components/ui/DateBlock'
import { Icon } from '~/components/ui/Icon'
import { IconButton } from '~/components/ui/IconButton'
import { TextLink } from '~/components/ui/TextLink'
import { cx } from '~/lib/cx'
import { playExit } from '~/lib/exitAnimation'
import { dayOfMonth, dayShort, formatDayMonth } from '~/lib/date'
import type { Ref } from 'react'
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
  /** Wegklikken (enkel bij te laat of ingediend) */
  onDismiss?: () => void
  /** Ook "groepswerk" / "individueel" tonen (vakpagina) */
  detailed?: boolean
  /** Geselecteerd in de lijst (vakpagina → detail rechts) */
  selected?: boolean
  /** Wordt net ingediend: de kaart is even onzichtbaar (papieren vliegtuigje) */
  sending?: boolean
  /** De kaart zelf (<li>), bv. om ernaar te scrollen of ze te animeren */
  ref?: Ref<HTMLLIElement>
}

/**
 * Eén deadline in de lijst. Figma: "Deadline/Item".
 * Statussen: late (rode rand), urgent (< 48 u, oranje), todo, submitted (grijs).
 */
export function DeadlineItem({
  deadline,
  status,
  countdown,
  onOpen,
  onPlan,
  onDismiss,
  detailed = false,
  selected = false,
  sending = false,
  ref,
}: DeadlineItemProps) {
  const isSubmitted = status === 'submitted'
  const meta = (
    isSubmitted
      ? [`Op ${formatDayMonth(deadline.submittedOn!)}`, deadline.score]
      : [deadline.time, deadline.platform, detailed ? deadline.workType : undefined]
  )
    .filter(Boolean)
    .join(' · ')

  return (
    <li
      ref={ref}
      className={cx(
        'deadline-item',
        'clickable-card',
        `deadline-item--${status}`,
        selected && 'deadline-item--selected',
        sending && 'deadline-item--sending',
      )}
    >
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
          className="deadline-item__title stretched-link"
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
      {onDismiss && (
        <IconButton
          icon={X}
          size="sm"
          label={`${deadline.title} weghalen`}
          onClick={(event) => {
            // Kaart schuift eerst omhoog weg, daarna pas echt weghalen
            const card = event.currentTarget.closest('li')
            playExit(card, 'exit-up-collapse', onDismiss)
          }}
          className="deadline-item__dismiss"
        />
      )}
    </li>
  )
}
