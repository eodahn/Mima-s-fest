import { moments } from '../../core/config/home-content'
import { ImageSlot } from '../../design-system/ImageSlot'
import { Reveal } from '../../design-system/Reveal'
import { Section } from '../../design-system/Section'

export function Moments() {
  return (
    <Section eyebrow="Galeria de momentos" title="Cada festa guarda um sorriso diferente.">
      <div className="columns-2 gap-5 lg:columns-4">
        {moments.map((m, i) => (
          <Reveal key={m.slot} delay={i * 0.08} className="mb-5 break-inside-avoid">
            <ImageSlot slot={m.slot} label={m.label} tone={m.tone} className={`${m.ratio} rounded-3xl`} />
          </Reveal>
        ))}
      </div>
      <p className="mt-2 text-sm text-deep-space/70">Espaço reservado para imagens autorizadas. Fotos identificáveis de crianças só serão usadas com autorização.</p>
    </Section>
  )
}
