import { ArrowRight, CalendarCheck, CalendarDays, Clock } from 'lucide-react'
import { Toast } from '~/components/ui/Toast'
import { TextLink } from '~/components/ui/TextLink'
import { isWeekend, relativeDayLabel } from '~/lib/date'
import { formatDuration, formatTimeRange, toMinutes } from '~/lib/time'
import type { Lesson, Now } from '~/data/types'
import { currentLesson, minutesUntil, nextLesson } from '~/features/planner/selectors'

type NowToastProps = {
  lessons: Lesson[]
  now: Now
  onOpenLesson: (lesson: Lesson) => void
  onClose: () => void
}

const courseHref = (lesson: Lesson) => `/courses/${lesson.course.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
const place = (lesson: Lesson) => (lesson.status === 'online' ? lesson.room : `Lokaal ${lesson.room}`)

/**
 * Toont wat er nu (of straks) op het rooster staat.
 * Nu bezig (01) · Volgende les (01b) · Geen lessen meer (01c) · Weekend (01d).
 */
export function NowToast({ lessons, now, onOpenLesson, onClose }: NowToastProps) {
  const current = currentLesson(lessons, now)
  const next = nextLesson(lessons, now)

  // 1. Er is nu een les bezig
  if (current) {
    const remaining = toMinutes(current.end) - toMinutes(now.time)
    return (
      <Toast
        icon={Clock}
        eyebrow="Nu bezig"
        title={current.course}
        description={`${formatTimeRange(current.start, current.end)} · ${place(current)} · nog ${formatDuration(remaining)}`}
        action={<TextLink to={courseHref(current)} size="sm" iconEnd={ArrowRight}>Naar het vak</TextLink>}
        onClose={onClose}
      />
    )
  }

  if (!next) return null

  // 2. Later vandaag nog een les
  if (next.date === now.date) {
    return (
      <Toast
        tone="neutral"
        icon={Clock}
        eyebrow={`Volgende les · over ${formatDuration(minutesUntil(next.date, next.start, now))}`}
        title={next.course}
        description={`${formatTimeRange(next.start, next.end)} · ${place(next)}`}
        action={<TextLink to={courseHref(next)} size="sm" iconEnd={ArrowRight}>Naar het vak</TextLink>}
        onClose={onClose}
      />
    )
  }

  // 3. Geen lessen meer vandaag (of weekend)
  const weekend = isWeekend(now.date)
  return (
    <Toast
      tone="neutral"
      icon={weekend ? CalendarDays : CalendarCheck}
      eyebrow={weekend ? 'Weekend' : 'Geen lessen meer'}
      title={weekend ? 'Geen lessen' : 'Klaar voor vandaag'}
      description={`${relativeDayLabel(next.date, now.date)}: ${next.start} ${next.course} · ${next.room}`}
      action={
        <TextLink size="sm" iconEnd={ArrowRight} onClick={() => onOpenLesson(next)}>
          Naar volgende les
        </TextLink>
      }
      onClose={onClose}
    />
  )
}
