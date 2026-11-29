import type { ReactNode } from 'react'
import { cx } from '~/lib/cx'

type PanelHeaderProps = {
  title: string
  /** Kleine regel onder de titel, bv. "Stand van je opleiding (180 SP)" */
  subtitle?: string
  /** md = Titel/18 (dashboard, studietijd), lg = Kop/20 (profiel) */
  size?: 'md' | 'lg'
  /** Optioneel: een link of knop rechts (bv. "Alle deadlines"). */
  action?: ReactNode
}

/** Titel van een paneel, met optioneel een uitleg eronder en een actie rechts. */
export function PanelHeader({ title, subtitle, size = 'md', action }: PanelHeaderProps) {
  return (
    <header className={cx('panel-header', `panel-header--${size}`)}>
      <div className="panel-header__titles">
        <h2 className="panel-header__title">{title}</h2>
        {subtitle && <p className="panel-header__subtitle">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
