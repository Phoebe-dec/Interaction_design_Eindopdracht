import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '~/lib/cx'

type ListRowProps = {
  /** Links: datum, icoon of datumblokje */
  leading?: ReactNode
  title: string
  /** Kleine grijze regel onder de titel */
  meta?: string
  /** Rechts: badge of knop */
  trailing?: ReactNode
  /** outline = witte rij met rand, filled = lichtgrijze rij (bv. les die nu bezig is) */
  variant?: 'outline' | 'filled'
  /** Maakt de hele rij klikbaar (bv. module → modulepagina) */
  to?: string
}

/** Rij in een lijst (studieblokken, lessen, modules, bestanden). Figma: "Blok" / "Les". */
export function ListRow({ leading, title, meta, trailing, variant = 'outline', to }: ListRowProps) {
  return (
    <li className={cx('list-row', `list-row--${variant}`, to && 'clickable-card')}>
      {leading}
      <div className="list-row__text">
        {to ? (
          <Link viewTransition to={to} className="list-row__title stretched-link">
            {title}
          </Link>
        ) : (
          <p className="list-row__title">{title}</p>
        )}
        {meta && <p className="list-row__meta">{meta}</p>}
      </div>
      {trailing}
    </li>
  )
}
