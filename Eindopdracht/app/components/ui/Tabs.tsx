import type { LucideIcon } from 'lucide-react'
import { cx } from '~/lib/cx'
import { Icon } from './Icon'

type TabsProps<T extends string> = {
  /** icon: optioneel, enkel zichtbaar op mobiel (zie layout/mobile.css) */
  tabs: ReadonlyArray<{ value: T; label: string; icon?: LucideIcon }>
  value: T
  onChange: (value: T) => void
  label: string
}

/**
 * Tabbladen met een groene lijn onder het actieve tabblad. Figma: "Tab".
 * Met iconen: op mobiel tonen de niet-actieve tabbladen enkel hun icoon,
 * het actieve icoon + tekst. Zo passen ze naast elkaar zonder te scrollen.
 * De tekst blijft altijd in de HTML staan (toegankelijke naam).
 */
export function Tabs<T extends string>({ tabs, value, onChange, label }: TabsProps<T>) {
  const withIcons = tabs.some((tab) => tab.icon)

  return (
    <div role="tablist" aria-label={label} className={cx('tabs', withIcons && 'tabs--icons')}>
      {tabs.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            className={cx('tabs__tab', active && 'tabs__tab--active')}
            onClick={() => onChange(tab.value)}
          >
            {tab.icon && <Icon icon={tab.icon} size="lg" className="tabs__icon" />}
            <span className="tabs__label">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
