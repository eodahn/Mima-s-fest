import { heroMedia } from '../../core/config/media'
import { Wave } from '../../design-system/Blob'
import { HeroMedia } from './HeroMedia'

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <HeroMedia media={heroMedia} />
      <Wave className="absolute bottom-0 left-0 h-8 text-galactic sm:h-12" />
    </div>
  )
}
