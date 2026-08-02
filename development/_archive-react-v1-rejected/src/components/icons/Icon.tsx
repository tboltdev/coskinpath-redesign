interface IconProps {
  name: string
  className?: string
}

/** Renders one symbol from the sprite mounted by <IconSprite/> (see Layout). */
export function Icon({ name, className = '' }: IconProps) {
  return (
    <svg className={`icon ${className}`} aria-hidden="true">
      <use href={`#icon-${name}`} />
    </svg>
  )
}
