import { Clock, MapPin, X } from 'lucide-react'
import { Button } from '~/components/ui/Button'
import { IconButton } from '~/components/ui/IconButton'
import { InfoRow } from '~/components/ui/InfoRow'
import { Panel } from '~/components/ui/Panel'
import { StatusBadge } from '~/components/ui/StatusBadge'
import type { InboxMessage, Lesson } from '~/data/types'
import { lessonWhen } from '~/features/planner/selectors'
import { inboxKinds } from './inboxKinds'

type InboxDetailProps = {
  message: InboxMessage
  /** "Vandaag 08:12" */
  time: string
  /** Les waarover de melding gaat */
  lesson?: Lesson
  onClose: () => void
  onShowInCalendar: () => void
  onDelete: () => void
}

/** "Nieuw lokaal: C.105 (was A.112)" of "Lokaal: A.112" */
function roomLine(lesson: Lesson) {
  if (lesson.status === 'online') return 'Online · Teams'
  if (lesson.previousRoom) return `Nieuw lokaal: ${lesson.room} (was ${lesson.previousRoom})`
  return `Lokaal: ${lesson.room}`
}

/** Geopende melding naast de lijst. Figma: "Melding detail" (19b). */
export function InboxDetail({ message, time, lesson, onClose, onShowInCalendar, onDelete }: InboxDetailProps) {
  const kind = inboxKinds[message.kind]

  return (
    <Panel padding="lg" className="inbox-detail" aria-labelledby="inbox-detail-title">
      <div className="inbox-detail__head">
        <StatusBadge label={kind.label} tone={kind.tone} />
        <IconButton icon={X} label="Melding sluiten" onClick={onClose} />
      </div>
      <h2 id="inbox-detail-title" className="inbox-detail__title">
        {message.title}
      </h2>
      <p className="inbox-detail__meta">
        {time} · {message.sender}
      </p>
      <hr className="inbox-detail__divider" />
      <p className="inbox-detail__body">{message.body}</p>
      {lesson && (
        <>
          <InfoRow icon={Clock} value={lessonWhen(lesson)} />
          <InfoRow icon={MapPin} value={roomLine(lesson)} />
        </>
      )}
      <div className="inbox-detail__actions">
        {lesson && (
          <Button block onClick={onShowInCalendar}>
            Bekijk in de kalender
          </Button>
        )}
        <Button block variant="danger" onClick={onDelete}>
          Melding verwijderen
        </Button>
      </div>
    </Panel>
  )
}
