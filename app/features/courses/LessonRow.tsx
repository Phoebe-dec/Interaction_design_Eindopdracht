import { Badge } from '~/components/ui/Badge'
import { DateBlock } from '~/components/ui/DateBlock'
import { ListRow } from '~/components/ui/ListRow'
import { dayOfMonth, dayShort } from '~/lib/date'
import { formatTimeRange } from '~/lib/time'
import type { Lesson } from '~/data/types'

type LessonRowProps = {
  lesson: Lesson
  /** Naam van de les, bv. "Hoorcollege + werksessie" */
  title: string
  /** Les is nu bezig: groen datumblokje, grijze rij en "NU" */
  isNow?: boolean
}

/** Les in "Volgende lessen" op de vakpagina. Figma: "Les". */
export function LessonRow({ lesson, title, isNow = false }: LessonRowProps) {
  const place = lesson.status === 'online' ? 'Online · Teams' : `${lesson.room} · ${lesson.campus}`
  return (
    <ListRow
      variant={isNow ? 'filled' : 'outline'}
      leading={
        <DateBlock
          day={dayShort(lesson.date)}
          date={dayOfMonth(lesson.date)}
          surface="low"
          tone="subtle"
          highlight={isNow}
        />
      }
      title={title}
      meta={`${formatTimeRange(lesson.start, lesson.end)} · ${place}`}
      trailing={isNow ? <Badge>Nu</Badge> : undefined}
    />
  )
}
