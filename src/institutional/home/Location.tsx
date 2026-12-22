import { company, display } from '../../core/config/company'
import { Button } from '../../design-system/Button'
import { Section } from '../../design-system/Section'

export function Location() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(display(company.address))}`
  return (
    <Section id="localizacao" tone="space" eyebrow="Localização" title="Venha conhecer o Mima’s.">
      <div className="grid gap-8 md:grid-cols-2">
        <address className="space-y-3 text-xl not-italic">
          <p className="font-display text-3xl font-semibold">{company.name}</p>
          <p>{display(company.address)}</p>
          <p>Telefone: {display(company.phone)}</p>
          <p>Horários: {display(company.hours)}</p>
          <p className="text-sm text-lunar/70">Endereço obtido em diretórios públicos, pendente de validação.</p>
          <Button href={mapsUrl}>Abrir no mapa</Button>
        </address>
        <div className="relative grid min-h-64 place-items-center overflow-hidden rounded-[2.5rem] border border-stellar/50 bg-orbital" aria-hidden="true">
          <div className="absolute inset-0 opacity-30 [background:repeating-linear-gradient(45deg,#fff_0_2px,transparent_2px_26px)]" />
          <span className="relative rounded-full bg-deep-space px-6 py-3 font-display text-xl text-lunar">{company.city}, {company.state}</span>
        </div>
      </div>
    </Section>
  )
}
