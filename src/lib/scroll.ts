/** How far each panel overlaps the one before it. Matches margin-top on .panel in base.css. */
const OVERLAP = 28

export const panels = () => Array.from(document.querySelectorAll<HTMLElement>('main > .panel'))

/**
 * Where an element sits in the page. Panels are sticky, so while one is stuck its
 * on-screen position says nothing about where to scroll to. Add up heights instead.
 * `limit` is the furthest you can scroll before the next panel starts to cover this one.
 */
function locate(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const all = panels()
  const index = all.findIndex((p) => p.contains(el))
  if (index < 0 || !document.documentElement.classList.contains('stack-on')) {
    return { top: rect.top + window.scrollY, limit: Infinity }
  }
  const panel = all[index]
  const start = all.slice(0, index).reduce((sum, p) => sum + p.offsetHeight - OVERLAP, 0)
  return {
    top: start + rect.top - panel.getBoundingClientRect().top,
    limit: start + Math.max(0, panel.offsetHeight - OVERLAP - window.innerHeight),
  }
}

export const pageTop = (el: HTMLElement) => locate(el).top

/** Scrolls so the element is `offset` pixels from the top, without letting the next panel cover it. */
export function scrollToElement(el: HTMLElement, { offset = 0, instant = false } = {}) {
  const { top, limit } = locate(el)
  window.scrollTo({ top: Math.min(top - offset, limit), behavior: instant ? 'instant' : 'auto' })
}
