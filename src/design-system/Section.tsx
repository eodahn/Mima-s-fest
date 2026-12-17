import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

const tones = {
  cream: 'bg-cream text-ink',
  white: 'bg-white text-ink',
  violet: 'bg-violet text-white',
  sun: 'bg-sun text-ink',
}

type Props = { id?: string; eyebrow?: string; title: string; tone?: keyof typeof tones; children: ReactNode }

export function Section({ id, eyebrow, title, tone = 'cream', children }: Props) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${tones[tone]}`}>
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          {eyebrow && <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] opacity-80">{eyebrow}</p>}
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl">{title}</h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}