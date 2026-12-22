import { usePageMeta } from '../core/usePageMeta'
import { Experience } from './home/Experience'
import { FeaturedEvents } from './home/FeaturedEvents'
import { Menus } from './home/Menus'
import { Moments } from './home/Moments'
import { Parties } from './home/Parties'
import { PlanCta } from './home/PlanCta'
import { SpaceExplorer } from './home/SpaceExplorer'

export function KnowUs() {
  usePageMeta('Conheça o Mima’s', 'Conheça os ambientes, serviços, cardápios e experiências demonstrativas do Mima’s Fest.')
  return <><Experience /><SpaceExplorer /><Parties /><Menus /><FeaturedEvents /><Moments /><PlanCta /></>
}
