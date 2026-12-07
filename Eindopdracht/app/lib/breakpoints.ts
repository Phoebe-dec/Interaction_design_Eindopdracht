/**
 * Zelfde breakpoint als in styles/layout/mobile.css.
 * Onder 60em (960px) krijg je de mobiele layout.
 */
export const MOBILE_QUERY = '(max-width: 59.99em)'

/** Gsm-breedte (kleiner dan een tablet in staande stand). */
export const PHONE_QUERY = '(max-width: 37.49em)'

/** true op een smal scherm. Enkel in de browser aanroepen (niet tijdens SSR). */
export const isMobile = () => window.matchMedia(MOBILE_QUERY).matches

/** true op een gsm-breed scherm. Enkel in de browser aanroepen. */
export const isPhoneWidth = () => window.matchMedia(PHONE_QUERY).matches

/**
 * Is dit een gsm, op basis van de user agent? Werkt al op de server, zodat
 * de eerste HTML meteen juist is. "Mobi" staat in de user agent van gsm's
 * (iPhone, Android-gsm), niet in die van Android-tablets en desktops.
 * Sommige iPads zetten er wel "Mobile" in, daarom sluiten we tablets eerst uit.
 */
export const isPhoneUserAgent = (userAgent: string | null) => {
  const ua = userAgent ?? ''
  if (/iPad|Tablet/i.test(ua)) return false
  return /Mobi|iPhone|iPod/i.test(ua)
}
