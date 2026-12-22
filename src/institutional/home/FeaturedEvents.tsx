import { Link } from 'react-router-dom'
import { eventStatusLabel, events, type EventStatus } from '../../core/config/home-content'
import { Reveal } from '../../design-system/Reveal'
import { Section } from '../../design-system/Section'

const pill: Record<EventStatus, string> = {
  available: 'bg-stellar text-deep-space',
  soon: 'bg-solar text-deep-space',
  soldout: 'bg-orbital text-white',
  ended: 'bg-white/20 text-white',
}

export function FeaturedEvents() {
  return (
    <Section id="eventos" tone="galactic" eyebrow="Eventos em destaque" title="Campanhas que acompanham o calendário.">
      <p className="-mt-6 mb-10 max-w-2xl text-white/85">Exemplos demonstrativos de como eventos e campanhas sazonais serão apresentados. Nenhum deles está confirmado.</p>
      <ul>
        {events.map((e, i) => (
          <li key={e.slug}>
            <Reveal delay={i * 0.05} className="grid items-center gap-3 border-t-2 border-white/40 py-6 md:grid-cols-[1fr_2fr_auto_auto]">
              <p className="font-display text-lg text-solar">{e.when}</p>
              <div>
                <h3 className="text-3xl font-bold">{e.name}</h3>
                <p className="text-white/80">{e.text}</p>
              </div>
              <span className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${pill[e.status]}`}>{eventStatusLabel[e.status]}</span>
              {e.status === 'available' ? (
                <Link to={`/eventos/${e.slug}`} className="w-fit rounded-full bg-solar px-5 py-2 font-display font-semibold text-deep-space">Inscrever-se</Link>
              ) : (
                <Link to={`/eventos/${e.slug}`} className="w-fit px-2 py-2 font-medium underline underline-offset-4">Ver detalhes</Link>
              )}
            </Reveal>
          </li>
        ))}
        <li className="border-t-2 border-white/40" aria-hidden="true" />
      </ul>
    </Section>
  )
}
