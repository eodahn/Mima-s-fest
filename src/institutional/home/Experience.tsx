import { pillars } from '../../core/config/home-content'
import { Reveal } from '../../design-system/Reveal'
import { Section } from '../../design-system/Section'

const dot = { galactic: 'bg-galactic', orbital: 'bg-orbital', stellar: 'bg-stellar', solar: 'bg-solar' }

export function Experience() {
  return (
    <Section eyebrow="Experiência Mima’s" title="Tudo o que a festa precisa, em um só lugar.">
      <ol className="border-t-2 border-deep-space">
        {pillars.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.05} className="grid items-center gap-3 border-b-2 border-deep-space py-7 md:grid-cols-[5rem_1fr_1.2fr]">
              <span className={`grid h-12 w-12 place-items-center rounded-full font-display text-xl font-bold ${dot[p.tone]} ${p.tone === 'galactic' || p.tone === 'orbital' ? 'text-white' : 'text-deep-space'}`}>{i + 1}</span>
              <h3 className="text-3xl font-bold sm:text-4xl">{p.title}</h3>
              <p className="text-lg text-deep-space/80">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
