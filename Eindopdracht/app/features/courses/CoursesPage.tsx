import { PageHeader } from '~/components/ui/PageHeader'
import { COURSE_CREDITS, courses, user } from '~/data/seed'
import { courseSlug } from '~/data/courseDetails'
import { usePlanner } from '~/features/planner/PlannerContext'
import { courseSummary } from '~/features/planner/selectors'
import { PageShell } from '~/features/shell/PageShell'
import { CourseCard } from './CourseCard'

/** Courses – mijn vakken (Figma 15). Het vak dat nu bezig is staat eerst. */
export function CoursesPage() {
  const { state, now } = usePlanner()
  const summaries = courses
    .map((course) => courseSummary(course, state.lessons, state.deadlines, now))
    .sort((a, b) => Number(b.isNow) - Number(a.isNow))

  return (
    <PageShell>
      <div className="page">
        <PageHeader subtitle={`Academiejaar ${user.academicYear}`} title="Mijn vakken" />
        <div className="course-grid">
          {summaries.map((summary) => (
            <CourseCard
              key={summary.course}
              course={summary.course}
              meta={[summary.teacher, `${COURSE_CREDITS} SP`].filter(Boolean).join(' · ')}
              lessonLine={summary.lessonLine}
              deadlineLine={summary.deadlineLine}
              isNow={summary.isNow}
              to={`/courses/${courseSlug(summary.course)}`}
            />
          ))}
        </div>
      </div>
    </PageShell>
  )
}
