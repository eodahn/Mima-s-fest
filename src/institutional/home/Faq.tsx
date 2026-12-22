import { faq } from '../../core/config/home-content'
import { Section } from '../../design-system/Section'

export function Faq() {
  return (
    <Section id="faq" tone="space" eyebrow="Perguntas frequentes" title="Dúvidas de quem organiza a festa.">
      <div className="max-w-3xl">
        {faq.map((f) => (
          <details key={f.q} className="group border-t border-white/30 py-5 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl font-semibold">
              {f.q}
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-solar text-xl text-deep-space transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-lunar/80">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
