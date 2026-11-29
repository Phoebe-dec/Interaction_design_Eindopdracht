/**
 * Opdracht indienen: de kaart vouwt zichzelf op tot een papieren vliegtuigje
 * en vliegt met een boog uit het scherm (richting de docent). Er blijft een
 * stippellijntje achter dat langzaam vervaagt.
 *
 * Technisch:
 *  1. een kopie van de kaart "wordt papier" en krimpt tot een vierkant blaadje
 *  2. de bovenhoeken vouwen naar het midden (CSS 3D: rotate3d)
 *  3. het blaadje klapt dicht en wordt een vliegtuigje
 *  4. het vliegtuigje volgt een offset-path, het spoor tekent zich mee
 *
 * Alles staat in een losse laag bovenop de pagina en wordt daarna opgeruimd.
 * Bij prefers-reduced-motion gebeurt er niets (enkel `onFolded`).
 */

type SendOptions = {
  /** Moment dat de kaart opgevouwen is: hier mag de echte status wijzigen. */
  onFolded?: () => void
}

const SVG_NS = 'http://www.w3.org/2000/svg'
const PAPER = 64 // grootte van het gevouwen blaadje (px)
let flightCount = 0

const div = (className: string) => {
  const element = document.createElement('div')
  element.className = className
  return element
}

const svg = <K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string | number>) => {
  const element = document.createElementNS(SVG_NS, tag)
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value))
  return element
}

/** Vliegtuigje dat naar rechts wijst (offset-rotate: auto draait het mee). */
function createPlane() {
  const plane = svg('svg', { viewBox: '0 0 48 32', class: 'paper-flight__plane' })
  plane.append(
    svg('path', { d: 'M46 16 L2 2 L13 16 Z', class: 'paper-flight__wing' }),
    svg('path', { d: 'M46 16 L13 16 L2 30 Z', class: 'paper-flight__wing paper-flight__wing--under' }),
    svg('path', { d: 'M13 16 L46 16', class: 'paper-flight__crease' }),
  )
  return plane
}

/** Sierlijke boog: eerst omhoog, een lichte duik, dan rechtsboven het scherm uit. */
function flightPath(startX: number, startY: number) {
  const endX = window.innerWidth + 80
  const endY = -80
  const c1x = startX - 80
  const c1y = startY - 200
  const c2x = startX + (endX - startX) * 0.55
  const c2y = startY + 40
  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`
}

export async function sendPaperPlane(card: HTMLElement | null, { onFolded }: SendOptions = {}) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!card || reduceMotion || typeof card.animate !== 'function') {
    onFolded?.()
    return
  }

  const rect = card.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  const radius = getComputedStyle(card).borderRadius || '12px'

  /* ---------- Opbouw ---------- */
  const layer = div('paper-flight')
  layer.setAttribute('aria-hidden', 'true')

  const sheet = div('paper-flight__sheet')
  Object.assign(sheet.style, {
    left: `${rect.left}px`,
    top: `${rect.top}px`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    borderRadius: radius,
  })

  // Kopie van de echte kaart, zodat het lijkt alsof díe kaart opvouwt
  const content = card.cloneNode(true) as HTMLElement
  content.removeAttribute('id')
  content.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'))
  content.classList.remove('deadline-item--sending')
  content.classList.add('paper-flight__content')
  Object.assign(content.style, { width: `${rect.width}px`, height: `${rect.height}px` })

  const flapLeft = div('paper-flight__flap paper-flight__flap--left')
  const flapRight = div('paper-flight__flap paper-flight__flap--right')
  sheet.append(content, flapLeft, flapRight)

  const d = flightPath(centerX, centerY)
  const maskId = `paper-flight-mask-${++flightCount}`
  const trail = svg('svg', { class: 'paper-flight__trail' })
  const mask = svg('mask', { id: maskId, maskUnits: 'userSpaceOnUse' })
  const maskPath = svg('path', { d, class: 'paper-flight__trail-mask', pathLength: 1 })
  mask.append(maskPath)
  const defs = svg('defs', {})
  defs.append(mask)
  trail.append(defs, svg('path', { d, class: 'paper-flight__trail-line', mask: `url(#${maskId})` }))

  const plane = createPlane()
  plane.style.offsetPath = `path('${d}')`

  layer.append(trail, sheet, plane)
  document.body.append(layer)

  try {
    /* ---------- 1. Kaart wordt een blaadje papier ---------- */
    const lift = 'translateY(-6px) rotate(-4deg)'
    await Promise.all([
      sheet.animate(
        [
          { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, borderRadius: radius, transform: 'none', boxShadow: 'var(--shadow-small)' },
          { offset: 0.3, transform: 'translateY(-4px) scale(1.02)', boxShadow: 'var(--shadow-toast)' },
          { left: `${centerX - PAPER / 2}px`, top: `${centerY - PAPER / 2}px`, width: `${PAPER}px`, height: `${PAPER}px`, borderRadius: '3px', transform: lift, boxShadow: 'var(--shadow-toast)' },
        ],
        { duration: 540, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' },
      ).finished,
      content.animate([{ opacity: 1 }, { opacity: 1, offset: 0.2 }, { opacity: 0, offset: 0.6 }, { opacity: 0 }], {
        duration: 540,
        fill: 'forwards',
      }).finished,
    ])

    /* ---------- 2. Bovenhoeken vouwen naar het midden ---------- */
    const foldTiming: KeyframeAnimationOptions = { duration: 360, easing: 'cubic-bezier(0.55, 0, 0.25, 1)', fill: 'forwards' }
    await Promise.all([
      flapLeft.animate(
        [
          { opacity: 1, transform: 'perspective(240px) rotate3d(1, -1, 0, 0deg)' },
          { opacity: 1, transform: 'perspective(240px) rotate3d(1, -1, 0, 180deg)' },
        ],
        foldTiming,
      ).finished,
      flapRight.animate(
        [
          { opacity: 1, transform: 'perspective(240px) rotate3d(1, 1, 0, 0deg)' },
          { opacity: 1, transform: 'perspective(240px) rotate3d(1, 1, 0, -180deg)' },
        ],
        { ...foldTiming, delay: 70 },
      ).finished,
      sheet.animate(
        [
          { clipPath: 'polygon(0 0, 50% 0, 100% 0, 100% 100%, 0 100%)' },
          { clipPath: 'polygon(0 50%, 50% 0, 100% 50%, 100% 100%, 0 100%)' },
        ],
        { ...foldTiming, duration: 430 },
      ).finished,
    ])

    onFolded?.()
    onFolded = undefined

    /* ---------- 3 + 4. Dichtklappen en wegvliegen ---------- */
    sheet.animate(
      [
        { transform: lift, opacity: 1 },
        { transform: `${lift} perspective(240px) rotateY(80deg) scale(0.7)`, opacity: 0 },
      ],
      { duration: 240, easing: 'ease-in', fill: 'forwards' },
    )

    const flightTiming: KeyframeAnimationOptions = { duration: 1400, fill: 'forwards' }
    const launch = 'cubic-bezier(0.2, 0.8, 0.4, 1)' // blaadje → vliegtuig
    const glide = 'cubic-bezier(0.4, 0, 0.7, 1)' // sierlijke vlucht, versnelt op het einde
    const flight = plane.animate(
      [
        { offsetDistance: '0%', opacity: 0, transform: 'scale(0.5)', easing: launch },
        { offset: 0.14, offsetDistance: '1.5%', opacity: 1, transform: 'scale(1)', easing: glide },
        { offsetDistance: '100%', opacity: 1, transform: 'scale(0.7)' },
      ],
      flightTiming,
    )
    // Het spoor tekent zich precies achter het vliegtuigje mee …
    maskPath.animate(
      [
        { strokeDashoffset: 1, easing: launch },
        { offset: 0.14, strokeDashoffset: 0.985, easing: glide },
        { strokeDashoffset: 0 },
      ],
      flightTiming,
    )
    // … en vervaagt daarna langzaam
    const fade = trail.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 1200,
      delay: 1000,
      easing: 'ease-out',
      fill: 'forwards',
    })

    await Promise.all([flight.finished, fade.finished])
  } finally {
    // Ook als er iets misloopt: status bijwerken en laag opruimen
    onFolded?.()
    layer.remove()
  }
}
