import { Sparkle } from './Blob'

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden bg-galactic py-5 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {row.concat(row).map((t, i) => (
          <span key={i} className="flex items-center gap-6 pr-6 font-display text-2xl font-semibold sm:text-3xl">
            {t}
            <Sparkle className="h-5 w-5 text-solar" />
          </span>
        ))}
      </div>
    </div>
  )
}
