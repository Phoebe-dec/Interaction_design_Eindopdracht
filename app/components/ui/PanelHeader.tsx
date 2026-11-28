import type { ReactNode } from 'react'

type PanelHeaderProps = {
  title: string
  /** Optioneel: een link of knop rechts (bv. "Alle deadlines"). */
  action?: ReactNode
}

/** Titel van een paneel, met optioneel een actie rechts. */
export function PanelHeader({ title, action }: PanelHeaderProps) {
  return (
    <header className="panel-header">
      <h2 className="panel-header__title">{title}</h2>
      {action}
    </header>
  )
}
