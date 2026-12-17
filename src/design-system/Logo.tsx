import { Link } from 'react-router-dom'
import { Sparkle } from './Blob'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="Espaço Mima’s Fest, página inicial" className="flex items-center gap-2">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-violet">
        <Sparkle className="h-6 w-6" />
      </span>
      <span className={`font-display text-2xl font-bold leading-none ${light ? 'text-white' : 'text-violet'}`}>
        Mima’s <span className={light ? 'text-sun' : 'text-candy'}>Fest</span>
      </span>
    </Link>
  )
}