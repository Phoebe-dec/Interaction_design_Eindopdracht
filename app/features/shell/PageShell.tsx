import type { ReactNode } from 'react'
import { ArrowRight, Bell } from 'lucide-react'
import { useNavigate } from 'react-router'
import { AppShell } from '~/components/layout/AppShell'
import { SideNav } from '~/components/layout/SideNav'
import { Alert } from '~/components/ui/Alert'
import { Snackbar } from '~/components/ui/Snackbar'
import { TextLink } from '~/components/ui/TextLink'
import { usePlanner } from '~/features/planner/PlannerContext'
import { unreadCount } from '~/features/planner/selectors'

type PageShellProps = {
  children: ReactNode
  /** Rechterkolom (enkel op het dashboard) */
  aside?: ReactNode
  /**
   * Het dashboard toont snackbar en alert zelf (in de kalender).
   * Op de andere pagina's doet PageShell dat.
   */
  ownNotifications?: boolean
}

/**
 * AppShell + zijbalk met de gegevens uit de planner (teller inbox, profielfoto),
 * plus de snackbar en roostermelding op elke pagina.
 */
export function PageShell({ children, aside, ownNotifications = false }: PageShellProps) {
  const { state, dispatch } = usePlanner()
  const navigate = useNavigate()
  const { snackbar, alert } = state

  return (
    <>
      <AppShell
        nav={<SideNav unreadCount={unreadCount(state.messages)} avatar={state.settings.avatar} />}
        aside={aside}
      >
        {children}
      </AppShell>

      {!ownNotifications && snackbar && (
        <div className="page-notifications">
          <Snackbar
            key={snackbar.id}
            message={snackbar.message}
            actionLabel={snackbar.undo ? 'Ongedaan maken' : undefined}
            onAction={() => snackbar.undo && dispatch(snackbar.undo)}
          />
        </div>
      )}

      {!ownNotifications && alert && (
        <Alert
          icon={Bell}
          eyebrow="Nieuwe melding"
          time="Nu"
          title={alert.title}
          text={alert.text}
          action={
            <TextLink
              size="sm"
              iconEnd={ArrowRight}
              onClick={() => {
                dispatch({ type: 'alert/dismiss' })
                navigate('/inbox', { viewTransition: true })
              }}
            >
              Bekijk melding
            </TextLink>
          }
          onClose={() => dispatch({ type: 'alert/dismiss' })}
        />
      )}
    </>
  )
}
