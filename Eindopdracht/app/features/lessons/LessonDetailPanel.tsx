import { Building2, Clock, MapPin, User } from 'lucide-react'
import { Link } from 'react-router'
import { SidePanel } from '~/components/ui/SidePanel'
import { Banner } from '~/components/ui/Banner'
import { InfoRow } from '~/components/ui/InfoRow'
import { formatShortDate } from '~/lib/date'
import { formatTimeRange } from '~/lib/time'
import type { Lesson } from '~/data/types'

type LessonDetailPanelProps = {
  lesson: Lesson
  onClose: () => void
}

const courseSlug = (course: string) => course.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/** Wat er veranderd is, als banner bovenaan */
function ChangeBanner({ lesson }: { lesson: Lesson }) {
  switch (lesson.status) {
    case 'gewijzigd':
      return (
        <Banner
          title="Lokaal gewijzigd"
          text={`Deze les gaat door in ${lesson.room} in plaats van ${lesson.previousRoom}.`}
        />
      )
    case 'vervalt':
      return <Banner title="Les vervalt" text="Deze les gaat niet door. Je hoeft niet naar de campus te komen." />
    case 'online':
      return <Banner tone="info" title="Online les" text="Deze les gaat online door via Teams." />
    default:
      return null
  }
}

/** Zijpaneel met de details van een les. Figma: "Paneel/Les detail" (04 + 06). */
export function LessonDetailPanel({ lesson, onClose }: LessonDetailPanelProps) {
  const onCampus = lesson.status === 'normaal' || lesson.status === 'gewijzigd'
  const routeUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lesson.campus)}`

  return (
    <SidePanel title="Les · detail" titleStyle="eyebrow" onClose={onClose}>
      <h2 className="lesson-detail__title">{lesson.course}</h2>
      <ChangeBanner lesson={lesson} />

      <div className="info-list">
        <InfoRow
          icon={Clock}
          label="Wanneer"
          value={`${formatShortDate(lesson.date)} · ${formatTimeRange(lesson.start, lesson.end)}`}
        />
        <InfoRow
          icon={MapPin}
          label={lesson.status === 'online' ? 'Waar' : 'Lokaal'}
          value={lesson.room}
          highlight={lesson.status === 'gewijzigd'}
          note={lesson.previousRoom ? `was ${lesson.previousRoom}` : undefined}
        />
        {onCampus && <InfoRow icon={Building2} label="Campus" value={lesson.campus} />}
        <InfoRow icon={User} label="Docent" value={lesson.teacher} />
      </div>

      <div className="form__actions">
        {onCampus && (
          <a className="button button--primary button--block" href={routeUrl} target="_blank" rel="noreferrer">
            Route naar lokaal
          </a>
        )}
        <Link viewTransition className="button button--secondary button--block" to={`/courses/${courseSlug(lesson.course)}`}>
          Naar het vak
        </Link>
      </div>
    </SidePanel>
  )
}
