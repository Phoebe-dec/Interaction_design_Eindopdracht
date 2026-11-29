import { Check, Clock, FileText, TriangleAlert, X, type LucideIcon } from 'lucide-react'
import type { InboxKind } from '~/data/types'

/** Icoon en label (badge in het detail) per soort melding. */
export const inboxKinds: Record<
  InboxKind,
  { icon: LucideIcon; label: string; tone: 'warning' | 'neutral' | 'success' }
> = {
  lokaal: { icon: TriangleAlert, label: 'Roosterwijziging', tone: 'warning' },
  vervalt: { icon: X, label: 'Roosterwijziging', tone: 'warning' },
  opdracht: { icon: FileText, label: 'Nieuwe opdracht', tone: 'neutral' },
  feedback: { icon: Check, label: 'Feedback', tone: 'success' },
  herinnering: { icon: Clock, label: 'Herinnering', tone: 'neutral' },
}
