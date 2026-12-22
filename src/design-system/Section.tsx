import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { SpaceDecor } from './SpaceDecor'

const tones = {
  lunar: 'bg-lunar text-deep-space',
  pure: 'bg-white text-deep-space',
  galactic: 'bg-galactic text-white',
  solar: 'bg-solar text-deep-space',
  space: 'relative bg-galactic text-white',
}

type Props = { id?: string; eyebrow?: string; title: string; tone?: keyof typeof tones; children: ReactNode }

export function Section({ id, eyebrow, title, tone = 'lunar', children }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${tones[tone]}`}>
      {tone === 'space' && <SpaceDecor />}
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <Reveal>
          {eyebrow && <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-80">{eyebrow}</p>}
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl">{title}</h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
