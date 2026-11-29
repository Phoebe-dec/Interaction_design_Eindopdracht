/** Extra informatie per vak voor de vakpagina (Figma 16 en 16b). */

export type CourseModule = {
  week: number
  title: string
  done: boolean
}

export type CourseFile = {
  name: string
  /** "PDF", "Slides", "Link", … */
  type: string
  /** "2,4 MB" of "—" bij een link */
  size: string
}

export type CourseDetail = {
  course: string
  slug: string
  semester: string
  /** Naam van een les in de lijst "Volgende lessen" */
  lessonType: string
  description: string
  goals: string[]
  officeHours: string
  modules: CourseModule[]
  files: CourseFile[]
}

/** "UX Design" → "ux-design" */
export const courseSlug = (course: string) => course.toLowerCase().replace(/[^a-z0-9]+/g, '-')

const details: Omit<CourseDetail, 'slug'>[] = [
  {
    course: 'UX Design',
    semester: 'Semester 3',
    lessonType: 'Hoorcollege + werksessie',
    description:
      'In UX Design leer je onderzoeken wat gebruikers nodig hebben en vertaal je dat naar een duidelijk ontwerp. Je werkt van gebruikersonderzoek via wireframes naar een klikbaar prototype en test dat met echte gebruikers.',
    goals: [
      'Gebruikersonderzoek plannen en uitvoeren',
      'Wireframes en een klikbaar prototype maken',
      'Een usability test afnemen en verwerken',
    ],
    officeHours: 'Spreekuur: dinsdag 12:00 – 13:00',
    modules: [
      { week: 1, title: 'Wat is UX?', done: true },
      { week: 3, title: 'Interviews en persona’s', done: true },
      { week: 5, title: 'Klantreis en informatiearchitectuur', done: true },
      { week: 7, title: 'Wireframes', done: true },
      { week: 9, title: 'Prototypen in Figma', done: false },
      { week: 11, title: 'Usability testen', done: false },
    ],
    files: [
      { name: 'Studiewijzer UX Design', type: 'PDF', size: '420 kB' },
      { name: 'Slides – Prototypen in Figma', type: 'Slides', size: '8,1 MB' },
      { name: 'Template usability test', type: 'Word', size: '96 kB' },
      { name: 'Figma-bibliotheek Howest', type: 'Link', size: '—' },
    ],
  },
  {
    course: 'Frontend Development',
    semester: 'Semester 3',
    lessonType: 'Labo',
    description:
      'Je bouwt toegankelijke, responsive websites met HTML, CSS en JavaScript en leert werken met een moderne frameworkstructuur.',
    goals: [
      'Semantische HTML en toegankelijkheid toepassen',
      'Responsive layouts bouwen met CSS grid en flexbox',
      'Interactie toevoegen met JavaScript',
    ],
    officeHours: 'Spreekuur: woensdag 13:00 – 14:00',
    modules: [
      { week: 1, title: 'Semantische HTML', done: true },
      { week: 3, title: 'CSS layout', done: true },
      { week: 5, title: 'Responsive design', done: true },
      { week: 7, title: 'JavaScript & de DOM', done: true },
      { week: 9, title: 'Fetch en API’s', done: false },
      { week: 11, title: 'Deployen', done: false },
    ],
    files: [
      { name: 'Studiewijzer Frontend Development', type: 'PDF', size: '380 kB' },
      { name: 'Startbestanden labo 9', type: 'ZIP', size: '1,2 MB' },
      { name: 'MDN Web Docs', type: 'Link', size: '—' },
    ],
  },
  {
    course: 'Data Analysis',
    semester: 'Semester 3',
    lessonType: 'Hoorcollege + oefeningen',
    description:
      'Je leert data opkuisen, verkennen en visualiseren met Python, en trekt onderbouwde conclusies uit je analyses.',
    goals: [
      'Data inlezen en opkuisen met pandas',
      'Verbanden zoeken en visualiseren',
      'Eenvoudige statistische modellen bouwen',
    ],
    officeHours: 'Spreekuur: maandag 16:00 – 17:00',
    modules: [
      { week: 1, title: 'Python & notebooks', done: true },
      { week: 3, title: 'Data opkuisen', done: true },
      { week: 5, title: 'Beschrijvende statistiek', done: true },
      { week: 7, title: 'Visualiseren', done: true },
      { week: 9, title: 'Regressie', done: false },
      { week: 11, title: 'Rapporteren', done: false },
    ],
    files: [
      { name: 'Studiewijzer Data Analysis', type: 'PDF', size: '310 kB' },
      { name: 'Dataset fietsgebruik Kortrijk', type: 'CSV', size: '2,4 MB' },
      { name: 'Cheatsheet pandas', type: 'PDF', size: '180 kB' },
    ],
  },
  {
    course: 'Interaction Design',
    semester: 'Semester 3',
    lessonType: 'Werkcollege',
    description:
      'Je ontwerpt interacties die duidelijk en prettig aanvoelen: van microinteracties tot volledige flows, en je onderbouwt je keuzes.',
    goals: [
      'Interactiepatronen herkennen en toepassen',
      'Een design system opbouwen in Figma',
      'Een ontwerp omzetten naar werkende code',
    ],
    officeHours: 'Spreekuur: maandag 12:00 – 13:00',
    modules: [
      { week: 1, title: 'Principes van interactie', done: true },
      { week: 3, title: 'Design systems', done: true },
      { week: 5, title: 'Microinteracties', done: true },
      { week: 7, title: 'Van Figma naar code', done: false },
      { week: 9, title: 'Eindopdracht: coaching', done: false },
    ],
    files: [
      { name: 'Opgave eindopdracht', type: 'PDF', size: '520 kB' },
      { name: 'Slides – Design systems', type: 'Slides', size: '6,3 MB' },
    ],
  },
  {
    course: 'Project Management',
    semester: 'Semester 3',
    lessonType: 'Hoorcollege',
    description:
      'Je leert een project plannen, opvolgen en bijsturen, en werkt vlot samen in een team met duidelijke afspraken.',
    goals: [
      'Een projectplan opstellen',
      'Werken met Scrum en een backlog',
      'Risico’s inschatten en communiceren',
    ],
    officeHours: 'Spreekuur: woensdag 12:00 – 13:00',
    modules: [
      { week: 1, title: 'Wat is een project?', done: true },
      { week: 3, title: 'Planning en mijlpalen', done: true },
      { week: 5, title: 'Scrum in de praktijk', done: true },
      { week: 7, title: 'Risicobeheer', done: false },
    ],
    files: [
      { name: 'Studiewijzer Project Management', type: 'PDF', size: '290 kB' },
      { name: 'Template projectplan', type: 'Word', size: '84 kB' },
    ],
  },
]

export const courseDetails: CourseDetail[] = details.map((detail) => ({
  ...detail,
  slug: courseSlug(detail.course),
}))

export const findCourseDetail = (slug: string) => courseDetails.find((detail) => detail.slug === slug)
