import { useState } from 'react'
import { reviewRepository } from '../../mock-services/reviews'
import { Section } from '../../design-system/Section'
import { ReviewItem } from './ReviewItem'

export function ReviewCarousel() {
  const reviews = reviewRepository.list()
  const [start, setStart] = useState(0)
  const visible = [0, 1, 2].map((offset) => reviews[(start + offset) % reviews.length])
  const previous = () => setStart((current) => (current - 1 + reviews.length) % reviews.length)
  const next = () => setStart((current) => (current + 1) % reviews.length)

  return (
    <Section id="avaliacoes" tone="space" eyebrow="Prova social" title="Quem vem fala.">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="flex gap-2" aria-label="Navegação das avaliações">
          <button type="button" onClick={previous} className="grid h-11 w-11 place-items-center rounded-full bg-white text-xl text-deep-space ring-2 ring-stellar" aria-label="Avaliações anteriores">←</button>
          <button type="button" onClick={next} className="grid h-11 w-11 place-items-center rounded-full bg-solar text-xl text-deep-space" aria-label="Próximas avaliações">→</button>
        </div>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {visible.map((review, index) => <div key={review.id} className={index > 0 ? 'hidden md:block' : ''}><ReviewItem review={review} /></div>)}
      </div>
    </Section>
  )
}
