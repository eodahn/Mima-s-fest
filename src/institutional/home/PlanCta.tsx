import { Button } from '../../design-system/Button'
import { Blob, Sparkle } from '../../design-system/Blob'

export function PlanCta() {
  return (
    <section className="relative overflow-hidden bg-stellar py-24 text-deep-space">
      <Blob className="absolute -left-20 top-0 w-80 text-white/30" />
      <Blob className="absolute -right-24 bottom-0 w-96 rotate-45 text-galactic/30" />
      <Sparkle className="absolute right-[12%] top-10 h-14 w-14 animate-float text-solar motion-reduce:animate-none" />
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-5xl font-bold leading-tight sm:text-7xl">Vamos planejar a festa?</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg">Escolha data, convidados e adicionais e veja o resumo da sua solicitação em poucos passos.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button to="/festas/planejar">Planejar minha festa</Button>
          <Button to="/#cardapios" variant="ghost">Ver cardápios</Button>
        </div>
      </div>
    </section>
  )
}
