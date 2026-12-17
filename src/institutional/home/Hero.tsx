import { company } from '../../core/config/company'
import { hero } from '../../core/config/home-content'
import { Button } from '../../design-system/Button'
import { Blob, Sparkle, Wave } from '../../design-system/Blob'
import { ImageSlot } from '../../design-system/ImageSlot'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream text-ink">
      <Blob className="absolute -left-24 -top-24 w-96 animate-float text-sun/60 motion-reduce:animate-none" />
      <Blob className="absolute -right-32 top-1/3 w-[28rem] rotate-90 text-candy/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-28 pt-12 lg:grid-cols-[1.1fr_.9fr] lg:pt-20">
        <div>
          <p className="mb-5 inline-block rounded-full bg-mint px-4 py-1.5 font-display text-sm font-semibold uppercase tracking-widest">{hero.eyebrow}</p>
          <h1 className="font-display text-6xl font-bold leading-[0.95] sm:text-7xl xl:text-8xl">
            Onde a diversão vira{' '}
            <span className="relative inline-block text-violet">
              memória
              <svg viewBox="0 0 200 14" className="absolute -bottom-3 left-0 w-full text-candy" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
                <path d="M3 9C30 2 60 14 90 7s60-6 107 2" />
              </svg>
            </span>
          </h1>
          <p className="mt-9 max-w-xl text-lg leading-relaxed text-ink/80">{hero.text}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button to="/festas/planejar">Planeje sua festa</Button>
            <Button to="/conheca" variant="ghost">Conheça o espaço</Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <ImageSlot slot="hero" label={company.name} tone="violet" className="aspect-[4/5] rounded-t-full rounded-b-[3rem]" />
          <div className="absolute -bottom-8 -left-8 grid h-32 w-32 place-items-center rounded-full bg-sun shadow-[0_5px_0_0_#C99A10] sm:h-36 sm:w-36" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow motion-reduce:animate-none">
              <defs><path id="circ" d="M100 100m-72 0a72 72 0 1 1 144 0a72 72 0 1 1-144 0" /></defs>
              <text className="fill-ink font-display" fontSize="19" fontWeight="600" letterSpacing="3">
                <textPath href="#circ">festas • recreação • comida • decoração • </textPath>
              </text>
            </svg>
            <Sparkle className="h-8 w-8 text-violet" />
          </div>
          <Sparkle className="absolute -right-4 top-10 h-12 w-12 animate-float text-candy motion-reduce:animate-none" />
          <Sparkle className="absolute -left-6 top-24 h-7 w-7 text-mint" />
        </div>
      </div>
      <Wave className="absolute bottom-0 left-0 text-violet" />
    </section>
  )
}