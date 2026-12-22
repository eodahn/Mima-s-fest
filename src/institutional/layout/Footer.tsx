import { Link } from 'react-router-dom'
import { company, display } from '../../core/config/company'
import { nav } from '../../core/config/home-content'
import { Logo } from '../../design-system/Logo'

export function Footer() {
  return (
    <footer className="bg-deep-space text-lunar">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-lunar/80">{company.slogan}</p>
        </div>
        <nav aria-label="Rodapé">
          <h2 className="mb-3 font-display text-lg font-semibold text-solar">Navegação</h2>
          <ul className="space-y-2">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-solar">{n.label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-display text-lg font-semibold text-solar">Contato</h2>
          <ul className="space-y-2 text-lunar/90">
            <li>{display(company.address)}</li>
            <li>Telefone: {display(company.phone)}</li>
            <li>Horários: {display(company.hours)}</li>
            <li><a href={company.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-solar">Instagram @mimasfest</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-lunar/15 px-5 py-5 text-center text-xs text-lunar/70">
        Protótipo demonstrativo. Preços, datas e eventos são fictícios. Informações marcadas como “a confirmar” aguardam validação dos proprietários.
      </p>
    </footer>
  )
}
