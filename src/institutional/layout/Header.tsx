import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { nav } from '../../core/config/home-content'
import { Logo } from '../../design-system/Logo'
import { Button } from '../../design-system/Button'

export function Header() {
  const [open, setOpen] = useState(false)
  const link = ({ isActive }: { isActive: boolean }) =>
    `font-display text-lg font-medium ${isActive ? 'text-galactic' : 'text-deep-space hover:text-galactic'}`
  return (
    <header className="sticky top-0 z-50 border-b border-galactic/10 bg-lunar/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end className={link}>{n.label}</NavLink>)}
          <Button to="/festas/planejar" className="!px-5 !py-2.5 !text-base">Reservar</Button>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full ring-2 ring-deep-space lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          <span className="font-display text-xl leading-none">{open ? '×' : '≡'}</span>
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Principal (celular)" className="flex flex-col gap-1 border-t border-galactic/10 px-5 pb-5 pt-3 lg:hidden">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end className={link} onClick={() => setOpen(false)}>
              <span className="block py-2">{n.label}</span>
            </NavLink>
          ))}
          <Button to="/festas/planejar" className="mt-3" onClick={() => setOpen(false)}>Reservar</Button>
        </nav>
      )}
    </header>
  )
}
