import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '~/lib/cx'

export type AnchorRect = { top: number; left: number; right: number; bottom: number }

type PopoverProps = {
  /** Positie van het element waarop geklikt werd */
  anchor: AnchorRect
  /** Voorkeurskant; valt terug op de andere kant als er geen plaats is */
  placement?: 'right' | 'bottom'
  label: string
  onClose: () => void
  children: ReactNode
  className?: string
}

const GAP = 8
const MARGIN = 16

/** Bewaar de positie van een aangeklikt element voor een popover. */
export const anchorFrom = (el: Element): AnchorRect => {
  const { top, left, right, bottom } = el.getBoundingClientRect()
  return { top, left, right, bottom }
}

/**
 * Zwevend kaartje naast een element. Sluit bij klik erbuiten of Escape.
 * Figma: "Popover/Studieblok", "Popover/Deadline".
 */
export function Popover({ anchor, placement = 'right', label, onClose, children, className }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null)

  // Bereken de positie zodra we de grootte van het kaartje kennen
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const { width, height } = el.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    let top: number
    let left: number

    if (placement === 'bottom') {
      top = anchor.bottom + GAP
      left = anchor.left
      if (top + height > vh - MARGIN) top = anchor.top - GAP - height
    } else {
      left = anchor.right + GAP
      if (left + width > vw - MARGIN) left = anchor.left - GAP - width
      top = anchor.top
    }
    top = Math.min(Math.max(top, MARGIN), vh - height - MARGIN)
    left = Math.min(Math.max(left, MARGIN), vw - width - MARGIN)
    setPosition({ top, left })
  }, [anchor, placement])

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onCloseRef.current()
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) onCloseRef.current()
    }
    // Het kaartje staat vast op het scherm (position: fixed). Scrolt de pagina
    // of een lijst, dan hoort het niet meer bij zijn element: sluit het.
    // capture: ook scrollen in een lijst (bv. Indienen) telt mee.
    const onScroll = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) onCloseRef.current()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    // Wacht één tick zodat de klik die het kaartje opende het niet meteen sluit
    const timer = setTimeout(() => document.addEventListener('pointerdown', onPointer), 0)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('scroll', onScroll, { capture: true })
    }
  }, [])

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className={cx('popover', className)}
      style={position ?? { visibility: 'hidden', top: 0, left: 0 }}
    >
      {children}
    </div>
  )
}
