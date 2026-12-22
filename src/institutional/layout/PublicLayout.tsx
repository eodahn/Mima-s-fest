import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnnouncementBar } from './AnnouncementBar'
import { Header } from './Header'
import { Footer } from './Footer'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-deep-space focus:px-4 focus:py-2 focus:text-white">
        Pular para o conteúdo
      </a>
      <AnnouncementBar />
      <Header />
      <main id="conteudo" className="flex-1"><Outlet /></main>
      <Footer />
      <div className="pointer-events-none fixed bottom-3 left-3 z-40 flex items-center gap-2 rounded-full bg-deep-space/90 px-3 py-1.5 text-xs font-medium text-lunar">
        <span className="h-2 w-2 rounded-full bg-solar" /> Ambiente demonstrativo
      </div>
      <ScrollManager />
    </div>
  )
}
