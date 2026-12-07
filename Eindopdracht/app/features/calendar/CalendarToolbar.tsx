import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '~/components/ui/Button'
import { IconButton } from '~/components/ui/IconButton'
import { SegmentedControl } from '~/components/ui/SegmentedControl'
import type { CalendarView } from '~/data/types'

export const calendarViews: readonly CalendarView[] = ['Dag', 'Week', 'Maand']

const periodName: Record<CalendarView, string> = { Dag: 'dag', Week: 'week', Maand: 'maand' }

type CalendarToolbarProps = {
  range: string
  view: CalendarView
  onViewChange: (view: CalendarView) => void
  onToday: () => void
  onPrevious: () => void
  onNext: () => void
}

/** Vandaag / vorige / volgende + weergave-keuze. Figma: "Werkbalk". */
export function CalendarToolbar({
  range,
  view,
  onViewChange,
  onToday,
  onPrevious,
  onNext,
}: CalendarToolbarProps) {
  return (
    <div className="calendar-toolbar">
      <div className="calendar-toolbar__period">
        <Button variant="secondary" onClick={onToday}>
          Vandaag
        </Button>
        <IconButton icon={ChevronLeft} label={`Vorige ${periodName[view]}`} onClick={onPrevious} />
        <IconButton icon={ChevronRight} label={`Volgende ${periodName[view]}`} onClick={onNext} />
        <p className="calendar-toolbar__range" aria-live="polite">
          {/* key: bij een nieuwe periode speelt de in-animatie opnieuw */}
          <span key={range} className="calendar-toolbar__range-text">
            {range}
          </span>
        </p>
      </div>
      <SegmentedControl label="Weergave" options={calendarViews} value={view} onChange={onViewChange} />
    </div>
  )
}
