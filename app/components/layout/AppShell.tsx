import type { ReactNode } from 'react'

type AppShellProps = {
  nav: ReactNode
  children: ReactNode
  /** Rechterkolom (optioneel) */
  aside?: ReactNode
}

/** Pagina-raster: zijbalk | hoofdinhoud | rechterkolom. */
export function AppShell({ nav, children, aside }: AppShellProps) {
  return (
    <div className="app-shell">
      {nav}
      <main className="app-shell__main">{children}</main>
      {aside && <aside className="app-shell__aside">{aside}</aside>}
    </div>
  )
}
