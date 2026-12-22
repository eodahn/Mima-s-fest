import { marquee } from '../../core/config/home-content'
import { usePageMeta } from '../../core/usePageMeta'
import { Marquee } from '../../design-system/Marquee'
import { Hero } from './Hero'
import { Faq } from './Faq'
import { Location } from './Location'
import { VideoShowcase } from './VideoShowcase'
import { ReviewCarousel } from './ReviewCarousel'
import { InlinePlanCta } from './InlinePlanCta'

export function Home() {
  usePageMeta('Buffet infantil em Araraquara', 'Festas infantis completas em Araraquara: espaço, alimentação, decoração temática, recreação e atendimento. Planeje a sua festa.')
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <VideoShowcase />
      <ReviewCarousel />
      <InlinePlanCta />
      <Faq />
      <Location />
    </>
  )
}
