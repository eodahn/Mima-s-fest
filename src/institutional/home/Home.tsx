import { marquee } from '../../core/config/home-content'
import { usePageMeta } from '../../core/usePageMeta'
import { Marquee } from '../../design-system/Marquee'
import { Hero } from './Hero'
import { Experience } from './Experience'
import { SpaceExplorer } from './SpaceExplorer'
import { Parties } from './Parties'
import { Menus } from './Menus'
import { FeaturedEvents } from './FeaturedEvents'
import { Moments } from './Moments'
import { PlanCta } from './PlanCta'
import { Faq } from './Faq'
import { Location } from './Location'

export function Home() {
  usePageMeta('Buffet infantil em Araraquara', 'Festas infantis completas em Araraquara: espaço, alimentação, decoração temática, recreação e atendimento. Planeje a sua festa.')
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Experience />
      <SpaceExplorer />
      <Parties />
      <Menus />
      <FeaturedEvents />
      <Moments />
      <PlanCta />
      <Faq />
      <Location />
    </>
  )
}