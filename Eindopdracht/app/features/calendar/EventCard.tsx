import type { CSSProperties, PointerEventHandler } from 'react'
import {
  Check,
  Clock,
  MapPin,
  NotebookText,
  PencilLine,
  Plus,
  Video,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Icon } from '~/components/ui/Icon'
import { Badge } from '~/components/ui/Badge'
import { cx } from '~/lib/cx'
import { toMinutes } from '~/lib/time'
import type { EventVariant, GridItem } from './types'

/** Label + icoon per soort blok */
const variants: Record<EventVariant, { label: string; icon: LucideIcon }> = {
  les: { label: 'Les', icon: NotebookText },
  online: { label: 'Online les', icon: Video },
  gewijzigd: { label: 'Lokaal gewijzigd', icon: MapPin },
  vervalt: { label: 'Vervalt', icon: X },
  nu: { label: 'Nu bezig', icon: Clock },
  studieblok: { label: 'Studieblok', icon: PencilLine },
  gedaan: { label: 'Gedaan', icon: Check },
  concept: { label: 'Nieuw studieblok', icon: Plus },
}

/** Korter dan dit (in minuten) = compacte kaart zonder soort-rij ("Toon soort" uit). */
const COMPACT_MINUTES = 90

type EventCardProps = {
  item: GridItem
  /** Uur waarop het raster begint (bv. 7 voor 07:00) */
  startHour: number
  /** Positie naast andere blokken die tegelijk vallen */
  lane?: number
  lanes?: number
  selected?: boolean
  /** Wordt versleept (schaduw) */
  dragging?: boolean
  /** Oorspronkelijke plek tijdens het verslepen (gestippeld) */
  ghost?: boolean
  onClick?: (element: HTMLElement) => void
  onPointerDown?: PointerEventHandler<HTMLElement>
}

/** Een les of studieblok in het urenraster. Figma: "Kalender/Blok". */
export function EventCard({
  item,
  startHour,
  lane = 0,
  lanes = 1,
  selected = false,
  dragging = false,
  ghost = false,
  onClick,
  onPointerDown,
}: EventCardProps) {
  const duration = toMinutes(item.end) - toMinutes(item.start)
  const isCompact = duration < COMPACT_MINUTES
  const { label, icon } = variants[item.variant]

  // De positie wordt in CSS berekend uit deze variabelen
  const style = {
    '--event-start': toMinutes(item.start) - startHour * 60,
    '--event-duration': duration,
    '--lane': lane,
    '--lanes': lanes,
  } as CSSProperties

  const isInteractive = Boolean(onClick) && !ghost

  return (
    <button
      type="button"
      tabIndex={isInteractive ? 0 : -1}
      aria-hidden={ghost || undefined}
      aria-label={`${label}: ${item.title}, ${item.start} tot ${item.end}${item.location ? `, ${item.location}` : ''}`}
      style={style}
      className={cx(
        'event-card',
        `event-card--${item.variant}`,
        isCompact && 'event-card--compact',
        selected && 'event-card--selected',
        dragging && 'event-card--dragging',
        ghost && 'event-card--ghost',
        item.kind === 'block' && 'event-card--draggable',
      )}
      onClick={(event) => onClick?.(event.currentTarget)}
      onPointerDown={onPointerDown}
    >
      {!isCompact && (
        <span className="event-card__kind">
          <Icon icon={icon} size="xs" />
          {label}
        </span>
      )}
      <span className="event-card__time">
        <span>
          {item.start} – {item.end}
        </span>
        {item.variant === 'nu' && <Badge>NU</Badge>}
      </span>
      <span className="event-card__title">{item.title}</span>
      {item.variant === 'vervalt' ? (
        <span className="event-card__location event-card__location--strong">Les vervalt</span>
      ) : (
        item.location && <span className="event-card__location">{item.location}</span>
      )}
    </button>
  )
}
