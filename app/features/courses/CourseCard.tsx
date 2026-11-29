import { ArrowRight, Clock, FileText, NotebookText } from 'lucide-react'
import { Badge } from '~/components/ui/Badge'
import { IconCircle } from '~/components/ui/IconCircle'
import { InfoRow } from '~/components/ui/InfoRow'
import { Panel } from '~/components/ui/Panel'
import { TextLink } from '~/components/ui/TextLink'
import { cx } from '~/lib/cx'

type CourseCardProps = {
  course: string
  /** "Lies Vandenberghe · 6 SP" */
  meta: string
  /** "Volgende les: vandaag 12:30 · C.105" of "Nu bezig · …" */
  lessonLine: string
  /** "2 opdrachten open", "1 opdracht te laat", … */
  deadlineLine: string
  /** Les van dit vak is nu bezig: groene rand + "NU BEZIG" */
  isNow?: boolean
  to: string
}

/** Kaart voor één vak op de Courses-pagina. Figma: "Kaart/Vak". */
export function CourseCard({ course, meta, lessonLine, deadlineLine, isNow = false, to }: CourseCardProps) {
  return (
    <Panel as="article" className={cx('course-card', 'clickable-card', isNow && 'course-card--now')}>
      <div className="course-card__head">
        <IconCircle icon={NotebookText} shape="square" tone={isNow ? 'primary' : 'neutral'} />
        {isNow && <Badge>Nu bezig</Badge>}
      </div>
      <div className="course-card__titles">
        <h2 className="course-card__title">{course}</h2>
        <p className="course-card__meta">{meta}</p>
      </div>
      <hr className="course-card__divider" />
      <InfoRow icon={Clock} value={lessonLine} />
      <InfoRow icon={FileText} value={deadlineLine} />
      <TextLink to={to} size="sm" iconEnd={ArrowRight} className="course-card__link stretched-link">
        Naar het vak
      </TextLink>
    </Panel>
  )
}
