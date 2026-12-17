import { useEffect, useState } from 'react'
import { storage } from '../mock-services/storage'

export type Campaign = {
  id: string
  name: string
  announcement: { text: string; cta?: { label: string; to: string } }
}

export const defaultCampaign: Campaign = {
  id: 'default',
  name: 'Padrão',
  announcement: {
    text: 'Ambiente demonstrativo: avisos de eventos, promoções e horários do Mima’s aparecerão aqui.',
    cta: { label: 'Ver eventos', to: '/eventos' },
  },
}

const KEY = 'campaign:active'
const EVENT = 'mimasfest:campaign'

export const getActiveCampaign = () => storage.get<Campaign>(KEY, defaultCampaign)
export const setActiveCampaign = (c: Campaign) => {
  storage.set(KEY, c)
  window.dispatchEvent(new Event(EVENT))
}

export function useActiveCampaign() {
  const [campaign, setCampaign] = useState(getActiveCampaign)
  useEffect(() => {
    const sync = () => setCampaign(getActiveCampaign())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return campaign
}