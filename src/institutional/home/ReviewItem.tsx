import type { Review } from '../../core/types/content'
import { StarRating } from './StarRating'

export function ReviewItem({ review }: { review: Review }) {
  return (
    <article className="flex h-full flex-col border-t border-white/30 pt-5">
      <StarRating rating={review.rating} />
      <blockquote className="mt-5 flex-1 font-display text-2xl font-semibold leading-tight">“{review.text}”</blockquote>
      <footer className="mt-7 text-sm font-semibold">{review.author}{review.source && <span className="font-normal text-lunar/70"> · {review.source}</span>}{review.status === 'demo' && <span className="mt-2 block font-normal text-lunar/65">Conteúdo demonstrativo</span>}</footer>
    </article>
  )
}
