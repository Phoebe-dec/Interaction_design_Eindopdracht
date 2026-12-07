import type { ReactNode } from 'react'

type CalendarHeaderProps = {
  greeting: string
  title: string
  action?: ReactNode
}

/** Begroeting + weeknummer + hoofdactie. Figma: "Kop". */
export function CalendarHeader({ greeting, title, action }: CalendarHeaderProps) {
  return (
    <header className="calendar-header">
      <div className="calendar-header__titles">
        <p className="calendar-header__greeting">{greeting}</p>
        <h1 className="calendar-header__title">{title}</h1>
      </div>
      {action}
    </header>
  )
}
