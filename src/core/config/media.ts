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

export type ViewportMedia = { src: string; alt: string; poster?: string }

// Mídia de cada ambiente em "Explore o espaço" (chave = id em `spaces`, home-content.ts).
// Formatos aceitos: .mp4, .webm (vídeo com controles) e .gif. Sem entrada, a janela fica vazia.
// Para trocar: copie o arquivo para /public/media/ambientes/ e preencha a entrada.
// Exemplo: salao: { src: '/media/ambientes/salao.mp4', alt: 'Salão da festa decorado', poster: '/media/ambientes/salao.jpg' },
export const spaceMedia: Record<string, ViewportMedia | undefined> = {}
