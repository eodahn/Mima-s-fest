import { media } from '../core/config/media'
import type { Tone } from '../core/config/home-content'
import { Blob } from './Blob'

const tones: Record<Tone, string> = {
  galactic: 'bg-galactic text-white',
  orbital: 'bg-orbital text-white',
  stellar: 'bg-stellar text-deep-space',
  solar: 'bg-solar text-deep-space',
}

type Props = { slot: string; label: string; tone?: Tone; className?: string }

export function ImageSlot({ slot, label, tone = 'galactic', className = '' }: Props) {
  const item = media[slot]
  if (item) {
    return <img src={item.src} alt={item.alt} loading="lazy" className={`object-cover ${className}`} />
  }
  return (
    <div role="img" aria-label={`Imagem ilustrativa: ${label}`} className={`relative grid place-items-center overflow-hidden ${tones[tone]} ${className}`}>
      <Blob className="absolute -left-10 -top-10 w-2/3 text-white/20" />
      <Blob className="absolute -bottom-12 -right-8 w-3/4 rotate-45 text-black/10" />
      <span className="relative px-4 text-center font-display text-2xl font-semibold sm:text-3xl">{label}</span>
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/25 px-3 py-1 text-xs font-medium text-white">
        Imagem ilustrativa
      </span>
    </div>
  )
}
