export type ContentStatus = 'demo' | 'published' | 'unavailable'

export type Video = {
  id: string
  youtubeId: string | null
  title: string
  thumbnail: string | null
  order: number
  status: ContentStatus
}

export type Review = {
  id: string
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  author: string
  source: string | null
  date: string | null
  order: number
  status: ContentStatus
}
