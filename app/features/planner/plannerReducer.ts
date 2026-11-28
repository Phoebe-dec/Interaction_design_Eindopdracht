/**
 * Alle wijzigingen aan de planner lopen via deze reducer.
 * Elke actie op een studieblok bewaart een "snapshot" zodat je ze
 * met "Ongedaan maken" in de snackbar kan terugdraaien.
 */
import { formatLongDate, isWeekend, type ISODate } from '~/lib/date'
import { durationHours, formatHours, formatTimeRange } from '~/lib/time'
import type { Deadline, Lesson, RosterChange, StudyBlock } from '~/data/types'

export type Snackbar = {
  id: number
  message: string
  /** Studieblokken zoals ze waren vóór de actie */
  undo?: StudyBlock[]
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
  unreadCount: number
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
  | { type: 'roster/apply'; changes: RosterChange[] }
  | { type: 'snackbar/dismiss' }
  | { type: 'alert/dismiss' }

let snackbarId = 0
const snackbar = (message: string, undo?: StudyBlock[]): Snackbar => ({ id: ++snackbarId, message, undo })

/** "vrijdag 13:00 – 15:00" of "op zaterdag 21 november" */
const when = (block: Pick<StudyBlock, 'date' | 'start' | 'end'>) =>
  isWeekend(block.date)
    ? `op ${formatLongDate(block.date)}`
    : `· ${formatLongDate(block.date).split(' ')[0]} ${formatTimeRange(block.start, block.end)}`

export function plannerReducer(state: PlannerState, action: PlannerAction): PlannerState {
  switch (action.type) {
    case 'block/add':
      return {
        ...state,
        blocks: [...state.blocks, action.block],
        snackbar: snackbar(`Studieblok gepland ${when(action.block)}`, state.blocks),
      }

    case 'block/update':
      return {
        ...state,
        blocks: state.blocks.map((b) => (b.id === action.block.id ? action.block : b)),
        snackbar: snackbar('Studieblok aangepast', state.blocks),
      }

    case 'block/delete':
      return {
        ...state,
        blocks: state.blocks.filter((b) => b.id !== action.id),
        snackbar: snackbar('Studieblok verwijderd', state.blocks),
      }

    case 'block/toggleDone': {
      const block = state.blocks.find((b) => b.id === action.id)
      if (!block) return state
      const hours = formatHours(durationHours(block.start, block.end))
      return {
        ...state,
        blocks: state.blocks.map((b) => (b.id === action.id ? { ...b, done: !b.done } : b)),
        snackbar: snackbar(
          block.done
            ? 'Studieblok niet meer afgevinkt'
            : `Studieblok afgevinkt · ${hours} u bij je studietijd`,
          state.blocks,
        ),
      }
    }

    case 'block/move': {
      const { id, date, start, end } = action
      return {
        ...state,
        blocks: state.blocks.map((b) => (b.id === id ? { ...b, date, start, end } : b)),
        snackbar: snackbar(`Studieblok verplaatst ${when({ date, start, end })}`, state.blocks),
      }
    }

    case 'blocks/restore':
      return { ...state, blocks: action.blocks, snackbar: null }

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
      return {
        ...state,
        lessons,
        rosterApplied: true,
        unreadCount: state.unreadCount + 1,
        alert: first
          ? {
              title: `Lokaal gewijzigd · ${first.course}`,
              text: `Je les van ${first.start} gaat door in ${first.room} in plaats van ${first.previousRoom}.`,
              lessonId: first.id,
            }
          : null,
      }
    }

    case 'snackbar/dismiss':
      return { ...state, snackbar: null }

    case 'alert/dismiss':
      return { ...state, alert: null }
  }
}
