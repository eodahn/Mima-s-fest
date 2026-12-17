export type Verified<T> = {
  value: T | null;
  status: 'confirmed' | 'unconfirmed';
}

export const company = {
  name: "Espaço Mima's Fest",
  slogan: 'Onde a diversão vira memória.',
  city: 'Araraquara',
  state: 'SP',

  address: {
    value: 'Rua Victor Lacorte, 1623, Vila Santana, Araraquara - SP, 14801-460',
    status: 'unconfirmed',
  } as Verified<string>,

  instagram: 'https://www.instagram.com/mimasfest/',

  phone: {
    value: null,
    status: 'unconfirmed',
  } as Verified<string>,

  whatsapp: {
    value: null,
    status: 'unconfirmed',
  } as Verified<string>,

  hours: {
    value: null,
    status: 'unconfirmed',
  } as Verified<string>,

  assistantName: "Assistente Mima's",
  demoMode: true,
} as const

export const display = (v: Verified<string>) =>
  v.value ?? 'a confirmar'