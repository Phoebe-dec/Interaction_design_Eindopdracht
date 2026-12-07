import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'
import { Panel } from './Panel'

type PageHeaderProps = {
  /** Kleine regel boven de titel, bv. "Academiejaar 2026-27" */
  subtitle?: string
  title: string
  /** Badge naast de titel, bv. "NU BEZIG" */
  badge?: ReactNode
  /** Ronde terugknop + kruimelpad erboven (vakpagina) */
  back?: { to: string; label: string; breadcrumb: string[] }
  /** Knoppen of navigatie rechts */
  actions?: ReactNode
  /** Onderaan tegen de rand, bv. tabbladen */
  children?: ReactNode
}

/** Witte kop bovenaan een pagina. Figma: "Kop" (Courses, Studietijd, Inbox, vakpagina). */
export function PageHeader({ subtitle, title, badge, back, actions, children }: PageHeaderProps) {
  return (
    <Panel as="header" padding="lg" className={cx('page-header', Boolean(children) && 'page-header--with-tabs')}>
      {back && (
        <nav className="page-header__breadcrumb" aria-label="Kruimelpad">
          <Link viewTransition to={back.to} className="icon-button" aria-label={back.label}>
            <Icon icon={ChevronLeft} size="lg" />
          </Link>
          <span>{back.breadcrumb.join('  /  ')}</span>
        </nav>
      )}
      <div className="page-header__row">
        <div className="page-header__titles">
          {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
          <div className="page-header__title-row">
            <h1 className="page-header__title">{title}</h1>
            {badge}
          </div>
        </div>
        {actions && <div className="page-header__actions">{actions}</div>}
      </div>
      {children}
    </Panel>
  )
}
