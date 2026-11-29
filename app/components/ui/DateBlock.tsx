import { cx } from '~/lib/cx'

type DateBlockProps = {
  /** Afkorting van de dag, bv. "VR" */
  day: string
  /** Dag van de maand, bv. "20" */
  date: string | number
  /** Achtergrond van het blokje: wit (op gekleurde kaart) of lichtgrijs (op witte kaart) */
  surface?: 'lowest' | 'low'
  /** Kleur van de dagafkorting */
  tone?: 'deadline' | 'subtle'
  /** Alles gedempt (bv. ingediende deadline) */
  muted?: boolean
  /** Groen met witte tekst (bv. les van vandaag) */
  highlight?: boolean
  className?: string
}

/** Klein blokje met dag + datum. Figma: "Datum blok". */
export function DateBlock({
  day,
  date,
  surface = 'lowest',
  tone = 'deadline',
  muted = false,
  highlight = false,
  className,
}: DateBlockProps) {
  return (
    <div
      className={cx(
        'date-block',
        `date-block--${surface}`,
        `date-block--${tone}`,
        muted && 'date-block--muted',
        highlight && 'date-block--highlight',
        className,
      )}
    >
      <span className="date-block__day">{day}</span>
      <span className="date-block__date">{date}</span>
    </div>
  )
}
