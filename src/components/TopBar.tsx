import { useEffect, useState } from 'react'
import { contact, type Discipline } from '../content/profile'
import { pageTop } from '../lib/scroll'
import { ViewLink } from '../lib/nav'
import { Switch } from './Switch'

/** Slides in once the big switch has scrolled away, so you can swap from anywhere. */
export function TopBar({ view }: { view: Discipline }) {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const check = () => {
      const big = document.querySelector<HTMLElement>('.switch.large')
      setShown(!!big && window.scrollY > pageTop(big) + big.offsetHeight)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [view])

  return (
    <div className="topbar" inert={!shown} data-shown={shown}>
      <ViewLink to={view} className="topbar-name">Kai Barker</ViewLink>
      <Switch view={view} size="small" />
      <a className="topbar-mail" href={`mailto:${contact.email}`}>Email me</a>
    </div>
  )
}
