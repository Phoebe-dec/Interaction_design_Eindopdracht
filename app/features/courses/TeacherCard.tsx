import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'

type TeacherCardProps = {
  name: string
  officeHours: string
}

/** "Lies Vandenberghe" → "LV" */
const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .filter((letter) => letter === letter.toUpperCase())
    .slice(0, 2)
    .join('')

/** Kaart "Docent" met initialen en spreekuur. Figma: "Docent". */
export function TeacherCard({ name, officeHours }: TeacherCardProps) {
  return (
    <Panel padding="lg" className="page-card">
      <PanelHeader title="Docent" />
      <div className="teacher-card">
        <span className="teacher-card__initials" aria-hidden="true">
          {initials(name)}
        </span>
        <div className="teacher-card__text">
          <p className="teacher-card__name">{name}</p>
          <p className="teacher-card__hours">{officeHours}</p>
        </div>
      </div>
    </Panel>
  )
}
