import { useState, type FormEvent } from 'react'
import { SidePanel } from '~/components/ui/SidePanel'
import { FormField } from '~/components/ui/FormField'
import { DateInput, SelectInput, TextInput, TimeInput } from '~/components/ui/Inputs'
import { Banner } from '~/components/ui/Banner'
import { Button } from '~/components/ui/Button'
import { Checkbox } from '~/components/ui/Checkbox'
import { formatLongDate, formatShortDate } from '~/lib/date'
import { formatTimeRange, toMinutes } from '~/lib/time'
import type { Deadline, StudyBlock } from '~/data/types'
import { usePlanner } from '~/features/planner/PlannerContext'
import { findOverlap } from '~/features/planner/selectors'

/** Studieblok dat je aan het invullen bent (zonder id bij een nieuw blok) */
export type StudyBlockDraft = Omit<StudyBlock, 'id'> & { id?: string }

/** Standaardtitel voor een nieuw blok, bv. "Studeren: Data Analysis" */
export const defaultTitle = (linkedTo: string) => `Studeren: ${linkedTo.split(' – ')[0]}`

type StudyBlockFormPanelProps = {
  draft: StudyBlockDraft
  onDraftChange: (draft: StudyBlockDraft) => void
  /** Keuzes voor "Vak of opdracht" */
  options: string[]
  /** Deadline waarvoor je tijd plant (scherm 17) */
  forDeadline?: Deadline
  onSubmit: (draft: StudyBlockDraft) => void
  onDelete?: () => void
  onClose: () => void
}

/**
 * Formulier om een studieblok te plannen of te bewerken.
 * Waarschuwt als het blok overlapt met een les of ander studieblok.
 * Figma: "Paneel/Studieblok formulier" (07, 08, 11, 17).
 */
export function StudyBlockFormPanel({
  draft,
  onDraftChange,
  options,
  forDeadline,
  onSubmit,
  onDelete,
  onClose,
}: StudyBlockFormPanelProps) {
  const { state } = usePlanner()
  const [submitted, setSubmitted] = useState(false)
  const isEdit = Boolean(draft.id)

  const update = <K extends keyof StudyBlockDraft>(key: K, value: StudyBlockDraft[K]) => {
    const next = { ...draft, [key]: value }
    // Volgt de titel nog de standaardtekst? Pas hem dan mee aan met het vak
    if (key === 'linkedTo' && draft.title === defaultTitle(draft.linkedTo)) {
      next.title = defaultTitle(value as string)
    }
    onDraftChange(next)
  }

  // Validatie
  const titleError = submitted && !draft.title.trim() ? 'Geef je studieblok een titel' : undefined
  const timeError =
    toMinutes(draft.end) <= toMinutes(draft.start) ? 'Einde moet na het begin liggen' : undefined
  const overlap = timeError ? undefined : findOverlap(draft, state.lessons, state.blocks, draft.id)
  const canSave = !timeError

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    if (!draft.title.trim() || !canSave) return
    onSubmit({ ...draft, title: draft.title.trim() })
  }

  const submitLabel = overlap ? (isEdit ? 'Toch opslaan' : 'Toch plannen') : 'Opslaan'
  // Zorg dat de huidige waarde altijd in de keuzelijst staat
  const linkOptions = options.includes(draft.linkedTo) ? options : [draft.linkedTo, ...options]

  return (
    <SidePanel title={isEdit ? 'Studieblok bewerken' : 'Studieblok plannen'} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit} noValidate>
        {forDeadline && (
          <Banner
            tone="info"
            title={`Deadline: ${formatShortDate(forDeadline.date)} · ${forDeadline.time}`}
            text="Opdracht al ingevuld. Kies wanneer je eraan werkt."
          />
        )}

        <FormField label="Titel" error={titleError}>
          {(field) => (
            <TextInput
              {...field}
              value={draft.title}
              placeholder="Bv. Studeren: Data Analysis"
              onChange={(value) => update('title', value)}
            />
          )}
        </FormField>

        <FormField label="Vak of opdracht">
          {(field) => (
            <SelectInput
              {...field}
              value={draft.linkedTo}
              options={linkOptions}
              onChange={(value) => update('linkedTo', value)}
            />
          )}
        </FormField>

        <FormField label="Datum">
          {(field) => (
            <DateInput
              {...field}
              value={draft.date}
              display={formatLongDate(draft.date)}
              onChange={(value) => update('date', value)}
            />
          )}
        </FormField>

        <div className="form__row">
          <FormField label="Begin" error={overlap ? 'Overlapt' : undefined}>
            {(field) => <TimeInput {...field} value={draft.start} onChange={(value) => update('start', value)} />}
          </FormField>
          <FormField label="Einde" error={timeError ?? (overlap ? 'Overlapt' : undefined)}>
            {(field) => <TimeInput {...field} value={draft.end} onChange={(value) => update('end', value)} />}
          </FormField>
        </div>

        <FormField label="Plaats">
          {(field) => (
            <TextInput
              {...field}
              value={draft.location}
              placeholder="Bv. Bibliotheek"
              onChange={(value) => update('location', value)}
            />
          )}
        </FormField>

        {isEdit && (
          <Checkbox
            label="Markeer als gedaan"
            checked={draft.done}
            onChange={(checked) => update('done', checked)}
          />
        )}

        {overlap && (
          <Banner
            title={overlap.kind === 'lesson' ? 'Overlapt met een les' : 'Overlapt met een ander studieblok'}
            text={`${overlap.title}, ${formatTimeRange(overlap.start, overlap.end)} in ${overlap.place}. Kies een ander uur of plan het blok toch.`}
          />
        )}

        <div className="form__actions">
          <div className="button-row">
            <Button variant="secondary" onClick={onClose}>
              Annuleren
            </Button>
            <Button type="submit" disabled={!canSave}>
              {submitLabel}
            </Button>
          </div>
          {isEdit && onDelete && (
            <Button variant="danger" block onClick={onDelete}>
              Verwijderen
            </Button>
          )}
        </div>
      </form>
    </SidePanel>
  )
}
