import { useEffect } from 'react'

const SPEED = 80 // pixels per second
const HOLD = 1500 // ms to linger on the footer before looping
const FADE = 500 // ms for each half of the fade

/**
 * Press F to start or stop autoscrolling down the page (Esc also stops it).
 * At the bottom it pauses, fades out, jumps to the top, fades back in and keeps going.
 */
export function useAutoscroll() {
  useEffect(() => {
    let running = false
    let looping = false
    let last = 0
    let pos = 0
    let timer = 0

    const veil = document.createElement('div')
    veil.className = 'veil'
    veil.setAttribute('aria-hidden', 'true')
    veil.style.transition = `opacity ${FADE}ms ease`
    document.body.appendChild(veil)

    const maxY = () => document.documentElement.scrollHeight - window.innerHeight

    const step = (now: number) => {
      if (!running || looping) return
      const dt = Math.min(now - last, 100) / 1000
      last = now
      pos = Math.min(pos + SPEED * dt, maxY())
      window.scrollTo({ top: pos, behavior: 'instant' })
      if (pos >= maxY()) loop()
      else requestAnimationFrame(step)
    }

    const loop = () => {
      looping = true
      timer = window.setTimeout(() => {
        if (!running) {
          looping = false
          return
        }
        veil.style.opacity = '1'
        timer = window.setTimeout(() => {
          pos = 0
          window.scrollTo({ top: 0, behavior: 'instant' })
          veil.style.opacity = '0'
          looping = false
          if (running) {
            last = performance.now()
            requestAnimationFrame(step)
          }
        }, FADE)
      }, HOLD)
    }

    const start = () => {
      running = true
      if (looping) return // already mid-loop; it carries on by itself
      if (window.scrollY >= maxY() - 1) return loop()
      pos = window.scrollY
      last = performance.now()
      requestAnimationFrame(step)
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return
      if (e.key === 'Escape') running = false
      else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        if (running) running = false
        else start()
      }
    }
    // Scrolling by hand while it runs: carry on from there
    const onScroll = () => {
      if (running && Math.abs(window.scrollY - pos) > 2) pos = window.scrollY
    }

    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      running = false
      clearTimeout(timer)
      veil.remove()
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
}
