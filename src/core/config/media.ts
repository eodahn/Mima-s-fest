export type MediaItem = { src: string; alt: string }

export type HeroMediaType = 'image' | 'gif' | 'video' | 'embed'

export type HeroMediaConfig = {
  type: 'fallback' | HeroMediaType
  src: string | null
  poster?: string
  alt: string
  label: string
  position?: string
  fit?: 'cover' | 'contain'
  overlay?: 'none' | 'dark'
  titleColor?: 'galactic' | 'white'
  buttonVariant?: 'primary' | 'galactic'
}

// Quando houver imagens autorizadas: coloque o arquivo em /public/media e descomente/adicione.
// Exemplo: media.hero = { src: '/media/hero.jpg', alt: 'Salão decorado para uma festa' }
export const media: Record<string, MediaItem | undefined> = {}

// Conteúdo demonstrativo. Adicione uma fonte autorizada para ativar a mídia.
export const heroMedia: HeroMediaConfig = {
  type: 'fallback',
  src: null,
  alt: 'Fundo branco da Hero do Mima’s Fest',
  label: "Mima's Fest",
  position: 'center',
  fit: 'cover',
  overlay: 'none',
  titleColor: 'galactic',
  buttonVariant: 'galactic',
}
