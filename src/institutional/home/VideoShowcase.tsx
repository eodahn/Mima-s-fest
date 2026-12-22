import { useState } from 'react'
import { videoRepository } from '../../mock-services/videos'
import { Section } from '../../design-system/Section'
import { VideoEmbed } from './VideoEmbed'

export function VideoShowcase() {
  const videos = videoRepository.list()
  const [start, setStart] = useState(0)
  const visible = [0, 1, 2].map((offset) => videos[(start + offset) % videos.length])
  const previous = () => setStart((current) => (current - 1 + videos.length) % videos.length)
  const next = () => setStart((current) => (current + 1) % videos.length)

  return (
    <Section id="com-voce" tone="space" eyebrow="Experiências em movimento" title="Mima's com você.">
      <div className="flex items-end justify-between gap-4">
        <div className="flex gap-2" aria-label="Navegação dos vídeos">
          <button type="button" onClick={previous} className="grid h-11 w-11 place-items-center rounded-full bg-white text-xl text-deep-space ring-2 ring-stellar" aria-label="Vídeos anteriores">←</button>
          <button type="button" onClick={next} className="grid h-11 w-11 place-items-center rounded-full bg-solar text-xl text-deep-space" aria-label="Próximos vídeos">→</button>
        </div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {visible.map((video, index) => <article key={video.id} className={`aspect-[9/16] overflow-hidden rounded-[2rem] shadow-sm ${index > 0 ? 'hidden sm:block' : ''}`}><VideoEmbed video={video} /></article>)}
      </div>
    </Section>
  )
}
