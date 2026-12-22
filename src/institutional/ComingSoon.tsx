import { useLocation } from 'react-router-dom'
import { Button } from '../design-system/Button'
import { usePageMeta } from '../core/usePageMeta'

export function ComingSoon() {
  const { pathname } = useLocation()
  usePageMeta('Em construção', 'Esta página será construída nas próximas etapas do protótipo.')
  return (
    <section className="mx-auto max-w-2xl px-5 py-28 text-center">
      <h1 className="text-5xl font-bold text-galactic">Em construção</h1>
      <p className="mt-4 text-lg text-deep-space/80">A página <code className="rounded bg-solar/60 px-2">{pathname}</code> será construída nas próximas etapas do protótipo.</p>
      <div className="mt-8"><Button to="/">Voltar ao início</Button></div>
    </section>
  )
}
