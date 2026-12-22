import type { HeroMediaConfig } from '../../core/config/media'
import { Button } from '../../design-system/Button'

export function HeroMedia({ media }: { media: HeroMediaConfig }) {
  const hasSource = Boolean(media.src) && media.type !== 'fallback'
  const mediaClass = `absolute inset-0 h-full w-full ${media.fit === 'contain' ? 'object-contain' : 'object-cover'}`
  const titleColor = media.titleColor === 'white' ? 'text-white' : 'text-galactic'

  return (
    <section className="relative grid min-h-[clamp(19rem,calc(100svh-10rem),31rem)] place-items-center overflow-hidden bg-white px-5 text-center" aria-label={media.alt}>
      {hasSource && (media.type === 'image' || media.type === 'gif') && <img src={media.src ?? undefined} alt="" className={mediaClass} style={{ objectPosition: media.position }} />}
      {hasSource && media.type === 'video' && <><video className={`${mediaClass} motion-reduce:hidden`} autoPlay muted loop playsInline poster={media.poster} aria-hidden="true"><source src={media.src ?? undefined} /></video><div className="absolute inset-0 hidden bg-white motion-reduce:block" /></>}
      {hasSource && media.type === 'embed' && <iframe className="absolute inset-0 h-full w-full" src={media.src ?? undefined} title={media.alt} loading="lazy" allow="autoplay; picture-in-picture" />}
      {media.overlay === 'dark' && <div className="absolute inset-0 bg-deep-space/45" aria-hidden="true" />}
      <div className="relative z-10 -mt-5">
        <h1 className={`font-display text-6xl font-bold leading-none sm:text-7xl lg:text-8xl ${titleColor}`}>{media.label}</h1>
        <div className="mt-7"><Button to="/festas/planejar" variant={media.buttonVariant ?? 'primary'}>Planeje sua festa</Button></div>
      </div>
    </section>
  )
}
