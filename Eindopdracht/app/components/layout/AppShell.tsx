import type { ReactNode } from 'react'
import { cx } from '~/lib/cx'

type AppShellProps = {
  nav: ReactNode
  children: ReactNode
  /** Rechterkolom (optioneel) */
  aside?: ReactNode
}

/** Pagina-raster: zijbalk | hoofdinhoud | rechterkolom. */
export function AppShell({ nav, children, aside }: AppShellProps) {
  return (
    <div className={cx('app-shell', !aside && 'app-shell--no-aside')}>
      {nav}
      <main className="app-shell__main">{children}</main>
      {aside && <aside className="app-shell__aside">{aside}</aside>}
    </div>
  )
}
