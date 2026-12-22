import { customizations, partyTypes } from '../../core/config/home-content'
import { Button } from '../../design-system/Button'
import { ImageSlot } from '../../design-system/ImageSlot'
import { Reveal } from '../../design-system/Reveal'
import { Section } from '../../design-system/Section'

export function Parties() {
  return (
    <Section id="festas" tone="solar" eyebrow="Nossas festas" title="Um jeito de comemorar para cada história.">
      <div className="grid gap-10 md:grid-cols-3">
        {partyTypes.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.1} className={i === 1 ? 'md:mt-12' : ''}>
            <ImageSlot slot={`party-${i}`} label={p.title} tone={p.tone} className="aspect-[4/5] rounded-t-full rounded-b-3xl" />
            <h3 className="mt-5 text-3xl font-bold">{p.title}</h3>
            <p className="mt-2 text-deep-space/80">{p.text}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-14 flex flex-wrap items-center gap-3">
        <span className="font-display text-xl font-semibold">Personalize:</span>
        {customizations.map((c) => (
          <span key={c} className="rounded-full bg-deep-space px-4 py-1.5 text-sm font-medium text-lunar">{c}</span>
        ))}
        <Button to="/festas" className="ml-auto">Ver festas e pacotes</Button>
      </div>
    </Section>
  )
}
