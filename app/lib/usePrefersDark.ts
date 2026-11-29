import { useSyncExternalStore } from 'react'

const query = '(prefers-color-scheme: dark)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

/**
 * true als het besturingssysteem in donkere modus staat.
 * Past zich live aan als je de instelling van je systeem wijzigt.
 * Op de server (SSR) is het altijd false.
 */
export function usePrefersDark() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
