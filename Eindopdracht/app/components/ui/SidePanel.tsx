import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { IconButton } from './IconButton'

type SidePanelProps = {
  /** Titel in de kop (bv. "Studieblok plannen") */
  title: string
  /** Toon de titel als klein label (bv. "LES · DETAIL") in plaats van als kop */
  titleStyle?: 'heading' | 'eyebrow'
  onClose: () => void
  children: ReactNode
}

/**
 * Paneel dat rechts over het scherm schuift, met een wazige achtergrond.
 * Sluiten met het kruisje, Escape of een klik naast het paneel.
 * Figma: "Overlay" + "Paneel/…".
 */
export function SidePanel({ title, titleStyle = 'heading', onClose, children }: SidePanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    // Focus het eerste invoerveld, anders het paneel zelf
    const first = panelRef.current?.querySelector<HTMLElement>('input, select, textarea')
    ;(first ?? panelRef.current)?.focus()

    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onCloseRef.current()
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [])

  return (
    <div className="side-panel" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panelRef}
        className="side-panel__panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
      >
        <header className="side-panel__header">
          {titleStyle === 'eyebrow' ? (
            <p className="side-panel__eyebrow">{title}</p>
          ) : (
            <h2 className="side-panel__title">{title}</h2>
          )}
          <IconButton icon={X} label="Sluiten" onClick={onClose} />
        </header>
        {children}
      </div>
    </div>
  )
}
