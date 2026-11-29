import { Download, FileText, type LucideIcon } from 'lucide-react'
import { Button } from '~/components/ui/Button'
import { IconCircle } from '~/components/ui/IconCircle'
import { ListRow } from '~/components/ui/ListRow'
import { Panel } from '~/components/ui/Panel'

type ModuleSectionProps = {
  icon: LucideIcon
  /** "Theorie" of "Labo" */
  title: string
  text: string
  /** Kopje boven de lijst, bv. "Onderwerpen" of "Opdracht" */
  listTitle: string
  items: string[]
  /** Genummerde lijst (stappen) of opsomming (onderwerpen) */
  numbered?: boolean
  /** "Resultaat: …" onderaan (labo) */
  result?: string
  /** Document om te downloaden */
  documentName: string
  onDownload: () => void
}

/** Theorie- of labo-gedeelte op de modulepagina, met een document om te downloaden. */
export function ModuleSection({
  icon,
  title,
  text,
  listTitle,
  items,
  numbered = false,
  result,
  documentName,
  onDownload,
}: ModuleSectionProps) {
  const List = numbered ? 'ol' : 'ul'

  return (
    <Panel as="section" padding="lg" className="page-card module-section" aria-label={title}>
      <header className="module-section__head">
        <IconCircle icon={icon} shape="square" tone="primary" />
        <h2 className="module-section__title">{title}</h2>
      </header>

      <p className="course-page__text">{text}</p>

      {items.length > 0 && (
        <div className="module-section__list">
          <p className="course-page__section">{listTitle}</p>
          <List className={numbered ? 'module-section__steps' : 'course-page__goals'}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </List>
        </div>
      )}

      {result && (
        <p className="module-section__result">
          <strong>Resultaat:</strong> {result}
        </p>
      )}

      <ul className="list">
        <ListRow
          leading={<IconCircle icon={FileText} />}
          title={documentName}
          meta="Tekstdocument (.txt)"
          trailing={
            <Button variant="secondary" icon={Download} onClick={onDownload}>
              Downloaden
            </Button>
          }
        />
      </ul>
    </Panel>
  )
}
