import type { ElementType, HTMLAttributes } from 'react'
import { cx } from '~/lib/cx'

type PanelProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  padding?: 'md' | 'lg'
}

/** Witte kaart met afgeronde hoeken: de basis van elk blok op het scherm. */
export function Panel({ as: Tag = 'section', padding = 'md', className, ...rest }: PanelProps) {
  return <Tag className={cx('panel', `panel--${padding}`, className)} {...rest} />
}
