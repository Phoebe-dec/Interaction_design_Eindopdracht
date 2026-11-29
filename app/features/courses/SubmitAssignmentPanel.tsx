import { useState, type FormEvent } from 'react'
import { Banner } from '~/components/ui/Banner'
import { Button } from '~/components/ui/Button'
import { FileInput, formatExtensions } from '~/components/ui/FileInput'
import { FormField } from '~/components/ui/FormField'
import { TextInput } from '~/components/ui/Inputs'
import { SidePanel } from '~/components/ui/SidePanel'
import { formatShortDate } from '~/lib/date'
import type { Deadline } from '~/data/types'

type SubmitAssignmentPanelProps = {
  deadline: Deadline
  onSubmit: (file: string, link?: string) => void
  onClose: () => void
}

const isUrl = (value: string) => /^https?:\/\/\S+\.\S+/.test(value.trim())

/**
 * Opdracht indienen: bestand kiezen (enkel de extensie uit de beschrijving)
 * en, als de opdracht dat vraagt, een link.
 */
export function SubmitAssignmentPanel({ deadline, onSubmit, onClose }: SubmitAssignmentPanelProps) {
  const extensions = deadline.fileTypes ?? ['pdf']
  const [file, setFile] = useState<File | null>(null)
  const [link, setLink] = useState('')
  const [tried, setTried] = useState(false)

  const fileError = tried && !file ? `Kies een ${formatExtensions(extensions)}-bestand.` : undefined
  const linkError =
    tried && deadline.linkLabel && !isUrl(link) ? `Vul een geldige ${deadline.linkLabel} in (https://…).` : undefined

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setTried(true)
    if (!file || (deadline.linkLabel && !isUrl(link))) return
    onSubmit(file.name, deadline.linkLabel ? link.trim() : undefined)
  }

  return (
    <SidePanel title="Opdracht indienen" onClose={onClose}>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <Banner
          tone="info"
          title={deadline.title}
          text={`Deadline ${formatShortDate(deadline.date)} om ${deadline.time} · In te dienen: ${deadline.deliverable ?? formatExtensions(extensions)}`}
        />

        <FormField label="Bestand" error={fileError}>
          {({ id, describedBy }) => (
            <FileInput id={id} extensions={extensions} file={file} onChange={setFile} describedBy={describedBy} />
          )}
        </FormField>

        {deadline.linkLabel && (
          <FormField label={deadline.linkLabel} error={linkError}>
            {({ id, invalid, describedBy }) => (
              <TextInput
                id={id}
                type="url"
                inputMode="url"
                placeholder="https://"
                value={link}
                invalid={invalid}
                describedBy={describedBy}
                onChange={setLink}
              />
            )}
          </FormField>
        )}

        <div className="form__actions">
          <div className="button-row">
            <Button variant="secondary" onClick={onClose}>
              Annuleren
            </Button>
            <Button type="submit">Indienen</Button>
          </div>
        </div>
      </form>
    </SidePanel>
  )
}
