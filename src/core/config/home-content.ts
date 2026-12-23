export type Tone = 'galactic' | 'orbital' | 'stellar' | 'solar'

export const nav = [
  { label: 'Início', to: '/' },
  { label: 'Conheça o Mima’s', to: '/conheca' },
]

export const hero = {
  eyebrow: 'Buffet infantil em Araraquara',
  text: 'Festas infantis completas: espaço, comida, decoração, brincadeiras e uma equipe cuidando de cada detalhe para você curtir o momento.',
}

export const marquee = ['Recreação', 'Alimentação', 'Decoração temática', 'Monitores', 'Atendimento', 'Festas completas']

// Ambientes ilustrativos, derivados dos serviços citados. Confirmar nomes reais com os proprietários.
export const spaces: { id: string; name: string; text: string; }[] = [
  { id: 'salao', name: 'Salão da festa', text: 'O palco do parabéns, com mesa, decoração e espaço para os convidados.' },
  { id: 'brincar', name: 'Área de brincadeiras', text: 'Brinquedos e atividades conduzidos pela equipe de recreação.' },
  { id: 'deco', name: 'Decoração temática', text: 'Cenários que transformam o tema escolhido em experiência.' },
  { id: 'mesa', name: 'Mesa e cardápio', text: 'Alimentação servida com atendimento próximo aos convidados.' },
]

export const partyTypes: { title: string; tone: Tone }[] = [
  { title: 'Festas de aniversário', tone: 'galactic' },
  { title: 'Festas de confraternização', tone: 'orbital' },
  { title: 'Festas escolares', tone: 'galactic' },
]
export const customizations = ['Tema', 'Cardápio', 'Número de convidados', 'Recreação', 'Adicionais']

// Conteúdo dos 4 cardápios ainda não confirmado.
export const menus: { id: string; name: string; text?: string }[] = [
  { id: 'a', name: 'Salgados'},
  { id: 'b', name: 'Churrasco'},
  { id: 'c', name: 'Boteco'},
  { id: 'd', name: 'Junino'},
]

export const moments: { slot: string; label: string; tone: Tone; ratio: string }[] = [
  { slot: 'moment-1', label: 'Personagens', tone: 'galactic', ratio: 'aspect-[3/4]' },
  { slot: 'moment-2', label: 'Brincadeiras', tone: 'orbital', ratio: 'aspect-square' },
  { slot: 'moment-3', label: 'Baladinha', tone: 'galactic', ratio: 'aspect-[4/5]' },
  { slot: 'moment-4', label: 'Animação sem fim', tone: 'orbital', ratio: 'aspect-[4/3]' },
]

export const faq = [
  { q: 'Como peço um orçamento?', a: 'Pelo planejador de festas você escolhe data, convidados e adicionais e envia a solicitação. Nesta versão demonstrativa, nenhum pedido real é enviado.' },
  { q: 'Quais serviços o Mima’s oferece?', a: 'Organização de festas infantis completas, alimentação, decoração temática, brinquedos e brincadeiras, monitores, recreacionistas e equipe de atendimento.' },
  { q: 'Como funcionam os cardápios?', a: 'Existem opções de cardápio, mas o conteúdo oficial ainda será informado pelo Mima’s. Por isso os itens aparecem como “a confirmar”.' },
  { q: 'Quais são os horários e o telefone?', a: 'Os contatos e horários oficiais estão em validação e serão publicados assim que confirmados.' },
  { q: 'Os preços e as datas do site são reais?', a: 'Não. Tudo marcado como demonstrativo serve apenas para apresentar como a plataforma funcionará.' },
]
