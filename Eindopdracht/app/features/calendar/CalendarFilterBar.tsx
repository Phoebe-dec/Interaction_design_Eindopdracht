import { Checkbox, type CheckboxColor } from '~/components/ui/Checkbox'
import type { CalendarFilters } from '~/data/types'

type CalendarFilterBarProps = {
  filters: CalendarFilters
  onChange: (filters: CalendarFilters) => void
}

const options: Array<{ key: keyof CalendarFilters; label: string; color: CheckboxColor }> = [
  { key: 'lessen', label: 'Lessen', color: 'neutral' },
  { key: 'deadlines', label: 'Deadlines', color: 'deadline' },
  { key: 'planning', label: 'Eigen planning', color: 'planning' },
]

/** Filters onder de kalender. Figma: "Legende". */
export function CalendarFilterBar({ filters, onChange }: CalendarFilterBarProps) {
  return (
    <div role="group" aria-label="Tonen in de kalender" className="calendar-filter-bar">
      {options.map((option) => (
        <Checkbox
          key={option.key}
          label={option.label}
          color={option.color}
          checked={filters[option.key]}
          onChange={(checked) => onChange({ ...filters, [option.key]: checked })}
        />
      ))}
    </div>
  )
}
