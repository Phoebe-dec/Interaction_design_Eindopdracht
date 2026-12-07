import type { ReactNode } from 'react'
import { Plus } from 'lucide-react'
import { Panel } from '~/components/ui/Panel'
import { Button } from '~/components/ui/Button'
import { Banner } from '~/components/ui/Banner'
import type { CalendarFilters, CalendarView } from '~/data/types'
import { CalendarHeader } from './CalendarHeader'
import { CalendarToolbar } from './CalendarToolbar'
import { CalendarFilterBar } from './CalendarFilterBar'

type CalendarPanelProps = {
  greeting: string
  title: string
  range: string
  view: CalendarView
  onViewChange: (view: CalendarView) => void
  onToday: () => void
  onPrevious: () => void
  onNext: () => void
  onPlan: () => void
  /** Roosterwijzigingen (scherm 05) */
  banner?: { title: string; text: string }
  /** Sluit de roosterwijzigingen-melding */
  onBannerClose?: () => void
  filters: CalendarFilters
  onFiltersChange: (filters: CalendarFilters) => void
  /** Meldingen die over de kalender zweven (toast, snackbar) */
  notifications?: ReactNode
  /** Het raster: TimeGrid of MonthGrid */
  children: ReactNode
}

/** Het witte kalenderpaneel (Figma: "Kalender"): kop, werkbalk, raster en filters. */
export function CalendarPanel({
  greeting,
  title,
  range,
  view,
  onViewChange,
  onToday,
  onPrevious,
  onNext,
  onPlan,
  banner,
  onBannerClose,
  filters,
  onFiltersChange,
  notifications,
  children,
}: CalendarPanelProps) {
  return (
    <Panel className="calendar-panel">
      <CalendarHeader
        greeting={greeting}
        title={title}
        action={
          <Button icon={Plus} onClick={onPlan}>
            Plan studieblok
          </Button>
        }
      />
      <CalendarToolbar
        range={range}
        view={view}
        onViewChange={onViewChange}
        onToday={onToday}
        onPrevious={onPrevious}
        onNext={onNext}
      />
      {banner && (
        <Banner
          title={banner.title}
          text={banner.text}
          onClose={onBannerClose}
          className="calendar-panel__banner"
        />
      )}
      {children}
      <CalendarFilterBar filters={filters} onChange={onFiltersChange} />
      {notifications && <div className="calendar-notifications">{notifications}</div>}
    </Panel>
  )
}
