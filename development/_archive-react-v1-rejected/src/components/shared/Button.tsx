import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'outline' | 'on-dark' | 'outline-on-dark'

const BASE =
  'inline-flex items-center justify-center gap-2 font-ui text-button font-bold tracking-[0.01em] ' +
  'px-[28px] py-[14px] rounded-md border-2 cursor-pointer whitespace-nowrap ' +
  'transition-all duration-base ease-in-out'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-garnet-700 text-white border-transparent shadow-xs hover:bg-garnet-800 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-xs',
  outline:
    'bg-transparent text-maroon-900 border-maroon-900 hover:bg-maroon-900 hover:text-white hover:-translate-y-0.5 hover:shadow-md',
  'on-dark':
    'bg-white text-garnet-700 border-transparent hover:bg-plum-300 hover:text-maroon-900 hover:-translate-y-0.5',
  'outline-on-dark':
    'bg-transparent text-white border-white/65 hover:bg-white hover:text-maroon-900 hover:border-white hover:-translate-y-0.5',
}

function classesFor(variant: ButtonVariant, className?: string) {
  return `${BASE} ${VARIANTS[variant]} ${className || ''}`.trim()
}

interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> {
  variant: ButtonVariant
  children: ReactNode
  className?: string
  href: string
  /** Use the internal React Router link instead of a plain <a> (same-app routes only). */
  internal?: boolean
}

export function LinkButton({ variant, children, className, href, internal, ...rest }: LinkButtonProps) {
  const classes = classesFor(variant, className)
  if (internal) {
    return (
      <Link to={href} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  )
}

interface ActionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  variant: ButtonVariant
  children: ReactNode
  className?: string
}

export function Button({ variant, children, className, ...rest }: ActionButtonProps) {
  return (
    <button className={classesFor(variant, className)} {...rest}>
      {children}
    </button>
  )
}
