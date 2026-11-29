import { useRef, useState } from 'react'
import { FileText, Upload, X } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'
import { IconButton } from './IconButton'

type FileInputProps = {
  id?: string
  /** Toegelaten extensies zonder punt, bv. ["pdf"] */
  extensions: string[]
  file: File | null
  onChange: (file: File | null) => void
  describedBy?: string
}

/** ".pdf" of ".pdf of .zip" */
export const formatExtensions = (extensions: string[]) =>
  extensions.map((ext) => `.${ext}`).join(' of ')

const hasExtension = (name: string, extensions: string[]) =>
  extensions.some((ext) => name.toLowerCase().endsWith(`.${ext.toLowerCase()}`))

/**
 * Bestand kiezen (klikken of slepen). Aanvaardt enkel de opgegeven extensies:
 * de bestandskiezer filtert al, en een gesleept bestand wordt ook gecontroleerd.
 */
export function FileInput({ id, extensions, file, onChange, describedBy }: FileInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const allowed = formatExtensions(extensions)

  const pick = (picked: File | undefined) => {
    if (!picked) return
    if (!hasExtension(picked.name, extensions)) {
      setError(`"${picked.name}" kan niet: enkel ${allowed} is toegelaten.`)
      onChange(null)
      return
    }
    setError(null)
    onChange(picked)
  }

  if (file) {
    return (
      <div className="file-input file-input--chosen">
        <Icon icon={FileText} size="lg" className="file-input__icon" />
        <span className="file-input__name">{file.name}</span>
        <IconButton icon={X} size="sm" label="Bestand verwijderen" onClick={() => onChange(null)} />
      </div>
    )
  }

  return (
    <div>
      <label
        htmlFor={id}
        className={cx('file-input', dragging && 'file-input--dragging', error && 'file-input--invalid')}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          pick(event.dataTransfer.files[0])
        }}
      >
        <Icon icon={Upload} size="lg" className="file-input__icon" />
        <span className="file-input__text">
          <span className="file-input__title">Kies een bestand of sleep het hierheen</span>
          <span className="file-input__hint">Enkel {allowed}</span>
        </span>
      </label>
      <input
        ref={inputRef}
        id={id}
        type="file"
        className="visually-hidden"
        accept={extensions.map((ext) => `.${ext}`).join(',')}
        aria-describedby={describedBy}
        onChange={(event) => {
          pick(event.target.files?.[0])
          event.target.value = ''
        }}
      />
      {error && (
        <p className="form-field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
