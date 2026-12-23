import type { ViewportMedia } from '../core/config/media'

const VIDEO = /\.(mp4|webm)$/i
const GIF = /\.gif$/i
const frame = 'relative aspect-[16/10] overflow-hidden rounded-[2.5rem]'

type Props = { media?: ViewportMedia; label: string; className?: string }

// Janela de mídia: o arquivo vem da configuração (core/config/media.ts); este componente não precisa mudar.
export function MediaViewport({ media, label, className = '' }: Props) {
  const path = media?.src.split(/[?#]/)[0] ?? ''

  if (media && VIDEO.test(path)) {
    return (
      <div className={`${frame} bg-deep-space ${className}`}>
        <video key={media.src} className="h-full w-full object-contain" src={media.src} poster={media.poster} controls playsInline preload="metadata" aria-label={media.alt} />
      </div>
    )
  }

  if (media && GIF.test(path)) {
    return (
      <div className={`${frame} bg-deep-space ${className}`}>
        <img key={media.src} className="h-full w-full object-contain" src={media.src} alt={media.alt} loading="lazy" />
      </div>
    )
  }

  return (
    <div role="img" aria-label={`${label}: mídia ainda não disponível`} className={`${frame} grid place-items-center bg-white ring-1 ring-inset ring-galactic/15 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-16 w-16 text-galactic/20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="32" cy="32" r="12" />
        <ellipse cx="32" cy="32" rx="26" ry="7" transform="rotate(-20 32 32)" />
      </svg>
    </div>
  )
}
