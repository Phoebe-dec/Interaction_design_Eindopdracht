/**
 * Alle wijzigingen aan de planner lopen via deze reducer.
 * Acties die je kan terugdraaien geven de snackbar een `undo`-actie mee
 * ("Ongedaan maken").
 */
import { formatLongDate, isWeekend, type ISODate } from '~/lib/date'
import { durationHours, formatHours, formatTimeRange } from '~/lib/time'
import type { Deadline, InboxMessage, Lesson, Now, RosterChange, Settings, StudyBlock } from '~/data/types'

export type Snackbar = {
  id: number
  message: string
  /** Actie die alles terugzet zoals het was */
  undo?: PlannerAction
}

export type PlannerAlert = {
  title: string
  text: string
  /** Les die opent bij "Bekijk melding" */
  lessonId?: string
}

export type PlannerState = {
  lessons: Lesson[]
  blocks: StudyBlock[]
  deadlines: Deadline[]
  /** Deadlines die je uit "Indienen" weggeklikt hebt (te laat of ingediend) */
  dismissedDeadlineIds: string[]
  /** Modules die je als gedaan gemarkeerd hebt, sleutel "<vak-slug>/<week>" */
  doneModules: string[]
  messages: InboxMessage[]
  settings: Settings
  rosterApplied: boolean
  snackbar: Snackbar | null
  alert: PlannerAlert | null
}

export type PlannerAction =
  | { type: 'block/add'; block: StudyBlock }
  | { type: 'block/update'; block: StudyBlock }
  | { type: 'block/delete'; id: string }
  | { type: 'block/toggleDone'; id: string }
  | { type: 'block/move'; id: string; date: ISODate; start: string; end: string }
  | { type: 'blocks/restore'; blocks: StudyBlock[] }
  | { type: 'deadline/dismiss'; id: string }
  | { type: 'deadline/restore'; id: string }
  | { type: 'deadline/submit'; id: string; date: ISODate; file: string; link?: string }
  | { type: 'deadlines/restore'; deadlines: Deadline[] }
  | { type: 'message/read'; id: string }
  | { type: 'message/delete'; id: string }
  | { type: 'messages/restore'; messages: InboxMessage[] }
  | { type: 'messages/readAll' }
  | { type: 'module/toggle'; key: string }
  | { type: 'settings/update'; settings: Partial<Settings> }
  | { type: 'roster/apply'; changes: RosterChange[]; now: Now }
  | { type: 'snackbar/show'; message: string }
  | { type: 'snackbar/dismiss' }
  | { type: 'alert/dismiss' }

let snackbarId = 0
const snackbar = (message: string, undo?: PlannerAction): Snackbar => ({ id: ++snackbarId, message, undo })

/** Snackbar die de studieblokken terugzet zoals ze waren */
const blocksSnackbar = (message: string, state: PlannerState) =>
  snackbar(message, { type: 'blocks/restore', blocks: state.blocks })

/** "vrijdag 13:00 – 15:00" of "op zaterdag 21 november" */
const when = (block: Pick<StudyBlock, 'date' | 'start' | 'end'>) =>
  isWeekend(block.date)
    ? `op ${formatLongDate(block.date)}`
    : `· ${formatLongDate(block.date).split(' ')[0]} ${formatTimeRange(block.start, block.end)}`

export function plannerReducer(state: PlannerState, action: PlannerAction): PlannerState {
  switch (action.type) {
    /* ---------- Studieblokken ---------- */
    case 'block/add':
      return {
        ...state,
        blocks: [...state.blocks, action.block],
        snackbar: blocksSnackbar(`Studieblok gepland ${when(action.block)}`, state),
      }

    case 'block/update':
      return {
        ...state,
        blocks: state.blocks.map((b) => (b.id === action.block.id ? action.block : b)),
        snackbar: blocksSnackbar('Studieblok aangepast', state),
      }

    case 'block/delete':
      return {
        ...state,
        blocks: state.blocks.filter((b) => b.id !== action.id),
        snackbar: blocksSnackbar('Studieblok verwijderd', state),
      }

    case 'block/toggleDone': {
      const block = state.blocks.find((b) => b.id === action.id)
      if (!block) return state
      const hours = formatHours(durationHours(block.start, block.end))
      return {
        ...state,
        blocks: state.blocks.map((b) => (b.id === action.id ? { ...b, done: !b.done } : b)),
        snackbar: blocksSnackbar(
          block.done ? 'Studieblok niet meer afgevinkt' : `Studieblok afgevinkt · ${hours} u bij je studietijd`,
          state,
        ),
      }
    }

    case 'block/move': {
      const { id, date, start, end } = action
      return {
        ...state,
        blocks: state.blocks.map((b) => (b.id === id ? { ...b, date, start, end } : b)),
        snackbar: blocksSnackbar(`Studieblok verplaatst ${when({ date, start, end })}`, state),
      }
    }

    case 'blocks/restore':
      return { ...state, blocks: action.blocks, snackbar: null }

    /* ---------- Deadlines ---------- */
    case 'deadline/dismiss': {
      const deadline = state.deadlines.find((d) => d.id === action.id)
      if (!deadline) return state
      return {
        ...state,
        dismissedDeadlineIds: [...state.dismissedDeadlineIds, action.id],
        snackbar: snackbar(`"${deadline.title}" weggehaald`, { type: 'deadline/restore', id: action.id }),
      }
    }

    case 'deadline/restore':
      return {
        ...state,
        dismissedDeadlineIds: state.dismissedDeadlineIds.filter((id) => id !== action.id),
        snackbar: null,
      }

    case 'deadline/submit': {
      const deadline = state.deadlines.find((d) => d.id === action.id)
      if (!deadline) return state
      return {
        ...state,
        deadlines: state.deadlines.map((d) =>
          d.id === action.id
            ? { ...d, submittedOn: action.date, submittedFile: action.file, submittedLink: action.link }
            : d,
        ),
        snackbar: snackbar(`"${deadline.title}" ingediend`, { type: 'deadlines/restore', deadlines: state.deadlines }),
      }
    }

    case 'deadlines/restore':
      return { ...state, deadlines: action.deadlines, snackbar: null }

    /* ---------- Inbox ---------- */
    case 'message/read':
      return {
        ...state,
        messages: state.messages.map((m) => (m.id === action.id ? { ...m, read: true } : m)),
      }

    case 'message/delete':
      return {
        ...state,
        messages: state.messages.filter((m) => m.id !== action.id),
        snackbar: snackbar('Melding verwijderd', { type: 'messages/restore', messages: state.messages }),
      }

    case 'messages/restore':
      return { ...state, messages: action.messages, snackbar: null }

    case 'messages/readAll':
      return {
        ...state,
        messages: state.messages.map((m) => ({ ...m, read: true })),
        snackbar: snackbar('Alle meldingen gelezen', { type: 'messages/restore', messages: state.messages }),
      }

    /* ---------- Modules ---------- */
    case 'module/toggle':
      return {
        ...state,
        doneModules: state.doneModules.includes(action.key)
          ? state.doneModules.filter((key) => key !== action.key)
          : [...state.doneModules, action.key],
      }

    /* ---------- Instellingen ---------- */
    case 'settings/update':
      return { ...state, settings: { ...state.settings, ...action.settings } }

    /* ---------- Roosterwijziging ---------- */
    case 'roster/apply': {
      if (state.rosterApplied) return state
      const lessons = state.lessons.map((lesson) => {
        const change = action.changes.find((c) => c.lessonId === lesson.id)
        if (!change) return lesson
        return {
          ...lesson,
          status: change.status,
          previousRoom: change.room ? lesson.room : undefined,
          room: change.room ?? lesson.room,
        }
      })
      const first = lessons.find((l) => l.id === action.changes[0]?.lessonId)
      if (!first) return { ...state, lessons, rosterApplied: true }

      const title = `Lokaal gewijzigd · ${first.course}`
      const text = `Je les van ${first.start} gaat door in ${first.room} in plaats van ${first.previousRoom}.`
      const message: InboxMessage = {
        id: `m-${first.id}`,
        kind: 'lokaal',
        title,
        preview: text,
        body: `Je les ${first.course} gaat niet door in ${first.previousRoom}. Ga naar lokaal ${first.room} op dezelfde campus. Het uur blijft hetzelfde.`,
        sender: 'Studentensecretariaat',
        date: action.now.date,
        time: action.now.time,
        read: false,
        lessonId: first.id,
      }
      return {
        ...state,
        lessons,
        rosterApplied: true,
        messages: [message, ...state.messages],
        // Uitgezet in het profiel → wel in de inbox, maar geen pop-up
        alert: state.settings.rosterAlerts ? { title, text, lessonId: first.id } : null,
      }
    }

    /* ---------- Meldingen ---------- */
    case 'snackbar/show':
      return { ...state, snackbar: snackbar(action.message) }

    case 'snackbar/dismiss':
      return { ...state, snackbar: null }

    case 'alert/dismiss':
      return { ...state, alert: null }
  }
}
