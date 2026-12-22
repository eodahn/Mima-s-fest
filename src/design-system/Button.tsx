import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-lg font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5'
const variants = {
  primary: 'bg-solar text-deep-space shadow-[0_5px_0_0_#C29B2C]',
  galactic: 'bg-galactic text-white shadow-[0_5px_0_0_#080B35]',
  ghost: 'text-deep-space ring-2 ring-deep-space ring-inset',
  'ghost-light': 'text-white ring-2 ring-white ring-inset',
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
