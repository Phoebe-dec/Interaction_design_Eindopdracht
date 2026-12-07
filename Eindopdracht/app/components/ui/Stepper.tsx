import { Minus, Plus } from 'lucide-react'
import { Icon } from './Icon'

type StepperProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  /** Eenheid achter het getal, bv. "u" */
  unit?: string
  /** Voor schermlezers, bv. "Studietijd-doel per week" */
  label: string
}

/** Getal instellen met − en +. Figma: "Invoer/Aantal". */
export function Stepper({ value, onChange, min = 0, max = 99, unit, label }: StepperProps) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        className="stepper__button"
        aria-label="Minder"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        <Icon icon={Minus} size="lg" />
      </button>
      <output className="stepper__value" aria-live="polite">
        {value}
        {unit && ` ${unit}`}
      </output>
      <button
        type="button"
        className="stepper__button"
        aria-label="Meer"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Icon icon={Plus} size="lg" />
      </button>
    </div>
  )
}
