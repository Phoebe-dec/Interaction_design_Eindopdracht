import { Fragment } from 'react'
import { StatusBadge } from '~/components/ui/StatusBadge'
import { PASS_MARK, type ScoreYear } from '~/data/scores'
import { formatHours } from '~/lib/time'

type ScoreTableProps = {
  years: ScoreYear[]
}

/** Samenvatting van een academiejaar voor de grijze groepsrij */
export function yearSummary(year: ScoreYear) {
  const credits = year.rows.reduce((sum, row) => sum + row.credits, 0)
  const scored = year.rows.filter((row) => row.score !== undefined)
  const passed = scored.filter((row) => row.score! >= PASS_MARK)
  const weight = scored.reduce((sum, row) => sum + row.weight, 0)
  const average = weight > 0 ? scored.reduce((sum, row) => sum + row.score! * row.weight, 0) / weight : undefined
  return {
    credits,
    earnedCredits: passed.reduce((sum, row) => sum + row.credits, 0),
    passedCount: passed.length,
    average,
    finished: scored.length === year.rows.length,
  }
}

/** Tabel "Studievoortgang per opleidingsonderdeel", gegroepeerd per academiejaar. Figma: "Tabel/Kop" + "Tabel/Rij". */
export function ScoreTable({ years }: ScoreTableProps) {
  return (
    <table className="data-table score-table">
      <thead>
        <tr>
          <th scope="col">Academiejaar</th>
          <th scope="col">Semester</th>
          <th scope="col" className="data-table__number">Studiepunten</th>
          <th scope="col" className="data-table__number">Gewicht</th>
          <th scope="col">Opleidingsonderdeel</th>
          <th scope="col" className="data-table__number">Score</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {years.map((year) => {
          const summary = yearSummary(year)
          return (
            <Fragment key={year.year}>
              <tr className="data-table__group">
                <th scope="colgroup" colSpan={7}>
                  <div className="score-table__group">
                    <span className="score-table__group-title">Academiejaar {year.year}</span>
                    <span className="score-table__group-meta">
                      {summary.finished
                        ? `${summary.credits} SP · ${summary.passedCount} credits behaald · gemiddelde ${formatHours(summary.average ?? 0)}/20`
                        : `${summary.credits} SP ingeschreven · nog geen resultaten`}
                    </span>
                    <StatusBadge
                      label={summary.finished ? 'Afgerond' : 'Lopend'}
                      tone={summary.finished ? 'success' : 'info'}
                    />
                  </div>
                </th>
              </tr>
              {year.rows.map((row) => {
                const hasScore = row.score !== undefined
                const passed = hasScore && row.score! >= PASS_MARK
                return (
                  <tr key={row.course}>
                    <td>{year.year}</td>
                    <td>{row.semester}</td>
                    <td className="data-table__number">{row.credits}</td>
                    <td className="data-table__number">{row.weight}</td>
                    <td className="data-table__strong">{row.course}</td>
                    <td className={hasScore ? 'data-table__number data-table__strong' : 'data-table__number data-table__muted'}>
                      {hasScore ? `${row.score}/20` : '—'}
                    </td>
                    <td>
                      <StatusBadge
                        label={!hasScore ? 'Nog geen resultaat' : passed ? 'Credit behaald' : 'Geen credit'}
                        tone={!hasScore ? 'neutral' : passed ? 'success' : 'warning'}
                      />
                    </td>
                  </tr>
                )
              })}
            </Fragment>
          )
        })}
      </tbody>
    </table>
  )
}
