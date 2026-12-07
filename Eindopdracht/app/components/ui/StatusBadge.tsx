import { cx } from '~/lib/cx'

type StatusBadgeProps = {
  label: string
  /** warning = oranje, neutral = grijs, success = groen, info = blauw */
  tone?: 'warning' | 'neutral' | 'success' | 'info'
  className?: string
}

/** Klein label in hoofdletters, bv. "NOG IN TE DIENEN". Figma: "Badge/Status". */
export function StatusBadge({ label, tone = 'warning', className }: StatusBadgeProps) {
  return <span className={cx('status-badge', `status-badge--${tone}`, className)}>{label}</span>
}
