import { createLucideIcon } from 'lucide-react'

/**
 * Lucide-iconen met een extra laagje om te animeren (zie icon-motion.css).
 * Ze zien er in rust exact uit als het origineel.
 */

/**
 * BookOpen + een losse rechterpagina die kan omslaan.
 * Volgorde: omtrek → pagina (gevuld) → rug, zodat de rug altijd zichtbaar blijft.
 */
export const BookOpenPage = createLucideIcon('book-open-page', [
  [
    'path',
    {
      d: 'M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z',
      key: 'outline',
    },
  ],
  ['path', { d: 'M12 5a5 5 0 0 1 4-2L20 3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H16a5 5 0 0 0-4 2z', key: 'page' }],
  ['path', { d: 'M12 5v16', key: 'spine' }],
])

/** FlaskConical + drie belletjes in de vloeistof. */
export const FlaskBubbles = createLucideIcon('flask-bubbles', [
  [
    'path',
    {
      d: 'M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2',
      key: 'flask',
    },
  ],
  ['path', { d: 'M6.453 15h11.094', key: 'liquid' }],
  ['path', { d: 'M8.5 2h7', key: 'rim' }],
  ['circle', { cx: 9.6, cy: 18.4, r: 2.2, key: 'bubble-1' }],
  ['circle', { cx: 14.3, cy: 18, r: 1.9, key: 'bubble-2' }],
  ['circle', { cx: 12, cy: 19.2, r: 1.6, key: 'bubble-3' }],
])
