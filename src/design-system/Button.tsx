import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-lg font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5'
const variants = {
  primary: 'bg-violet text-white shadow-[0_5px_0_0_#4B2A8F]',
  sun: 'bg-sun text-ink shadow-[0_5px_0_0_#C99A10]',
  ghost: 'text-ink ring-2 ring-ink ring-inset',
}

type Props = {
  children: ReactNode
  variant?: keyof typeof variants
  to?: string
  href?: string
  onClick?: () => void
  className?: string
}

export function Button({ children, variant = 'primary', to, href, onClick, className = '' }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
  return <button type="button" onClick={onClick} className={cls}>{children}</button>
}