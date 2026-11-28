import { Check } from 'lucide-react'
import { Icon } from './Icon'

type SnackbarProps = {
  message: string
  actionLabel?: string
  onAction?: () => void
}

/** Donkere melding onderaan met optionele actie (bv. "Ongedaan maken"). Figma: "Toast". */
export function Snackbar({ message, actionLabel, onAction }: SnackbarProps) {
  return (
    <div className="snackbar" role="status" aria-live="polite">
      <Icon icon={Check} size="lg" />
      <p className="snackbar__message">{message}</p>
      {actionLabel && onAction && (
        <button type="button" className="snackbar__action" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
