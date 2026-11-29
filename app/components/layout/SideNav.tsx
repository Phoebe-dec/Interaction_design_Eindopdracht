import { useLayoutEffect, useRef, useState } from 'react'
import { Bell, ChartNoAxesColumn, GraduationCap, NotebookText } from 'lucide-react'
import { NavLink, useLocation } from 'react-router'
import { cx } from '~/lib/cx'
import { Icon } from '../ui/Icon'
import { Avatar } from '../ui/Avatar'
import { NavItem } from './NavItem'

type SideNavProps = {
  unreadCount?: number
  /** Profielfoto */
  avatar?: string
}

/** Welke vorm de schuivende indicator aanneemt */
type IndicatorKind = 'logo' | 'item' | 'profile'

type IndicatorState = {
  kind: IndicatorKind
  x: number
  y: number
  width: number
  height: number
}

/**
 * De zijbalk wordt per pagina opnieuw gemount. We onthouden waar de indicator
 * stond, zodat hij vanaf daar naar het nieuwe actieve item kan schuiven.
 */
let lastIndicator: IndicatorState | null = null

/**
 * Verticale navigatiebalk links. Figma: "Navigatie".
 * De actieve achtergrond is één element (.side-nav__indicator) dat naar het
 * actieve item schuift en onderweg van vorm/kleur verandert:
 * groen vlak (logo) → licht groen vlak (item) → ring (profiel).
 */
export function SideNav({ unreadCount = 0, avatar = '/images/avatar.jpg' }: SideNavProps) {
  const { pathname } = useLocation()
  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const [indicator, setIndicator] = useState<IndicatorState | null>(lastIndicator)
  const [hidden, setHidden] = useState(false)

  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const measure = () => {
      // NavLink zet aria-current="page" op het actieve item
      const active = nav.querySelector<HTMLElement>('[data-nav-target][aria-current="page"]')
      setHidden(!active)
      if (!active) return
      // Exacte posities (met kommagetallen) t.o.v. de binnenkant van de balk.
      // offsetLeft/offsetTop ronden af; op mobiel (items verdeeld met
      // space-between, balk met een rand) stond de ring dan net naast het item.
      const navRect = nav.getBoundingClientRect()
      const rect = active.getBoundingClientRect()
      const next: IndicatorState = {
        kind: active.dataset.navTarget as IndicatorKind,
        x: rect.left - navRect.left - nav.clientLeft,
        y: rect.top - navRect.top - nav.clientTop,
        width: rect.width,
        height: rect.height,
      }
      lastIndicator = next
      setIndicator(next)
    }

    // Eerst de oude positie laten berekenen, zodat de stap naar de nieuwe
    // positie als CSS-transition afgespeeld wordt (en niet verspringt).
    indicatorRef.current?.getBoundingClientRect()
    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <nav ref={navRef} className="side-nav" aria-label="Hoofdnavigatie">
      {indicator && (
        <span
          ref={indicatorRef}
          aria-hidden="true"
          className={cx('side-nav__indicator', `side-nav__indicator--${indicator.kind}`, hidden && 'is-hidden')}
          style={{
            width: indicator.width,
            height: indicator.height,
            transform: `translate(${indicator.x}px, ${indicator.y}px)`,
          }}
        />
      )}

      <NavLink to="/" end viewTransition data-nav-target="logo" className="side-nav__logo" aria-label="Dashboard">
        <Icon icon={GraduationCap} size="xl" />
      </NavLink>

      <div className="side-nav__items">
        <NavItem to="/courses" icon={NotebookText} label="Courses" />
        <NavItem to="/studietijd" icon={ChartNoAxesColumn} label="Studietijd" />
        <NavItem to="/inbox" icon={Bell} label="Inbox" count={unreadCount} />
      </div>

      <NavLink
        to="/profiel"
        viewTransition
        data-nav-target="profile"
        aria-label="Profiel"
        className={({ isActive }) => cx('side-nav__profile', isActive && 'side-nav__profile--active')}
      >
        <Avatar src={avatar} alt="" />
      </NavLink>
    </nav>
  )
}
