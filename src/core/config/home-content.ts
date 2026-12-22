export type Tone = 'galactic' | 'orbital' | 'stellar' | 'solar'
export type EventStatus = 'available' | 'soon' | 'soldout' | 'ended'

export const nav = [
  { label: 'Início', to: '/' },
  { label: 'Conheça o Mima’s', to: '/conheca' },
]

export const hero = {
  eyebrow: 'Buffet infantil em Araraquara',
  text: 'Festas infantis completas: espaço, comida, decoração, brincadeiras e uma equipe cuidando de cada detalhe para você curtir o momento.',
}

export const marquee = ['Recreação', 'Alimentação', 'Decoração temática', 'Monitores', 'Atendimento', 'Festas completas']

export const pillars: { title: string; text: string; tone: Tone }[] = [
  { title: 'Festas completas', text: 'Uma única equipe cuida da celebração do começo ao fim.', tone: 'galactic' },
  { title: 'Recreação', text: 'Brincadeiras e monitores para as crianças se divertirem com segurança.', tone: 'stellar' },
  { title: 'Alimentação', text: 'Opções de cardápio para receber convidados de todas as idades.', tone: 'solar' },
  { title: 'Decoração', text: 'Ambientação temática pensada para a história de cada aniversariante.', tone: 'orbital' },
  { title: 'Atendimento', text: 'Garçons e equipe de apoio para os responsáveis aproveitarem a festa.', tone: 'galactic' },
]

// Ambientes ilustrativos, derivados dos serviços citados. Confirmar nomes reais com os proprietários.
export const spaces: { id: string; name: string; text: string; tone: Tone }[] = [
  { id: 'salao', name: 'Salão da festa', text: 'O palco do parabéns, com mesa, decoração e espaço para os convidados.', tone: 'galactic' },
  { id: 'brincar', name: 'Área de brincadeiras', text: 'Brinquedos e atividades conduzidos pela equipe de recreação.', tone: 'orbital' },
  { id: 'deco', name: 'Decoração temática', text: 'Cenários que transformam o tema escolhido em experiência.', tone: 'stellar' },
  { id: 'mesa', name: 'Mesa e cardápio', text: 'Alimentação servida com atendimento próximo aos convidados.', tone: 'solar' },
]

export const partyTypes: { title: string; text: string; tone: Tone }[] = [
  { title: 'Festa completa', text: 'Espaço, alimentação, decoração e recreação reunidos em um só planejamento.', tone: 'galactic' },
  { title: 'Festa temática', text: 'Escolha o universo do aniversariante e veja o salão ganhar vida.', tone: 'stellar' },
  { title: 'Festa personalizada', text: 'Ajustes e adicionais sob medida para o seu jeito de comemorar.', tone: 'orbital' },
]
export const customizations = ['Tema', 'Cardápio', 'Número de convidados', 'Recreação', 'Adicionais']

// Conteúdo dos 4 cardápios ainda não confirmado.
export const menus: { id: string; name: string; text?: string }[] = [
  { id: 'a', name: 'Salgados'},
  { id: 'b', name: 'Churrasco'},
  { id: 'c', name: 'Boteco'},
  { id: 'd', name: 'Junino'},
]

// Todos os eventos abaixo são EXEMPLOS demonstrativos.
export const events: { slug: string; name: string; when: string; text: string; status: EventStatus }[] = [
  { slug: 'colonia-de-ferias', name: 'Colônia de férias', when: 'Em breve', text: 'Dias de brincadeiras e oficinas durante as férias escolares.', status: 'soon' },
  { slug: 'natal-encantado', name: 'Natal encantado', when: 'Data demonstrativa', text: 'Uma tarde temática de fim de ano para a família toda.', status: 'available' },
  { slug: 'oficina-criativa', name: 'Oficina criativa', when: 'Data demonstrativa', text: 'Atividade recreativa com vagas limitadas.', status: 'soldout' },
  { slug: 'dia-das-criancas', name: 'Dia das Crianças', when: 'Encerrado', text: 'Exemplo de campanha sazonal já finalizada.', status: 'ended' },
]
export const eventStatusLabel: Record<EventStatus, string> = {
  available: 'Inscrições abertas', soon: 'Em breve', soldout: 'Esgotado', ended: 'Encerrado',
}

export const moments: { slot: string; label: string; tone: Tone; ratio: string }[] = [
  { slot: 'moment-1', label: 'Parabéns', tone: 'stellar', ratio: 'aspect-[3/4]' },
  { slot: 'moment-2', label: 'Brincadeiras', tone: 'orbital', ratio: 'aspect-square' },
  { slot: 'moment-3', label: 'Decoração', tone: 'solar', ratio: 'aspect-[4/5]' },
  { slot: 'moment-4', label: 'Mesa', tone: 'galactic', ratio: 'aspect-[4/3]' },
]

export const faq = [
  { q: 'Como peço um orçamento?', a: 'Pelo planejador de festas você escolhe data, convidados e adicionais e envia a solicitação. Nesta versão demonstrativa, nenhum pedido real é enviado.' },
  { q: 'Quais serviços o Mima’s oferece?', a: 'Organização de festas infantis completas, alimentação, decoração temática, brinquedos e brincadeiras, monitores, recreacionistas e equipe de atendimento.' },
  { q: 'Como funcionam os cardápios?', a: 'Existem opções de cardápio, mas o conteúdo oficial ainda será informado pelo Mima’s. Por isso os itens aparecem como “a confirmar”.' },
  { q: 'Quais são os horários e o telefone?', a: 'Os contatos e horários oficiais estão em validação e serão publicados assim que confirmados.' },
  { q: 'Os preços e as datas do site são reais?', a: 'Não. Tudo marcado como demonstrativo serve apenas para apresentar como a plataforma funcionará.' },
]
