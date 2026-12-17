export type MediaItem = { src: string; alt: string }

// Quando houver imagens autorizadas: coloque o arquivo em /public/media e descomente/adicione.
// Exemplo: media.hero = { src: '/media/hero.jpg', alt: 'Salão decorado para uma festa' }
export const media: Record<string, MediaItem | undefined> = {}