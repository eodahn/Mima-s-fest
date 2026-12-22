export function StarRating({ rating }: { rating: number }) {
  return <div aria-label={`${rating} de 5 estrelas`} className="flex gap-1 text-xl text-solar">{Array.from({ length: 5 }, (_, index) => <span key={index} aria-hidden="true">{index < rating ? '★' : '☆'}</span>)}</div>
}
