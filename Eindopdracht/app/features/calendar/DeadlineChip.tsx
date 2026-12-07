type DeadlineChipProps = {
  label: string
  onClick?: (element: HTMLElement) => void
}

/** Oranje chip met een deadline boven de dagkolom. Figma: "Kalender/Deadline chip". */
export function DeadlineChip({ label, onClick }: DeadlineChipProps) {
  return (
    <button
      type="button"
      className="deadline-chip"
      title={label}
      aria-label={`Deadline: ${label}`}
      onClick={(event) => onClick?.(event.currentTarget)}
    >
      <span className="deadline-chip__text">{label}</span>
    </button>
  )
}
