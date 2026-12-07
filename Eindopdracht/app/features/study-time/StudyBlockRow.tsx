import { ListRow } from '~/components/ui/ListRow'
import { StatusBadge } from '~/components/ui/StatusBadge'
import { dayOfMonth, dayShort } from '~/lib/date'
import { formatTimeRange } from '~/lib/time'
import type { StudyBlock } from '~/data/types'
import type { BlockStatus } from '~/features/planner/selectors'

const badges: Record<BlockStatus, { label: string; tone: 'success' | 'warning' | 'neutral' }> = {
  done: { label: 'Gedaan', tone: 'success' },
  missed: { label: 'Niet gedaan', tone: 'warning' },
  planned: { label: 'Gepland', tone: 'neutral' },
}

type StudyBlockRowProps = {
  block: StudyBlock
  status: BlockStatus
}

/** Eén studieblok in de lijst "Studieblokken deze week". Figma: "Blok". */
export function StudyBlockRow({ block, status }: StudyBlockRowProps) {
  const badge = badges[status]
  return (
    <ListRow
      leading={
        <span className="list-row__label">
          {dayShort(block.date)} {dayOfMonth(block.date)}
        </span>
      }
      title={block.title}
      meta={`${formatTimeRange(block.start, block.end)} · ${block.location}`}
      trailing={<StatusBadge label={badge.label} tone={badge.tone} />}
    />
  )
}
