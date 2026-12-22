import type { Video } from '../core/types/content'

export interface VideoRepository {
  list(): Video[]
}

// Placeholders: substituir somente por vídeos autorizados pelo estabelecimento.
const videos: Video[] = [
  { id: 'video-demo-1', youtubeId: null, title: 'Momentos de festa', thumbnail: null, order: 1, status: 'demo' },
  { id: 'video-demo-2', youtubeId: null, title: 'Brincadeiras e recreação', thumbnail: null, order: 2, status: 'demo' },
  { id: 'video-demo-3', youtubeId: null, title: 'Detalhes da celebração', thumbnail: null, order: 3, status: 'demo' },
  { id: 'video-demo-4', youtubeId: null, title: 'Experiência no espaço', thumbnail: null, order: 4, status: 'demo' },
]

export const videoRepository: VideoRepository = {
  list: () => [...videos].sort((a, b) => a.order - b.order),
}
