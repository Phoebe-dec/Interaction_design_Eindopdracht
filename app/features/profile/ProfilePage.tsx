import { Building2, Info, Mail, NotebookText, User } from 'lucide-react'
import { Button } from '~/components/ui/Button'
import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import { Stepper } from '~/components/ui/Stepper'
import { Switch } from '~/components/ui/Switch'
import { user } from '~/data/seed'
import type { Settings } from '~/data/types'
import { usePlanner } from '~/features/planner/PlannerContext'
import { PageShell } from '~/features/shell/PageShell'
import { usePrefersDark } from '~/lib/usePrefersDark'
import { NumberTile } from '~/components/ui/NumberTile'
import { ProfileField } from './ProfileField'
import { ProfileHero } from './ProfileHero'
import { SettingRow } from './SettingRow'

type ToggleKey = 'darkMode' | 'rosterAlerts' | 'deadlineReminders' | 'suggestBlocks'

const toggles: Array<{ key: ToggleKey; title: string; description: string }> = [
  { key: 'darkMode', title: 'Darkmode', description: 'Donkere kleuren, rustiger voor je ogen ’s avonds. Volgt standaard je systeem' },
  { key: 'rosterAlerts', title: 'Roosterwijzigingen', description: 'Melding bij lokaal- of uurwijziging' },
  { key: 'deadlineReminders', title: 'Deadline-herinneringen', description: '2 dagen en 1 dag op voorhand' },
  { key: 'suggestBlocks', title: 'Studieblokken voorstellen', description: 'Vrije momenten tonen in je kalender' },
]

/** Profiel (Figma 20): gegevens, studiepunten en instellingen. */
export function ProfilePage() {
  const { state, dispatch } = usePlanner()
  const { settings } = state
  const prefersDark = usePrefersDark()
  const update = (changes: Partial<Settings>) => dispatch({ type: 'settings/update', settings: changes })
  const { programme, earnedBefore, enrolled } = user.credits

  return (
    <PageShell>
      <div className="page page--body-scroll">
        <ProfileHero
          name={user.firstName}
          tagline={user.tagline}
          avatar={settings.avatar}
          onAvatarChange={(avatar) => update({ avatar })}
        />

        <div className="page__row">
          <div className="profile-page__column">
            <Panel padding="lg" className="page-card">
              <PanelHeader title="Mijn gegevens" size="lg" />
              <dl className="profile-page__fields">
                <ProfileField icon={User} label="Naam" value={user.firstName} />
                <ProfileField icon={Info} label="Studentnummer" value={user.studentNumber} />
                <ProfileField icon={Mail} label="E-mail" value={user.email} />
                <ProfileField icon={Building2} label="Campus" value={user.campus} />
                <ProfileField icon={NotebookText} label="Opleiding" value={user.programme} />
              </dl>
            </Panel>

            <Panel padding="lg" className="page-card">
              <PanelHeader
                title="Studiepunten"
                subtitle={`Stand van je opleiding (${programme} SP)`}
                size="lg"
              />
              <ul className="profile-page__credits">
                <NumberTile as="li" value={programme} label="Studiepunten van de opleiding" />
                <NumberTile as="li" value={earnedBefore} label={`Verworven vóór ${user.academicYear}`} />
                <NumberTile as="li" value={enrolled} label={`Ingeschreven ${user.academicYear} (referentie inschrijving)`} />
                <NumberTile as="li" value={earnedBefore + enrolled} label="Totaal studiepunten" tone="primary" />
              </ul>
            </Panel>
          </div>

          <div className="profile-page__column profile-page__column--side">
            <Panel padding="lg" className="page-card">
              <PanelHeader title="Instellingen" size="lg" />
              <SettingRow
                boxed
                title="Studietijd-doel per week"
                description="Aantal uren dat je zelf wil studeren"
                control={
                  <Stepper
                    label="Studietijd-doel per week"
                    value={settings.weeklyGoal}
                    min={1}
                    max={40}
                    unit="u"
                    onChange={(weeklyGoal) => update({ weeklyGoal })}
                  />
                }
              />
              {toggles.map((toggle) => (
                <SettingRow
                  key={toggle.key}
                  title={toggle.title}
                  description={toggle.description}
                  control={
                    <Switch
                      label={toggle.title}
                      checked={settings[toggle.key] ?? prefersDark}
                      onChange={(checked) => update({ [toggle.key]: checked })}
                    />
                  }
                />
              ))}
            </Panel>
            <Button
              variant="danger"
              block
              onClick={() => dispatch({ type: 'snackbar/show', message: 'Afmelden kan niet in deze demo' })}
            >
              Afmelden
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
