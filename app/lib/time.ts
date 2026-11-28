/** "09:30" → 570 (minuten sinds middernacht) */
export function toMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

/** 570 → "09:30" */
export function fromMinutes(total: number) {
  const hours = Math.floor(total / 60)
  const minutes = total % 60
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
}

/** Duur in uren tussen twee tijden */
export function durationHours(start: string, end: string) {
  return (toMinutes(end) - toMinutes(start)) / 60
}

/** 5.5 → "5,5" (Belgische notatie) */
export function formatHours(hours: number) {
  return hours.toLocaleString('nl-BE', { maximumFractionDigits: 1 })
}

/** 75 → "1 u 15 min", 45 → "45 min", 120 → "2 u" */
export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m} min`
  return m === 0 ? `${h} u` : `${h} u ${m} min`
}

/** "09:00 – 11:30" */
export const formatTimeRange = (start: string, end: string) => `${start} – ${end}`

/** Overlappen twee tijdvakken? */
export function overlaps(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  return toMinutes(aStart) < toMinutes(bEnd) && toMinutes(bStart) < toMinutes(aEnd)
}

/** Rond af op een veelvoud van `step` minuten */
export const snapMinutes = (minutes: number, step = 15) => Math.round(minutes / step) * step
