import { Button } from '../../design-system/Button'

export function PlanCta() {
  return (
    <section className="bg-lunar py-24 text-center text-deep-space">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-5xl font-bold leading-tight sm:text-7xl">Vamos planejar a festa?</h2>
        <div className="mt-9 flex justify-center">
          <Button to="/festas/planejar">Planejar minha festa</Button>
        </div>
      </div>
    </section>
  )
}
