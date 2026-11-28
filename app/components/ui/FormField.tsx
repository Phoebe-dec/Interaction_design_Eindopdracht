import { useId, type ReactNode } from 'react'
import { cx } from '~/lib/cx'

type FormFieldProps = {
  label: string
  /** Foutmelding onder het veld (maakt de rand ook rood) */
  error?: string
  className?: string
  /** Krijgt het id mee zodat het label aan het invoerveld gekoppeld is */
  children: (props: { id: string; invalid: boolean; describedBy?: string }) => ReactNode
}

/** Label + invoerveld + foutmelding. Figma: "Formulier/Veld". */
export function FormField({ label, error, className, children }: FormFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <div className={cx('form-field', className)}>
      <label htmlFor={id} className="form-field__label">
        {label}
      </label>
      {children({ id, invalid: Boolean(error), describedBy: error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="form-field__error">
          {error}
        </p>
      )}
    </div>
  )
}
