import type { ReactNode } from 'react'
import { cx } from '~/lib/cx'

type BadgeProps = {
  children: ReactNode
  /** highlight = geel "NU"-label, counter = rood tellertje (bv. inbox) */
  variant?: 'highlight' | 'counter'
  className?: string
}

/** Kleine pill met tekst of een getal. Figma: "Badge/Nu" en "Teller". */
export function Badge({ children, variant = 'highlight', className }: BadgeProps) {
  return <span className={cx('badge', `badge--${variant}`, className)}>{children}</span>
}
