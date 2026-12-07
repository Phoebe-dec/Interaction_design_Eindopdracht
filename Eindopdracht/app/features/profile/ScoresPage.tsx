import { Link } from 'react-router'
import { NumberTile } from '~/components/ui/NumberTile'
import { PageHeader } from '~/components/ui/PageHeader'
import { Panel } from '~/components/ui/Panel'
import { PanelHeader } from '~/components/ui/PanelHeader'
import { scoreYears } from '~/data/scores'
import { user } from '~/data/seed'
import { formatHours } from '~/lib/time'
import { PageShell } from '~/features/shell/PageShell'
import { ScoreTable, yearSummary } from './ScoreTable'

/** Mijn contract & voorlopige scores (Figma 20b). */
export function ScoresPage() {
  const [current, previous] = scoreYears
  const now = yearSummary(current)
  const last = previous ? yearSummary(previous) : undefined
  const { programme, earnedBefore, enrolled } = user.credits

  return (
    <PageShell>
      <div className="page page--body-scroll">
        <PageHeader
          subtitle={`Profiel · Bachelor ${user.programme}`}
          title="Mijn contract & voorlopige scores"
          actions={
            <Link viewTransition to="/profiel" className="button button--secondary">
              Terug naar profiel
            </Link>
          }
        />

        <ul className="page__row page__row--stretch">
          {previous && last && (
            <>
              <NumberTile
                as="li"
                size="md"
                tone="primary"
                value={`${last.earnedCredits} / ${last.credits} SP`}
                label={`Credits behaald in ${previous.year}`}
              />
              <NumberTile
                as="li"
                size="md"
                tone="card"
                value={`${formatHours(last.average ?? 0)} / 20`}
                label={`Gemiddelde score ${previous.year}`}
              />
            </>
          )}
          <NumberTile
            as="li"
            size="md"
            tone="card"
            value={`${now.credits} SP`}
            label={`Ingeschreven in ${current.year} (contract)`}
          />
          <NumberTile
            as="li"
            size="md"
            tone="card"
            value={`${earnedBefore + enrolled} / ${programme} SP`}
            label="Totaal in de opleiding"
          />
        </ul>

        <Panel padding="lg" className="page-card">
          <PanelHeader
            size="lg"
            title="Studievoortgang per opleidingsonderdeel"
            subtitle="Voorlopige scores op 20 – onder voorbehoud van deliberatie"
          />
          <div className="scores-page__table">
            <ScoreTable years={scoreYears} />
          </div>
        </Panel>
      </div>
    </PageShell>
  )
}
