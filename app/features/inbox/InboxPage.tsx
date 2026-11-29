import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '~/components/ui/Button'
import { PageHeader } from '~/components/ui/PageHeader'
import { Panel } from '~/components/ui/Panel'
import { Tabs } from '~/components/ui/Tabs'
import { usePlanner } from '~/features/planner/PlannerContext'
import { messageTime, sortedMessages, unreadCount } from '~/features/planner/selectors'
import { PageShell } from '~/features/shell/PageShell'
import { isMobile } from '~/lib/breakpoints'
import { InboxDetail } from './InboxDetail'
import { InboxItem } from './InboxItem'

type Filter = 'alles' | 'ongelezen'

/** Inbox (Figma 19, 19b, 19c): lijst met tabbladen, detail ernaast, verwijderen met ongedaan maken. */
export function InboxPage() {
  const { state, dispatch, now } = usePlanner()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<Filter>('alles')
  const [openId, setOpenId] = useState<string | null>(null)

  const unread = unreadCount(state.messages)
  const all = sortedMessages(state.messages)
  // Een geopende melding blijft in "Ongelezen" staan tot je ze sluit
  const shown = filter === 'alles' ? all : all.filter((m) => !m.read || m.id === openId)
  const open = state.messages.find((m) => m.id === openId)
  const openLesson = open?.lessonId ? state.lessons.find((l) => l.id === open.lessonId) : undefined

  const openMessage = (id: string) => {
    setOpenId(id)
    dispatch({ type: 'message/read', id })
    // Mobiel: de melding vervangt de lijst, dus spring terug naar boven
    if (isMobile()) window.scrollTo({ top: 0 })
  }

  return (
    <PageShell>
      <div className="page">
        <PageHeader
          subtitle={unread === 0 ? 'Geen ongelezen meldingen' : `${unread} ongelezen melding${unread > 1 ? 'en' : ''}`}
          title="Inbox"
          actions={
            <Button
              variant="secondary"
              disabled={unread === 0}
              onClick={() => dispatch({ type: 'messages/readAll' })}
            >
              Alles als gelezen markeren
            </Button>
          }
        />

        <div className="page__row">
          <Panel padding="lg" className="inbox-list">
            <Tabs
              label="Meldingen filteren"
              value={filter}
              onChange={setFilter}
              tabs={[
                { value: 'alles', label: 'Alles' },
                { value: 'ongelezen', label: `Ongelezen (${unread})` },
              ]}
            />
            {shown.length === 0 ? (
              <p className="inbox-list__empty">
                {filter === 'alles' ? 'Je inbox is leeg.' : 'Je hebt alles gelezen.'}
              </p>
            ) : (
              <ul className="inbox-list__items">
                {shown.map((message) => (
                  <InboxItem
                    key={message.id}
                    message={message}
                    time={messageTime(message, now)}
                    selected={message.id === openId}
                    onOpen={() => openMessage(message.id)}
                  />
                ))}
              </ul>
            )}
          </Panel>

          {open && (
            <InboxDetail
              message={open}
              time={messageTime(open, now)}
              lesson={openLesson}
              onClose={() => setOpenId(null)}
              onShowInCalendar={() => navigate('/', { viewTransition: true, state: { lessonId: open.lessonId } })}
              onDelete={() => {
                dispatch({ type: 'message/delete', id: open.id })
                setOpenId(null)
              }}
            />
          )}
        </div>
      </div>
    </PageShell>
  )
}
