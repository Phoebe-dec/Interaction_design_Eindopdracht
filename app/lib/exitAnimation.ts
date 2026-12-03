/**
 * Laat een element eerst wegbewegen en roept daarna pas `done` aan
 * (dat haalt het element echt weg, bv. via dispatch of setState).
 *
 * De beweging zelf staat in CSS (styles/ui/exit-motion.css): deze functie
 * zet enkel de class erop en wacht tot alle animaties van het element klaar
 * zijn. `--exit-height` krijgt de huidige hoogte, zodat een lijst-item kan
 * dichtklappen en de items eronder vloeiend opschuiven.
 *
 * Bij prefers-reduced-motion zijn de animaties 0.01ms (base.css), dus dan
 * verdwijnt het element meteen.
 */
export function playExit(element: HTMLElement | null, className: string, done: () => void) {
  if (!element || element.classList.contains(className)) {
    if (!element) done()
    return
  }

  element.style.setProperty('--exit-height', `${element.offsetHeight}px`)
  element.classList.add(className)

  const animations = element.getAnimations()
  if (animations.length === 0) {
    done()
    return
  }
  Promise.all(animations.map((animation) => animation.finished)).then(done, done)
}
