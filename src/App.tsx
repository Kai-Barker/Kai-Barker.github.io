import { useCallback, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { About } from './components/About'
import { ClientSites } from './components/ClientSites'
import { Footer } from './components/Footer'
import { GameJams } from './components/GameJams'
import { Hero } from './components/Hero'
import { TopBar } from './components/TopBar'
import { VideoProvider } from './components/Video'
import { World } from './components/World'
import { disciplines, type Discipline } from './content/profile'
import { projects } from './content/projects'
import { disciplineFromPath, NavContext } from './lib/nav'
import { scrollToElement } from './lib/scroll'
import { useAutoscroll } from './lib/useAutoscroll'
import { useFadeStack } from './lib/useFadeStack'

export function App({ initial }: { initial: Discipline }) {
  const [view, setView] = useState(initial)
  const info = disciplines.find((d) => d.id === view)!
  const shown = projects.filter((p) => p.discipline === view)

  useFadeStack(view)
  useAutoscroll()

  useEffect(() => {
    document.title = info.title
  }, [info])

  const swap = useCallback((to: Discipline, anchor?: string) => {
    const update = () => {
      flushSync(() => setView(to))
      const target = anchor && document.getElementById(anchor)
      if (target) scrollToElement(target, { instant: true })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !still) document.startViewTransition(update)
    else update()
  }, [])

  const go = useCallback(
    (to: Discipline, anchor?: string) => {
      const path = disciplines.find((d) => d.id === to)!.path
      const url = anchor ? `${path}#${anchor}` : path
      if (url !== location.pathname + location.hash) history.pushState(null, '', url)
      const target = anchor && document.getElementById(anchor)
      if (to === view && target) scrollToElement(target)
      else if (to === view) window.scrollTo({ top: 0 })
      else swap(to, anchor)
    },
    [view, swap],
  )

  useEffect(() => {
    const onPop = () => {
      const to = disciplineFromPath(location.pathname)
      if (to !== view) swap(to, location.hash.slice(1))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [view, swap])

  return (
    <NavContext value={go}>
      <VideoProvider>
        <div className="site" data-discipline={view}>
          <a className="skip" href={`#${shown[0].id}`}>Skip to projects</a>
          <TopBar view={view} />
          <main>
            <Hero key={`hero-${view}`} info={info} projects={shown} />
            {shown.map((p, i) => (
              <World key={p.id} project={p} flip={i % 2 === 1} />
            ))}
            {view === 'web' && <ClientSites />}
            {view === 'games' && <GameJams />}
            <About key={`about-${view}`} info={info} />
          </main>
          <Footer />
        </div>
      </VideoProvider>
    </NavContext>
  )
}
