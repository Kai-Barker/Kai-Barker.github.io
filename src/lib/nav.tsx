import { createContext, useContext, type MouseEvent, type ReactNode } from 'react'
import { disciplines, type Discipline } from '../content/profile'
import { projects } from '../content/projects'
import type { ProjectId } from '../content/quick-edit'

export const disciplineFromPath = (path: string): Discipline =>
  disciplines.find((d) => d.path !== '/' && path.startsWith(d.path.slice(0, -1)))?.id ?? 'web'

export type Go = (to: Discipline, anchor?: string) => void
export const NavContext = createContext<Go>(() => {})

interface Props {
  to: Discipline
  anchor?: string
  className?: string
  current?: boolean
  children: ReactNode
}

/** A real link, so it can be shared or opened in a new tab, that swaps the page in place when clicked. */
export function ViewLink({ to, anchor, className, current, children }: Props) {
  const go = useContext(NavContext)
  const path = disciplines.find((d) => d.id === to)!.path
  const onClick = (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    go(to, anchor)
  }
  return (
    <a href={anchor ? `${path}#${anchor}` : path} className={className} data-discipline={to} aria-current={current ? 'page' : undefined} onClick={onClick}>
      {children}
    </a>
  )
}

export const disciplineOf = (id: ProjectId): Discipline => projects.find((p) => p.id === id)?.discipline ?? 'web'
