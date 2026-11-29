import { useLayoutEffect, useRef, useState } from 'react'
import { cx } from '~/lib/cx'

type SegmentedControlProps<T extends string> = {
  options: readonly T[]
  value: T
  onChange: (value: T) => void
  label: string
  className?: string
}

type Thumb = { x: number; width: number }

/**
 * Schakelaar tussen een paar opties (Dag / Week / Maand). Figma: "Weergave".
 * Het witte pilletje is één element (.segmented__thumb) dat naar de gekozen
 * optie schuift.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: SegmentedControlProps<T>) {
  const groupRef = useRef<HTMLDivElement>(null)
  const [thumb, setThumb] = useState<Thumb | null>(null)

  useLayoutEffect(() => {
    const group = groupRef.current
    if (!group) return
    const measure = () => {
      const active = group.querySelector<HTMLElement>('[aria-checked="true"]')
      if (active) setThumb({ x: active.offsetLeft, width: active.offsetWidth })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    return () => observer.disconnect()
  }, [value])

  return (
    <div ref={groupRef} role="radiogroup" aria-label={label} className={cx('segmented', className)}>
      {thumb && (
        <span
          aria-hidden="true"
          className="segmented__thumb"
          style={{ width: thumb.width, transform: `translateX(${thumb.x}px)` }}
        />
      )}
      {options.map((option) => {
        const isActive = option === value
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={cx('segmented__option', isActive && 'segmented__option--active')}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
