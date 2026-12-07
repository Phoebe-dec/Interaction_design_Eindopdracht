import { useRef } from 'react'
import { Pencil } from 'lucide-react'
import { Link } from 'react-router'
import { Avatar } from '~/components/ui/Avatar'
import { Icon } from '~/components/ui/Icon'

type ProfileHeroProps = {
  name: string
  tagline: string
  avatar: string
  /** Nieuwe foto gekozen (object-URL) */
  onAvatarChange: (src: string) => void
}

/** Groene profielkaart met foto, naam en links. Figma: "Profielkaart". */
export function ProfileHero({ name, tagline, avatar, onAvatarChange }: ProfileHeroProps) {
  const fileRef = useRef<HTMLInputElement>(null)

  return (
    <section className="profile-hero" aria-labelledby="profile-name">
      <div className="profile-hero__photo">
        <Avatar src={avatar} alt={`Profielfoto van ${name}`} size="xl" />
        <button
          type="button"
          className="profile-hero__photo-button"
          aria-label="Profielfoto wijzigen"
          onClick={() => fileRef.current?.click()}
        >
          <Icon icon={Pencil} size="md" />
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="visually-hidden"
          tabIndex={-1}
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (file) onAvatarChange(URL.createObjectURL(file))
            event.target.value = ''
          }}
        />
      </div>

      <div className="profile-hero__info">
        <p className="profile-hero__eyebrow">Mijn profiel</p>
        <h1 id="profile-name" className="profile-hero__name">
          {name}
        </h1>
        <p className="profile-hero__tagline">{tagline}</p>
        <div className="profile-hero__links">
          <Link viewTransition to="/profiel/scores" className="button button--secondary">
            Voorlopig behaalde scores
          </Link>
        </div>
      </div>
    </section>
  )
}
