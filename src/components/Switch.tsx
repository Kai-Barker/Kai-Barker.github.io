import { disciplines, type Discipline } from '../content/profile'
import { ViewLink } from '../lib/nav'

export function Switch({ view, size }: { view: Discipline; size: 'large' | 'small' }) {
  return (
    <nav className={`switch ${size}`} aria-label={size === 'large' ? 'Choose what to see' : 'Switch view'}>
      {disciplines.map((d) => (
        <ViewLink key={d.id} to={d.id} current={d.id === view}>
          <b>{size === 'large' ? d.name : d.short}</b>
          {size === 'large' && <span>{d.hint}</span>}
        </ViewLink>
      ))}
    </nav>
  )
}
