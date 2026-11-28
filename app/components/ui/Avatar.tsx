import { cx } from '~/lib/cx'

type AvatarProps = {
  src: string
  alt: string
  size?: 'sm' | 'md'
  className?: string
}

/** Ronde profielfoto. Figma: "Avatar" (Klein = 36px). */
export function Avatar({ src, alt, size = 'sm', className }: AvatarProps) {
  return <img src={src} alt={alt} className={cx('avatar', `avatar--${size}`, className)} />
}
