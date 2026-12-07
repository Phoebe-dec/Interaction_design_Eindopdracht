import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router'
import { ArrowRight, Bell } from 'lucide-react'
import { PageShell } from '~/features/shell/PageShell'
import { Alert } from '~/components/ui/Alert'
import { Snackbar } from '~/components/ui/Snackbar'
import { TextLink } from '~/components/ui/TextLink'
import { anchorFrom, type AnchorRect } from '~/components/ui/Popover'
import {
  addDays,
  addMonths,
  dayOfMonth,
  dayShort,
  formatLongDate,
  formatRange,
  formatTitleDate,
  greeting,
  monthGridDays,
  monthLong,
  parseDate,
  toISODate,
  weekDays,
  weekNumber,
  year,
  type ISODate,
} from '~/lib/date'
import { fromMinutes, toMinutes } from '~/lib/time'
import { courses, deadlineLabel, user } from '~/data/seed'
import type { CalendarFilters, CalendarView, Deadline, Lesson } from '~/data/types'
import { usePlanner } from '~/features/planner/PlannerContext'
import { describeChange, rosterChangesBetween, suggestSlot } from '~/features/planner/selectors'
import { CalendarPanel } from '~/features/calendar/CalendarPanel'
import { TimeGrid } from '~/features/calendar/TimeGrid'
import { MonthGrid } from '~/features/calendar/MonthGrid'
import {
  toGridDays,
  toGridDeadlines,
  toGridItems,
  toMonthItems,
} from '~/features/calendar/calendarData'
import type { GridItem } from '~/features/calendar/types'
import { DeadlinesPanel } from '~/features/deadlines/DeadlinesPanel'
import { DeadlinePopover } from '~/features/deadlines/DeadlinePopover'
import { StudyTimePanel } from '~/features/study-time/StudyTimePanel'
import { LessonDetailPanel } from '~/features/lessons/LessonDetailPanel'
import { StudyBlockPopover } from '~/features/study-blocks/StudyBlockPopover'
import {
  defaultTitle,
  StudyBlockFormPanel,
  type StudyBlockDraft,
} from '~/features/study-blocks/StudyBlockFormPanel'
import { NowToast } from '~/features/notifications/NowToast'
import { calendarTransition } from '~/lib/calendarTransition'
import { isPhoneWidth } from '~/lib/breakpoints'

/** Wat er over het dashboard open staat */
type Overlay =
  | { type: 'lesson'; id: string }
  | { type: 'block'; id: string; anchor: AnchorRect }
  | { type: 'deadline'; id: string; anchor: AnchorRect }
  | { type: 'form'; draft: StudyBlockDraft; deadlineId?: string }

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/**
 * Het dashboard: kalender (dag / week / maand), rechterkolom en alle
 * panelen, popovers en meldingen uit de Figma-schermen 01 t.e.m. 17.
 */
export function Dashboard({ initialView = 'Week' }: { initialView?: CalendarView }) {
  const { state, dispatch, now } = usePlanner()
  // Gsm: 'Dag' (bepaald op de server, zie routes/home.tsx), anders 'Week'
  const [view, setView] = useState<CalendarView>(initialView)
  // Vanuit de inbox ("Bekijk in de kalender"): open meteen die les
  const { state: locationState } = useLocation() as {
    state: { lessonId?: string; planDeadlineId?: string } | null
  }
  const linkedLesson = state.lessons.find((l) => l.id === locationState?.lessonId)
  const [cursor, setCursor] = useState<ISODate>(linkedLesson?.date ?? now.date)
  const [filters, setFilters] = useState<CalendarFilters>({ lessen: true, deadlines: true, planning: true })
  const [toastOpen, setToastOpen] = useState(true)
  const [dismissedBanner, setDismissedBanner] = useState<string | null>(null)
  const [overlay, setOverlay] = useState<Overlay | null>(
    linkedLesson ? { type: 'lesson', id: linkedLesson.id } : null,
  )
  const closeOverlay = useCallback(() => setOverlay(null), [])

  // Vangnet als de user agent niet als gsm herkend werd, maar het scherm
  // wel gsm-breed is (bv. smal browservenster). useLayoutEffect: bij het
  // navigeren binnen de app gebeurt de wissel vóór de browser tekent.
  useLayoutEffect(() => {
    if (isPhoneWidth()) setView('Dag')
  }, [])

  /* ---------- Periode ---------- */
  const visibleDates = useMemo(() => {
    if (view === 'Dag') return [cursor]
    if (view === 'Week') return weekDays(cursor)
    return monthGridDays(cursor)
  }, [view, cursor])

  const monthStart = toISODate(new Date(year(cursor), parseDate(cursor).getMonth(), 1))
  const monthEnd = toISODate(new Date(year(cursor), parseDate(cursor).getMonth() + 1, 0))

  const title =
    view === 'Dag'
      ? formatTitleDate(cursor)
      : view === 'Week'
        ? `Week ${weekNumber(cursor)}`
        : `${capitalize(monthLong(cursor))} ${year(cursor)}`

  const range =
    view === 'Dag'
      ? `${dayShort(cursor)} ${dayOfMonth(cursor)} ${monthLong(cursor)} ${year(cursor)}`
      : view === 'Week'
        ? formatRange(visibleDates[0], visibleDates[6])
        : formatRange(monthStart, monthEnd)

  const step = (direction: 1 | -1) =>
    calendarTransition(direction === 1 ? 'next' : 'previous', () => {
      if (view === 'Dag') setCursor(addDays(cursor, direction))
      else if (view === 'Week') setCursor(addDays(cursor, 7 * direction))
      else setCursor(addMonths(cursor, direction))
    })

  const goToDay = (date: ISODate) =>
    calendarTransition('view', () => {
      setCursor(date)
      setView('Dag')
    })

  /* ---------- Roosterwijzigingen ---------- */
  const [rangeFrom, rangeTo] =
    view === 'Maand' ? [monthStart, monthEnd] : [visibleDates[0], visibleDates[visibleDates.length - 1]]
  const changes = rosterChangesBetween(state.lessons, rangeFrom, rangeTo)
  const periodWord = view === 'Dag' ? 'op deze dag' : view === 'Week' ? 'deze week' : 'deze maand'
  const bannerContent =
    changes.length > 0
      ? {
          title: `${changes.length} roosterwijziging${changes.length > 1 ? 'en' : ''} ${periodWord}`,
          text: `${changes.map(describeChange).join(' · ')}.`,
        }
      : undefined
  // Weggeklikt blijft weg, tot er andere wijzigingen zijn (andere week of nieuwe wijziging)
  const bannerKey = bannerContent ? `${bannerContent.title}|${bannerContent.text}` : null
  const banner = bannerKey !== dismissedBanner ? bannerContent : undefined

  /* ---------- Studieblok-formulier ---------- */
  const linkOptions = useMemo(
    () => [...courses, ...state.deadlines.filter((d) => !d.submittedOn).map(deadlineLabel)],
    [state.deadlines],
  )

  const openForm = (draft: Partial<StudyBlockDraft>, deadlineId?: string) => {
    const slot = suggestSlot(state.lessons, state.blocks, now)
    setOverlay({
      type: 'form',
      deadlineId,
      draft: {
        title: defaultTitle(courses[0]),
        linkedTo: courses[0],
        location: 'Bibliotheek',
        done: false,
        ...slot,
        ...draft,
      },
    })
  }

  const planForDeadline = (deadline: Deadline) =>
    openForm({ title: `Werken aan ${deadline.title}`, linkedTo: deadlineLabel(deadline) }, deadline.id)

  // Vanaf de vakpagina ("Plan hier tijd voor"): open meteen het formulier
  useEffect(() => {
    const deadline = state.deadlines.find((d) => d.id === locationState?.planDeadlineId)
    if (deadline) planForDeadline(deadline)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- enkel bij het openen van de pagina
  }, [])

  const planAtSlot = (date: ISODate, time: string) =>
    openForm({ date, start: time, end: fromMinutes(Math.min(toMinutes(time) + 120, 22 * 60)) })

  const saveDraft = (draft: StudyBlockDraft) => {
    if (draft.id) dispatch({ type: 'block/update', block: { ...draft, id: draft.id } })
    else dispatch({ type: 'block/add', block: { ...draft, id: `b${Date.now()}` } })
    if (view !== 'Maand') setCursor(draft.date)
    setOverlay(null)
  }

  /* ---------- Kalenderdata ---------- */
  const formDraft = overlay?.type === 'form' ? overlay.draft : undefined
  let items = toGridItems(visibleDates, state.lessons, state.blocks, filters, now)
  if (formDraft?.id) {
    // Bewerken: toon het blok meteen op de nieuwe plek
    items = items.map((item) =>
      item.id === formDraft.id ? { ...item, date: formDraft.date, start: formDraft.start, end: formDraft.end } : item,
    )
  } else if (formDraft && visibleDates.includes(formDraft.date) && toMinutes(formDraft.end) > toMinutes(formDraft.start)) {
    // Nieuw: toon een concept-blok (Figma 07)
    items = [
      ...items,
      { ...formDraft, id: 'draft', kind: 'draft', title: formDraft.title || 'Nieuw studieblok', variant: 'concept' },
    ]
  }

  const handleItemClick = (item: GridItem, element: HTMLElement) => {
    if (item.kind === 'lesson') setOverlay({ type: 'lesson', id: item.id })
    if (item.kind === 'block') setOverlay({ type: 'block', id: item.id, anchor: anchorFrom(element) })
  }

  const openDeadline = (id: string, element: HTMLElement) =>
    setOverlay({ type: 'deadline', id, anchor: anchorFrom(element) })

  const openLesson = (lesson: Lesson) => {
    setOverlay({ type: 'lesson', id: lesson.id })
    if (view !== 'Maand') setCursor(lesson.date)
  }

  /* ---------- Raster ---------- */
  const grid =
    view === 'Maand' ? (
      <MonthGrid
        days={visibleDates}
        month={cursor}
        today={now.date}
        itemsByDate={toMonthItems(visibleDates, state.lessons, state.blocks, state.deadlines, filters)}
        onDayClick={goToDay}
      />
    ) : (
      <TimeGrid
        days={toGridDays(visibleDates, items, now.date)}
        items={items}
        deadlines={
          view === 'Dag'
            ? // Dagweergave: ook de deadlines van morgen, met "Morgen" ervoor (Figma 03)
              toGridDeadlines([cursor, addDays(cursor, 1)], state.deadlines, filters, now, true).map(
                (deadline) => ({ ...deadline, date: cursor }),
              )
            : toGridDeadlines(visibleDates, state.deadlines, filters, now)
        }
        now={now}
        headerFormat={view === 'Dag' ? 'long' : 'short'}
        selectedId={overlay?.type === 'block' ? overlay.id : undefined}
        onDayClick={view === 'Week' ? goToDay : undefined}
        onItemClick={handleItemClick}
        onDeadlineClick={openDeadline}
        onSlotClick={planAtSlot}
        onBlockMove={(id, date, start, end) => dispatch({ type: 'block/move', id, date, start, end })}
      />
    )

  /* ---------- Meldingen ---------- */
  const { snackbar, alert } = state
  const notifications = (
    <>
      {toastOpen && (
        <NowToast
          lessons={state.lessons}
          now={now}
          onOpenLesson={openLesson}
          onClose={() => setToastOpen(false)}
        />
      )}
      {snackbar && (
        <Snackbar
          key={snackbar.id}
          message={snackbar.message}
          actionLabel={snackbar.undo ? 'Ongedaan maken' : undefined}
          onAction={() => snackbar.undo && dispatch(snackbar.undo)}
        />
      )}
    </>
  )

  /* ---------- Overlays ---------- */
  const selectedLesson = overlay?.type === 'lesson' ? state.lessons.find((l) => l.id === overlay.id) : undefined
  const selectedBlock = overlay?.type === 'block' ? state.blocks.find((b) => b.id === overlay.id) : undefined
  const selectedDeadline =
    overlay?.type === 'deadline' ? state.deadlines.find((d) => d.id === overlay.id) : undefined
  const formDeadline =
    overlay?.type === 'form' && overlay.deadlineId
      ? state.deadlines.find((d) => d.id === overlay.deadlineId)
      : undefined

  return (
    <>
      <PageShell
        ownNotifications
        aside={
          <>
            <DeadlinesPanel
              deadlines={state.deadlines}
              dismissedIds={state.dismissedDeadlineIds}
              now={now}
              onOpen={(deadline, el) => openDeadline(deadline.id, el)}
              onPlan={planForDeadline}
              onDismiss={(deadline) => dispatch({ type: 'deadline/dismiss', id: deadline.id })}
            />
            <StudyTimePanel blocks={state.blocks} now={now} />
          </>
        }
      >
        <CalendarPanel
          greeting={`${greeting(Number(now.time.slice(0, 2)))}, ${user.firstName} · ${formatLongDate(now.date)}`}
          title={title}
          range={range}
          view={view}
          onViewChange={(next) => calendarTransition('view', () => setView(next))}
          onToday={() => calendarTransition('today', () => setCursor(now.date))}
          onPrevious={() => step(-1)}
          onNext={() => step(1)}
          onPlan={() => openForm({})}
          banner={banner}
          onBannerClose={() => setDismissedBanner(bannerKey)}
          filters={filters}
          onFiltersChange={setFilters}
          notifications={notifications}
        >
          {grid}
        </CalendarPanel>
      </PageShell>

      {selectedLesson && <LessonDetailPanel lesson={selectedLesson} onClose={closeOverlay} />}

      {selectedBlock && overlay?.type === 'block' && (
        <StudyBlockPopover
          block={selectedBlock}
          anchor={overlay.anchor}
          onClose={closeOverlay}
          onToggleDone={() => {
            dispatch({ type: 'block/toggleDone', id: selectedBlock.id })
            setOverlay(null)
          }}
          onEdit={() => setOverlay({ type: 'form', draft: selectedBlock })}
          onDelete={() => {
            dispatch({ type: 'block/delete', id: selectedBlock.id })
            setOverlay(null)
          }}
        />
      )}

      {selectedDeadline && overlay?.type === 'deadline' && (
        <DeadlinePopover
          deadline={selectedDeadline}
          now={now}
          anchor={overlay.anchor}
          onClose={closeOverlay}
          onPlan={() => planForDeadline(selectedDeadline)}
        />
      )}

      {overlay?.type === 'form' && (
        <StudyBlockFormPanel
          draft={overlay.draft}
          onDraftChange={(draft) => setOverlay({ ...overlay, draft })}
          options={linkOptions}
          forDeadline={formDeadline}
          onSubmit={saveDraft}
          onDelete={
            overlay.draft.id
              ? () => {
                  dispatch({ type: 'block/delete', id: overlay.draft.id! })
                  setOverlay(null)
                }
              : undefined
          }
          onClose={closeOverlay}
        />
      )}

      {alert && (
        <Alert
          icon={Bell}
          eyebrow="Nieuwe melding"
          time="Nu"
          title={alert.title}
          text={alert.text}
          action={
            alert.lessonId ? (
              <TextLink
                size="sm"
                iconEnd={ArrowRight}
                onClick={() => {
                  const lesson = state.lessons.find((l) => l.id === alert.lessonId)
                  if (lesson) openLesson(lesson)
                  dispatch({ type: 'alert/dismiss' })
                }}
              >
                Bekijk melding
              </TextLink>
            ) : undefined
          }
          onClose={() => dispatch({ type: 'alert/dismiss' })}
        />
      )}
    </>
  )
}
