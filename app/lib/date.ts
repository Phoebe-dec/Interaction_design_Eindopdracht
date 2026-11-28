/**
 * Datumhelpers. Datums worden overal als string "YYYY-MM-DD" bewaard
 * (geen tijdzone-gedoe), tijden als "HH:MM".
 */

const DAY_SHORT = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za']
const DAY_LONG = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']
const MONTH_LONG = [
  'januari', 'februari', 'maart', 'april', 'mei', 'juni',
  'juli', 'augustus', 'september', 'oktober', 'november', 'december',
]
const MONTH_SHORT = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

export type ISODate = string

/** "2026-11-19" → Date (lokale middernacht) */
export function parseDate(iso: ISODate) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** Date → "2026-11-19" */
export function toISODate(date: Date): ISODate {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(iso: ISODate, days: number): ISODate {
  const date = parseDate(iso)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function addMonths(iso: ISODate, months: number): ISODate {
  const date = parseDate(iso)
  return toISODate(new Date(date.getFullYear(), date.getMonth() + months, 1))
}

/** Aantal kalenderdagen van a naar b */
export function diffDays(a: ISODate, b: ISODate) {
  return Math.round((parseDate(b).getTime() - parseDate(a).getTime()) / 86_400_000)
}

/** 0 = maandag … 6 = zondag */
export function weekdayIndex(iso: ISODate) {
  return (parseDate(iso).getDay() + 6) % 7
}

export function isWeekend(iso: ISODate) {
  return weekdayIndex(iso) >= 5
}

export function startOfWeek(iso: ISODate): ISODate {
  return addDays(iso, -weekdayIndex(iso))
}

export function weekDays(iso: ISODate): ISODate[] {
  const start = startOfWeek(iso)
  return Array.from({ length: 7 }, (_, i) => addDays(start, i))
}

/** Alle dagen die in de maandweergave staan (volledige weken, ma → zo) */
export function monthGridDays(iso: ISODate): ISODate[] {
  const date = parseDate(iso)
  const first = toISODate(new Date(date.getFullYear(), date.getMonth(), 1))
  const last = toISODate(new Date(date.getFullYear(), date.getMonth() + 1, 0))
  const start = startOfWeek(first)
  const end = addDays(startOfWeek(last), 6)
  return Array.from({ length: diffDays(start, end) + 1 }, (_, i) => addDays(start, i))
}

export function isSameMonth(a: ISODate, b: ISODate) {
  return a.slice(0, 7) === b.slice(0, 7)
}

/** ISO-weeknummer */
export function weekNumber(iso: ISODate) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d))
  const day = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + 4 - day) // donderdag van deze week
  const yearStart = Date.UTC(date.getUTCFullYear(), 0, 1)
  return Math.ceil(((date.getTime() - yearStart) / 86_400_000 + 1) / 7)
}

/* ---------- Opmaak (Nederlands) ---------- */

export const dayShort = (iso: ISODate) => DAY_SHORT[parseDate(iso).getDay()]
export const dayLong = (iso: ISODate) => DAY_LONG[parseDate(iso).getDay()]
export const dayOfMonth = (iso: ISODate) => parseDate(iso).getDate()
export const monthLong = (iso: ISODate) => MONTH_LONG[parseDate(iso).getMonth()]
export const year = (iso: ISODate) => parseDate(iso).getFullYear()

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** "donderdag 19 november" */
export const formatLongDate = (iso: ISODate) => `${dayLong(iso)} ${dayOfMonth(iso)} ${monthLong(iso)}`

/** "Donderdag 19 november" */
export const formatTitleDate = (iso: ISODate) => capitalize(formatLongDate(iso))

/** "do 19 nov" */
export const formatShortDate = (iso: ISODate) =>
  `${dayShort(iso)} ${dayOfMonth(iso)} ${MONTH_SHORT[parseDate(iso).getMonth()]}`

/** "18 nov" */
export const formatDayMonth = (iso: ISODate) => `${dayOfMonth(iso)} ${MONTH_SHORT[parseDate(iso).getMonth()]}`

/** "16 – 22 november 2026" of "30 november – 6 december 2026" */
export function formatRange(from: ISODate, to: ISODate) {
  if (isSameMonth(from, to)) {
    return `${dayOfMonth(from)} – ${dayOfMonth(to)} ${monthLong(to)} ${year(to)}`
  }
  return `${dayOfMonth(from)} ${monthLong(from)} – ${dayOfMonth(to)} ${monthLong(to)} ${year(to)}`
}

/** "Vandaag", "Morgen", "Gisteren" of "Maandag 23" */
export function relativeDayLabel(iso: ISODate, today: ISODate) {
  const diff = diffDays(today, iso)
  if (diff === 0) return 'Vandaag'
  if (diff === 1) return 'Morgen'
  if (diff === -1) return 'Gisteren'
  return `${capitalize(dayLong(iso))} ${dayOfMonth(iso)}`
}

/** Begroeting volgens het uur */
export function greeting(hour: number) {
  if (hour < 12) return 'Goedemorgen'
  if (hour < 18) return 'Goedemiddag'
  return 'Goedenavond'
}
