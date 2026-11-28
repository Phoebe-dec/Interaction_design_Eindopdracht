/** Plakt classnames aan elkaar en slaat lege waarden over. */
export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
