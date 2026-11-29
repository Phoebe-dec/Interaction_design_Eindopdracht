import { cx } from '~/lib/cx'

type NumberTileProps = {
  /** Het cijfer, bv. "120" of "60 / 60 SP" */
  value: string | number
  label: string
  /** subtle = lichtgrijs vlak (in een kaart), card = witte kaart, primary = lichtgroen (het belangrijkste cijfer) */
  tone?: 'subtle' | 'card' | 'primary'
  /** sm = Studiepunten op het profiel, md = overzicht op de scores-pagina */
  size?: 'sm' | 'md'
  as?: 'div' | 'li'
}

/** Tegel met een groot cijfer en uitleg. Figma: "Tegel – …". */
export function NumberTile({ value, label, tone = 'subtle', size = 'sm', as: Tag = 'div' }: NumberTileProps) {
  return (
    <Tag className={cx('number-tile', `number-tile--${tone}`, `number-tile--${size}`)}>
      <span className="number-tile__value">{value}</span>
      <span className="number-tile__label">{label}</span>
    </Tag>
  )
}
