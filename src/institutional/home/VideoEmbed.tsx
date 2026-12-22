import { useState } from 'react'
import type { Video } from '../../core/types/content'
import { Sparkle } from '../../design-system/Blob'

export function VideoEmbed({ video }: { video: Video }) {
  const [playRequested, setPlayRequested] = useState(false)
  const canEmbed = video.status === 'published' && Boolean(video.youtubeId)

  if (playRequested && canEmbed) {
    return <iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
  }

  return (
    <div className="relative grid h-full place-items-center overflow-hidden bg-orbital text-white">
      {video.thumbnail ? <img src={video.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover" /> : <><div className="absolute -left-12 -top-8 h-44 w-44 rounded-full bg-stellar/70" /><div className="absolute -bottom-14 -right-10 h-52 w-52 rounded-full bg-galactic/70" /></>}
      <div className="relative px-5 text-center">
        <Sparkle className="mx-auto h-10 w-10 text-solar" />
        <p className="mt-3 font-display text-2xl font-semibold">{video.title}</p>
        {video.status === 'demo' && <p className="mt-2 text-sm text-white/85">Vídeo demonstrativo</p>}
        {playRequested && !canEmbed ? <p role="status" className="mt-4 rounded-2xl bg-deep-space/30 px-3 py-2 text-sm">Vídeo oficial indisponível neste protótipo.</p> : <button type="button" onClick={() => setPlayRequested(true)} className="mt-5 grid h-14 w-14 place-items-center rounded-full bg-solar text-xl text-deep-space transition-transform hover:scale-105" aria-label={`Reproduzir ${video.title}`}>▶</button>}
      </div>
    </div>
  )
}
