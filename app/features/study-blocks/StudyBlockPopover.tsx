import { Check, Move, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { Popover, type AnchorRect } from '~/components/ui/Popover'
import { MenuItem } from '~/components/ui/MenuItem'
import { Icon } from '~/components/ui/Icon'
import { formatShortDate } from '~/lib/date'
import { formatTimeRange } from '~/lib/time'
import type { StudyBlock } from '~/data/types'

type StudyBlockPopoverProps = {
  block: StudyBlock
  anchor: AnchorRect
  onClose: () => void
  onToggleDone: () => void
  onEdit: () => void
  onDelete: () => void
}

/** Menu bij een studieblok. Figma: "Popover/Studieblok" (scherm 10). */
export function StudyBlockPopover({
  block,
  anchor,
  onClose,
  onToggleDone,
  onEdit,
  onDelete,
}: StudyBlockPopoverProps) {
  return (
    <Popover anchor={anchor} label={block.title} onClose={onClose}>
      <div className="popover-head">
        <p className="popover-head__title">{block.title}</p>
        <p className="popover-head__meta">
          {formatShortDate(block.date)} · {formatTimeRange(block.start, block.end)} · {block.location}
        </p>
      </div>
      <hr className="popover__divider" />
      <div className="menu">
        <MenuItem
          icon={block.done ? RotateCcw : Check}
          label={block.done ? 'Toch niet gedaan' : 'Markeer als gedaan'}
          onClick={onToggleDone}
        />
        <MenuItem icon={Pencil} label="Bewerken" onClick={onEdit} />
        <MenuItem icon={Trash2} label="Verwijderen" tone="danger" onClick={onDelete} />
      </div>
      <p className="popover-tip">
        <Icon icon={Move} size="md" />
        Sleep het blok om het te verplaatsen
      </p>
    </Popover>
  )
}
