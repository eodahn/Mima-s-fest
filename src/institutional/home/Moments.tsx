import { moments } from '../../core/config/home-content'
import { ImageSlot } from '../../design-system/ImageSlot'
import { Reveal } from '../../design-system/Reveal'
import { Section } from '../../design-system/Section'

export function Moments() {
  return (
    <Section title="Cada detalhe para sua festa ser ainda mais especial.">
      <div className="columns-2 gap-5 lg:columns-4">
        {moments.map((m, i) => (
          <Reveal key={m.slot} delay={i * 0.08} className="mb-5 break-inside-avoid">
            <ImageSlot slot={m.slot} label={m.label} tone={m.tone} className={`${m.ratio} rounded-3xl`} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
