import { useEffect } from 'react'
import { panels, scrollToElement } from './scroll'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

/** Panels slide over each other: each one sticks at its end while the next rises and dims it. */
export function useFadeStack(view: string) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.classList.add('stack-on')

    const stack = panels().map((el, i) => {
      el.style.zIndex = String(i + 1)
      return {
        el,
        wrap: el.querySelector<HTMLElement>(':scope > .wrap'),
        dim: el.querySelector<HTMLElement>(':scope > .dim'),
      }
    })

    const setTops = () => {
      for (const { el } of stack) el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`
    }

    const frame = () => {
      raf = 0
      const vh = window.innerHeight
      const tops = stack.map(({ el }) => el.getBoundingClientRect().top)
      stack.forEach(({ wrap, dim }, i) => {
        // How far the next panel has slid over this one, and how far this one has risen into view
        const cover = i + 1 < stack.length ? clamp((vh - tops[i + 1]) / vh) : 0
        const enter = i === 0 ? 1 : clamp((vh - tops[i]) / (vh * 0.55))
        if (dim) dim.style.opacity = (cover * 0.6).toFixed(3)
        if (wrap) {
          wrap.style.opacity = ((enter * 0.75 + 0.25) * (1 - cover * 0.55)).toFixed(3)
          wrap.style.transform = `translateY(${((1 - enter) * 40 - cover * 30).toFixed(1)}px)`
        }
      })
    }
    let raf = 0
    const schedule = () => {
      raf ||= requestAnimationFrame(frame)
    }
    const relayout = () => {
      setTops()
      schedule()
    }

    // The browser's own scroll-to-focus doesn't know panels cover each other,
    // so when someone tabs to something hidden, bring it into view ourselves
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement
      const i = stack.findIndex((p) => p.el.contains(el))
      if (i < 0 || !el.matches(':focus-visible')) return
      const { top, bottom } = el.getBoundingClientRect()
      const edge = stack[i + 1]?.el.getBoundingClientRect().top ?? Infinity
      if (top < 60 || bottom > Math.min(edge, window.innerHeight)) {
        scrollToElement(el, { offset: window.innerHeight / 3, instant: true })
      }
    }

    relayout()
    frame()
    const observer = new ResizeObserver(relayout)
    stack.forEach(({ el }) => observer.observe(el))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', relayout)
    document.addEventListener('focusin', onFocus)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', relayout)
      document.removeEventListener('focusin', onFocus)
    }
  }, [view])
}
