import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { spaceMedia } from '../../core/config/media'
import { spaces } from '../../core/config/home-content'
import { MediaViewport } from '../../design-system/MediaViewport'
import { Section } from '../../design-system/Section'

export function SpaceExplorer() {
  const [active, setActive] = useState(0)
  const s = spaces[active]
  return (
    <Section id="espaco" tone="lunar" title="Escolha um ambiente e espie por dentro.">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div role="tablist" aria-label="Ambientes" className="flex flex-col gap-3">
          {spaces.map((sp, i) => (
            <button
              key={sp.id}
              role="tab"
              id={`tab-${sp.id}`}
              aria-selected={i === active}
              aria-controls="painel-espaco"
              onClick={() => setActive(i)}
              className={`rounded-3xl px-6 py-4 text-left font-display text-2xl font-semibold transition-colors ${i === active ? 'bg-galactic text-white' : 'bg-white text-deep-space hover:bg-solar/50'}`}
            >
              {sp.name}
            </button>
          ))}
        </div>
        <div id="painel-espaco" role="tabpanel" aria-labelledby={`tab-${s.id}`}>
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <MediaViewport media={spaceMedia[s.id]} label={s.name} />
              <p className="mt-5 max-w-lg text-lg text-deep-space/80">{s.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
