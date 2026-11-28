import { cx } from '~/lib/cx'

type SegmentedControlProps<T extends string> = {
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  label: string
  className?: string
}

/** Schakelaar tussen een paar opties (Dag / Week / Maand). Figma: "Weergave". */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={cx('segmented', className)}>
      {options.map((option) => {
        const isActive = option === value
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={cx('segmented__option', isActive && 'segmented__option--active')}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
