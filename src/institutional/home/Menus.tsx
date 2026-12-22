import { menus } from '../../core/config/home-content'
import { Section } from '../../design-system/Section'
import { Reveal } from '../../design-system/Reveal'

export function Menus() {
  return (
    <Section id="cardapios" title="Quatro opções para a mesa da festa.">
      <ul>
        {menus.map((m, i) => (
          <li key={m.id}>
            <Reveal delay={i * 0.05}>
              <div className="group grid items-center gap-2 border-t-2 border-deep-space py-6 transition-colors hover:bg-stellar/20 md:grid-cols-[8rem_1fr_auto] md:px-4">
                <span className="font-display text-5xl font-bold text-galactic sm:text-6xl">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl font-bold sm:text-3xl">{m.name}</h3>
                  {m.text && <p className="text-deep-space/75">{m.text}</p>}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
        <li className="border-t-2 border-deep-space" aria-hidden="true" />
      </ul>
    </Section>
  )
}
