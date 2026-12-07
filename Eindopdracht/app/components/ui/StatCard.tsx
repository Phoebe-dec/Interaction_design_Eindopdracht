import type { ReactNode } from 'react'
import { Panel } from './Panel'

type StatCardProps = {
  label: string
  /** Het grote cijfer, bv. "5,5 u" */
  value: string
  /** Kleine tekst naast het cijfer, bv. "van 9 u gepland" */
  suffix?: string
  /** Extra onderaan, bv. een ProgressBar */
  children?: ReactNode
}

/** Kaart met één kerncijfer. Figma: "Kerncijfers" op de studietijd-pagina. */
export function StatCard({ label, value, suffix, children }: StatCardProps) {
  return (
    <Panel padding="lg" className="stat-card">
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__figure">
        <span className="stat-card__value">{value}</span>
        {suffix && <span className="stat-card__suffix">{suffix}</span>}
      </p>
      {children}
    </Panel>
  )
}
