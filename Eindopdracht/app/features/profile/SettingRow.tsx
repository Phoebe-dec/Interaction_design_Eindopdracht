import type { ReactNode } from 'react'
import { cx } from '~/lib/cx'

type SettingRowProps = {
  title: string
  description: string
  /** Schakelaar of stepper rechts */
  control: ReactNode
  /** In een grijs vlak (studietijd-doel) */
  boxed?: boolean
}

/** Instelling met uitleg en een bediening rechts. Figma: "Instelling – …". */
export function SettingRow({ title, description, control, boxed = false }: SettingRowProps) {
  return (
    <div className={cx('setting-row', boxed && 'setting-row--boxed')}>
      <div className="setting-row__text">
        <p className="setting-row__title">{title}</p>
        <p className="setting-row__description">{description}</p>
      </div>
      {control}
    </div>
  )
}
