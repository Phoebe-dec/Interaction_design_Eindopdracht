import type { LucideIcon } from 'lucide-react'
import { Icon } from '~/components/ui/Icon'

type ProfileFieldProps = {
  icon: LucideIcon
  label: string
  value: string
}

/** Icoon + label (vaste breedte) + waarde. Figma: "Gegeven – …". */
export function ProfileField({ icon, label, value }: ProfileFieldProps) {
  return (
    <div className="profile-field">
      <Icon icon={icon} size="md" className="profile-field__icon" />
      <dt className="profile-field__label">{label}</dt>
      <dd className="profile-field__value">{value}</dd>
    </div>
  )
}
