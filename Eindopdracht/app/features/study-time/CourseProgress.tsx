import { ProgressBar } from '~/components/ui/ProgressBar'
import { formatHours } from '~/lib/time'

type CourseProgressProps = {
  course: string
  studied: number
  planned: number
}

/** Vak + "3 / 3 u" + voortgangsbalk. Figma: "Per vak". */
export function CourseProgress({ course, studied, planned }: CourseProgressProps) {
  return (
    <li className="course-progress">
      <div className="course-progress__head">
        <span className="course-progress__course">{course}</span>
        <span className="course-progress__hours">
          {formatHours(studied)} / {formatHours(planned)} u
        </span>
      </div>
      <ProgressBar
        value={studied}
        max={planned}
        label={`${course}: ${formatHours(studied)} van ${formatHours(planned)} uur gestudeerd`}
      />
    </li>
  )
}
