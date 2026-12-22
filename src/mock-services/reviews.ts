import type { Review } from '../core/types/content'

export interface ReviewRepository {
  list(): Review[]
}

// Textos de interface para demonstração; não representam avaliações reais.
const reviews: Review[] = [
  { id: 'review-demo-1', rating: 5, text: 'Espaço reservado para um relato autorizado de uma família sobre a experiência.', author: 'Depoimento demonstrativo', source: null, date: null, order: 1, status: 'demo' },
  { id: 'review-demo-2', rating: 5, text: 'Aqui poderá aparecer uma avaliação real, após autorização e validação da origem.', author: 'Avaliação demonstrativa', source: null, date: null, order: 2, status: 'demo' },
  { id: 'review-demo-3', rating: 5, text: 'Um futuro depoimento pode destacar atendimento, recreação ou organização da festa.', author: 'Depoimento demonstrativo', source: null, date: null, order: 3, status: 'demo' },
  { id: 'review-demo-4', rating: 5, text: 'Conteúdo demonstrativo preparado para receber prova social autêntica e autorizada.', author: 'Avaliação demonstrativa', source: null, date: null, order: 4, status: 'demo' },
]

export const reviewRepository: ReviewRepository = {
  list: () => [...reviews].sort((a, b) => a.order - b.order),
}
