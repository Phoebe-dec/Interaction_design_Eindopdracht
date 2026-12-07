import { cx } from '~/lib/cx'

type SwitchProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  /** Voor schermlezers (de zichtbare tekst staat ernaast) */
  label: string
  className?: string
}

/** Aan/uit-schakelaar. Figma: "Schakelaar" (uit = grijs, aan = petrol). */
export function Switch({ checked, onChange, label, className }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={cx('switch', checked && 'switch--on', className)}
      onClick={() => onChange(!checked)}
    >
      <span className="switch__knob" />
    </button>
  )
}
