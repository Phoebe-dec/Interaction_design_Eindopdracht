import { Check } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

export type CheckboxColor = 'neutral' | 'deadline' | 'planning' | 'primary'

type CheckboxProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  /** Kleur van het vakje: volgt de soort (lessen, deadlines, eigen planning). */
  color?: CheckboxColor
  className?: string
}

/** Gekleurd vinkje met label. Figma: "Filter/Categorie". */
export function Checkbox({ label, checked, onChange, color = 'primary', className }: CheckboxProps) {
  return (
    <label className={cx('checkbox', `checkbox--${color}`, className)}>
      <input
        type="checkbox"
        className="visually-hidden"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="checkbox__box" aria-hidden="true">
        {checked && <Icon icon={Check} size="sm" />}
      </span>
      <span className="checkbox__label">{label}</span>
    </label>
  )
}
