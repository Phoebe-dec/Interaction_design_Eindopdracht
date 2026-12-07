/** Studievoortgang per opleidingsonderdeel (Figma 20b "Mijn contract & voorlopige scores"). */

export type ScoreRow = {
  course: string
  semester: string
  credits: number
  weight: number
  /** Score op 20, leeg = nog geen resultaat */
  score?: number
}

export type ScoreYear = {
  year: string
  rows: ScoreRow[]
}

const row = (course: string, semester: string, score?: number): ScoreRow => ({
  course,
  semester,
  credits: 6,
  weight: 6,
  score,
})

/** Nieuwste academiejaar eerst */
export const scoreYears: ScoreYear[] = [
  {
    year: '2026-27',
    rows: [
      row('AI-driven Software Engineering', 'Semester 3'),
      row('Security', 'Semester 3'),
      row('Cloud & AI Services', 'Semester 3'),
      row('Team Project', 'Semester 3'),
      row('Interaction Design', 'Semester 3'),
      row('Motion Design', 'Semester 4'),
      row('Front-End Development', 'Semester 4'),
      row('Smart App Development', 'Semester 4'),
      row('Back-End Development', 'Semester 4'),
      row('Industry Project', 'Semester 4'),
    ],
  },
  {
    year: '2025-26',
    rows: [
      row('Web Development', 'Semester 1', 12),
      row('Basic Programming', 'Semester 1', 18),
      row('Computer Networks', 'Semester 1', 13),
      row('Datamanagement', 'Semester 1', 14),
      row('Prototyping', 'Semester 1', 15),
      row('UX & UI Design', 'Semester 2', 13),
      row('Full Stack Web Development', 'Semester 2', 16),
      row('Sensors & Interfacing', 'Semester 2', 14),
      row('Data Science', 'Semester 2', 12),
      row('Project One', 'Semester 2', 15),
    ],
  },
]

/** Een credit is behaald vanaf 10/20 */
export const PASS_MARK = 10
