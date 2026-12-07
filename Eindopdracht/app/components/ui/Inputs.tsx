/**
 * Invoervelden met dezelfde look (Figma: "Invoer").
 * Allemaal "controlled": geef value + onChange mee.
 */
import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react'
import { Calendar, ChevronDown, Clock, type LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type FieldState = { invalid?: boolean; describedBy?: string }

/** Kader rond elk invoerveld */
function InputShell({
  icon,
  invalid,
  trailing,
  children,
}: {
  icon?: LucideIcon
  invalid?: boolean
  trailing?: LucideIcon
  children: React.ReactNode
}) {
  return (
    <div className={cx('input', invalid && 'input--invalid')}>
      {icon && <Icon icon={icon} size="md" className="input__icon" />}
      {children}
      {trailing && <Icon icon={trailing} size="md" className="input__icon input__icon--trailing" />}
    </div>
  )
}

type TextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> &
  FieldState & { onChange: (value: string) => void }

export function TextInput({ invalid, describedBy, onChange, ...rest }: TextInputProps) {
  return (
    <InputShell invalid={invalid}>
      <input
        className="input__control"
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </InputShell>
  )
}

type SelectInputProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> &
  FieldState & { options: string[]; onChange: (value: string) => void }

export function SelectInput({ invalid, describedBy, options, onChange, ...rest }: SelectInputProps) {
  return (
    <InputShell invalid={invalid} trailing={ChevronDown}>
      <select
        className="input__control input__control--select"
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </InputShell>
  )
}

type DateInputProps = FieldState & {
  id?: string
  value: string
  /** Leesbare tekst die getoond wordt, bv. "vrijdag 20 november" */
  display: string
  onChange: (value: string) => void
}

/** Datumveld: toont een leesbare datum, opent de datumkiezer van de browser. */
export function DateInput({ id, value, display, onChange, invalid, describedBy }: DateInputProps) {
  return (
    <InputShell icon={Calendar} invalid={invalid}>
      <span className="input__display" aria-hidden="true">
        {display}
      </span>
      <input
        id={id}
        type="date"
        className="input__native-date"
        value={value}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        onClick={(e) => e.currentTarget.showPicker?.()}
      />
    </InputShell>
  )
}

type TimeInputProps = FieldState & {
  id?: string
  value: string
  onChange: (value: string) => void
}

/** Tijdveld in stappen van 15 minuten */
export function TimeInput({ id, value, onChange, invalid, describedBy }: TimeInputProps) {
  return (
    <InputShell icon={Clock} invalid={invalid}>
      <input
        id={id}
        type="time"
        step={900}
        className="input__control"
        value={value}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onChange={(e) => e.target.value && onChange(e.target.value)}
      />
    </InputShell>
  )
}
