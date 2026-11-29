import { IconCircle } from '~/components/ui/IconCircle'
import { cx } from '~/lib/cx'
import type { InboxMessage } from '~/data/types'
import { inboxKinds } from './inboxKinds'

type InboxItemProps = {
  message: InboxMessage
  /** "Vandaag 08:12" */
  time: string
  selected?: boolean
  onOpen: () => void
}

/** Melding in de lijst. Ongelezen = grijze achtergrond + rode stip. Figma: "Inbox/Melding". */
export function InboxItem({ message, time, selected = false, onOpen }: InboxItemProps) {
  return (
    <li>
      <button
        type="button"
        className={cx(
          'inbox-item',
          !message.read && 'inbox-item--unread',
          selected && 'inbox-item--selected',
        )}
        aria-current={selected || undefined}
        onClick={onOpen}
      >
        <span className="inbox-item__dot" aria-hidden="true" />
        <IconCircle icon={inboxKinds[message.kind].icon} />
        <span className="inbox-item__text">
          <span className="inbox-item__title">
            {!message.read && <span className="visually-hidden">Ongelezen: </span>}
            {message.title}
          </span>
          <span className="inbox-item__preview">{message.preview}</span>
        </span>
        <span className="inbox-item__time">{time}</span>
      </button>
    </li>
  )
}
